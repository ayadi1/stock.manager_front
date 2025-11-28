import { type DefaultSession, type NextAuthConfig } from "next-auth";
import { type JWT } from "next-auth/jwt";
import KeycloakProvider from "next-auth/providers/keycloak";

// For development: ignore SSL certificate errors
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
// if (process.env.NODE_ENV === "development") {
// }

/**
 * Module augmentation for `next-auth` types. Allows us to add custom properties to the `session`
 * object and keep type safety.
 *
 * @see https://next-auth.js.org/getting-started/typescript#module-augmentation
 */
declare module "next-auth" {
  interface Session extends DefaultSession {
    user: {
      name: string;
      email: string;
      id: string;
      roles: string[];
    } & DefaultSession["user"];
    error?: string | null;
    access_token: string;
    refresh_token: string;
    refresh_expires_in: number;
    expires_in: number;
  }

  // interface User {
  //   // ...other properties
  //   // role: UserRole;
  // }
}

declare module "next-auth/jwt" {
  interface JWT {
    access_token: string;
    refresh_token: string;
    refresh_expires_in: number;
    expires_in: number;
    user: {
      email: string;
      id: string;
      roles: string[];
    };
    error?: string | null;
  }
}

interface TokenResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  error?: string;
}

interface KeycloakToken {
  realm_access?: {
    roles: string[];
  };
  resource_access?: Record<string, {
    roles: string[];
  }>;
}

// Helper function to extract roles from JWT token
function extractRolesFromToken(accessToken: string): string[] {
  try {
    const tokenParts = accessToken.split('.');

    if (tokenParts.length !== 3) {
      console.error('Invalid JWT token format');
      return [];
    }

    const payload = tokenParts[1];
    if (!payload) {
      console.error('No payload in JWT token');
      return [];
    }

    const decodedToken = JSON.parse(Buffer.from(payload, 'base64').toString()) as KeycloakToken;
    const roles: string[] = [];

    // Extract realm roles
    if (decodedToken.realm_access?.roles) {
      roles.push(...decodedToken.realm_access.roles);
    }

    // Extract client roles
    if (decodedToken.resource_access) {
      Object.values(decodedToken.resource_access).forEach((resource) => {
        if (resource.roles) {
          roles.push(...resource.roles);
        }
      });
    }

    // Filter out default Keycloak roles
    return roles.filter(role =>
      !['offline_access', 'uma_authorization', 'default-roles-realm'].includes(role)
    );
  } catch (error) {
    console.error('Error extracting roles from token:', error);
    return [];
  }
}

/**
 * Options for NextAuth.js used to configure adapters, providers, callbacks, etc.
 *
 * @see https://next-auth.js.org/configuration/options
 */
export const authConfig = {
  providers: [
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_ID,
      issuer: process.env.KEYCLOAK_ISSUER,
      clientSecret: process.env.KEYCLOAK_SECRET,
    })
    /**
     * ...add more providers here.
     *
     * Most other providers require a bit more work than the Discord provider. For example, the
     * GitHub provider requires you to add the `refresh_token_expires_in` field to the Account
     * model. Refer to the NextAuth.js docs for the provider you want to use. Example:
     *
     * @see https://next-auth.js.org/providers/github
     */
  ],
  pages: {
    signIn: '/auth/signin',
    error: '/auth/error',
  },
  callbacks: {
    jwt: async ({ token, user, account }) => {
      // Initial sign in - user and account are populated
      if (account && user) {
        const roles = extractRolesFromToken(account.access_token!);

        return {
          ...token,
          access_token: account.access_token!,
          refresh_token: account.refresh_token!,
          expires_in: account.expires_at ? account.expires_at * 1000 : Date.now() + 3600000,
          refresh_expires_in: (account.refresh_expires_in as number) ?? 0,
          user: {
            id: user.id!,
            email: user.email!,
            roles: roles,
          },
        } as JWT;
      }

      // Return previous token if the access token has not expired yet
      if (Date.now() < token.expires_in) {
        return token;
      }

      // Access token has expired, try to refresh it
      try {
        const body = new URLSearchParams({
          grant_type: 'refresh_token',
          client_id: process.env.KEYCLOAK_ID!,
          client_secret: process.env.KEYCLOAK_SECRET!,
          refresh_token: token.refresh_token,
        })
        const response = await fetch(`${process.env.KEYCLOAK_ISSUER}/protocol/openid-connect/token`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body,
        });

        // if status is 400 redirect to sign in page
        if (response.status === 400) {
          return {
            ...token,
            error: 'RefreshAccessTokenError',
          } as JWT;
        }

        const tokens = await response.json() as TokenResponse;

        if (!response.ok) {
          throw new Error(JSON.stringify(tokens.error) ?? 'Failed to refresh token');
        }

        // Extract roles from refreshed token
        const roles = extractRolesFromToken(tokens.access_token);

        return {
          ...token,
          access_token: tokens.access_token,
          refresh_token: tokens.refresh_token ?? token.refresh_token,
          expires_in: Date.now() + tokens.expires_in * 1000,
          user: {
            ...token.user,
            roles: roles,
          },
        } as JWT;
      } catch (error) {
        console.error('Error refreshing access token:', error);
        return {
          ...token,
          error: 'RefreshAccessTokenError',
        } as JWT;
      }
    },
    session: async ({ session, token }) => {
      // If there's already a token error, return session with error
      if (token.error) {
        return {
          ...session,
          user: {
            ...session.user,
            id: token.sub,
            roles: token.user?.roles || [],
          },
          access_token: token.access_token,
          refresh_token: token.refresh_token,
          refresh_expires_in: token.refresh_expires_in,
          expires_in: token.expires_in,
          error: token.error,
        }
      }

      // Check if token is expired
      if (Date.now() >= token.expires_in) {
        try {
          // Try to refresh the token
          const body = new URLSearchParams({
            grant_type: 'refresh_token',
            client_id: process.env.KEYCLOAK_ID!,
            client_secret: process.env.KEYCLOAK_SECRET!,
            refresh_token: token.refresh_token,
          });

          const response = await fetch(`${process.env.KEYCLOAK_ISSUER}/protocol/openid-connect/token`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body,
          });

          if (!response.ok) {
            throw new Error('Failed to refresh token');
          }

          const tokens = await response.json() as TokenResponse;
          const roles = extractRolesFromToken(tokens.access_token);

          // Return session with refreshed token
          return {
            ...session,
            user: {
              ...session.user,
              id: token.sub,
              roles: roles,
            },
            access_token: tokens.access_token,
            refresh_token: tokens.refresh_token ?? token.refresh_token,
            refresh_expires_in: token.refresh_expires_in,
            expires_in: Date.now() + tokens.expires_in * 1000,
            error: null,
          }
        } catch (error) {
          console.error('Error refreshing token in session callback:', error);
          // Return session with error to trigger redirect to signin
          return {
            ...session,
            user: {
              ...session.user,
              id: token.sub,
              roles: token.user?.roles || [],
            },
            access_token: token.access_token,
            refresh_token: token.refresh_token,
            refresh_expires_in: token.refresh_expires_in,
            expires_in: token.expires_in,
            error: 'RefreshAccessTokenError',
          }
        }
      }

      // Token is still valid, return normal session
      return {
        ...session,
        user: {
          ...session.user,
          id: token.sub,
          roles: token.user.roles,
        },
        access_token: token.access_token,
        refresh_token: token.refresh_token,
        refresh_expires_in: token.refresh_expires_in,
        expires_in: token.expires_in,
        error: token.error,
      }
    },
  }
} satisfies NextAuthConfig;

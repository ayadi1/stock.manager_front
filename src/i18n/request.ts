import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async ({ locale }) => {
    // Validate and ensure locale is defined
    const validLocale = locale && ["en", "fr", "ar"].includes(locale) ? locale : "en";

    try {
        const messages = (await import(`../../messages/${validLocale}.json`)) as { default: Record<string, unknown> };
        return {
            locale: validLocale,
            messages: messages.default,
        };
    } catch (error) {
        console.error(`Could not load messages for locale ${validLocale}:`, error);
        // Return with a fallback locale and empty messages
        return {
            locale: "en",
            messages: {},
        };
    }
});

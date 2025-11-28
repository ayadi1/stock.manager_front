import { setRequestLocale } from "next-intl/server";
import { type Locale } from "@/i18n/routing";
import PageHeader from "@/core/components/PageHeader";

type Props = {
  params: Promise<{ locale: Locale }>;
};

export default async function Settings({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Manage your application settings"
      />
      <div className="text-muted-foreground">
        Settings page content will be implemented here.
      </div>
    </div>
  );
}

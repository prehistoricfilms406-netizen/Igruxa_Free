import { setRequestLocale } from "next-intl/server";
import UploadForm from "@/components/UploadForm";

export default async function UploadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <UploadForm />;
}

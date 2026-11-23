import { VisitDetailScreen } from "@/components/screens/visit-detail-screen";

export default async function VisitPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <VisitDetailScreen id={id} />;
}

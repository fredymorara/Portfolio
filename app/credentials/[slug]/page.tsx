import { redirect } from 'next/navigation';

export default async function LegacyCredentialDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  redirect(`/certificates/${slug}`);
}

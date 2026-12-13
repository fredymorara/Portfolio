import { permanentRedirect } from 'next/navigation';

export default async function LegacyCredentialDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  permanentRedirect(`/certificates/${slug}`);
}

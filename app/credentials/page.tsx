import { permanentRedirect } from 'next/navigation';

export default function LegacyCredentialsPage() {
  permanentRedirect('/certificates');
}

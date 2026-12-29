import { ready, uuid } from "@/lib/backend";
import Setup from "@/components/Setup";
import Viewer from "@/components/Viewer";
export const dynamic = "force-dynamic";
export default async function Page({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = await params;
  if (!uuid.safeParse(sessionId).success)
    return (
      <Setup title="Invalid audience link">
        <p>Ask the presenter to copy the full link.</p>
      </Setup>
    );
  if (!ready())
    return (
      <Setup title="Live setup required">
        <p>The host needs to configure Supabase to share a live session.</p>
      </Setup>
    );
  return <Viewer id={sessionId} />;
}

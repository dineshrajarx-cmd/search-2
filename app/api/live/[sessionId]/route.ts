import { failure, reader, ready, reply, uuid } from "@/lib/backend";
import { snapshot } from "@/lib/state";
export const dynamic = "force-dynamic";
export async function GET(
  _: Request,
  { params }: { params: Promise<{ sessionId: string }> },
) {
  const { sessionId } = await params;
  if (!uuid.safeParse(sessionId).success)
    return failure("Invalid session link", 400);
  if (!ready())
    return failure("Live sessions require Supabase configuration.", 503);
  const { data, error } = await reader()
    .from("presentation_sessions")
    .select("state,revision,updated_at")
    .eq("id", sessionId)
    .maybeSingle();
  if (error) return failure("Session temporarily unavailable", 503);
  if (!data) return failure("Session no longer available", 404);
  const valid = snapshot.safeParse(data);
  return valid.success
    ? reply(valid.data)
    : failure("Invalid stored snapshot", 502);
}

import {
  failure,
  owner,
  payload,
  ready,
  record,
  reply,
  writeSchema,
} from "@/lib/backend";
import { initial } from "@/lib/state";
async function mutate(req: Request, create: boolean) {
  if (!ready()) return failure("Supabase setup required", 503);
  const db = await owner(req);
  if (!db) return failure("Sign in to control a session", 401);
  let input;
  try {
    input = await payload(req);
  } catch (e) {
    return failure("Invalid request body", e instanceof RangeError ? 413 : 400);
  }
  if (create && input !== null)
    return failure("Create accepts an empty body", 400);
  const parsed = writeSchema.safeParse(input);
  if (!create && !parsed.success)
    return failure("Invalid presentation state", 400);
  const data = parsed.data;
  const { data: rows, error } = await db.rpc("save_search_session", {
    p_id: create ? null : data!.id,
    p_revision: create ? 0 : data!.expectedRevision,
    p_state: create ? initial : data!.state,
  });
  if (error)
    return failure(
      "Session write unavailable. Check database setup and sign-in.",
      503,
    );
  if (!rows?.length)
    return failure("Session changed or is no longer yours", 409);
  const result = record.safeParse(rows[0]);
  return result.success
    ? reply(result.data, create ? 201 : 200)
    : failure("Invalid database response", 502);
}
export const POST = (req: Request) => mutate(req, true);
export const PATCH = (req: Request) => mutate(req, false);

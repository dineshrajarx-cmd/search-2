import { ready } from "@/lib/backend";
import notes from "@/lib/notes.json";
import Setup from "@/components/Setup";
import Presenter from "@/components/Presenter";
export const dynamic = "force-dynamic";
export default function Page() {
  if (!ready())
    return (
      <Setup title="Presenter setup">
        <p>
          Configure the Supabase project URL, public key and server-only service
          role key, apply the database migration, and create a presenter
          account.
        </p>
      </Setup>
    );
  return <Presenter notes={notes} />;
}

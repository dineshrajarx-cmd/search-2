import Demo from "@/components/Demo";
import notes from "@/lib/notes.json";
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ chapter?: string }>;
}) {
  const n = Number((await searchParams).chapter);
  return (
    <Demo
      chapter={Number.isInteger(n) && n >= 0 && n <= 12 ? n : 0}
      notes={notes}
    />
  );
}

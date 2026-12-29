import { Brand } from "./Experience";
export default function Setup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <header>
        <Brand />
      </header>
      <main className="setup">
        <div className="eyebrow">SEARCH 2.0 / LIVE SESSION</div>
        <h1>{title}</h1>
        {children}
        <p>
          <a href="/demo">Explore the standalone demo →</a>
        </p>
      </main>
    </>
  );
}

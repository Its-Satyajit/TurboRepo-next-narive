export default function HomePage() {
  return (
    <main>
      <h1>🚀 TurboRepo + Next.js + React Native</h1>
      <p>
        This is the <strong>web</strong> app running at{" "}
        <code>apps/web</code>. Shared code lives in <code>packages/ui</code>.
      </p>
      <ul>
        <li>Next.js 15 (App Router)</li>
        <li>TypeScript 5</li>
        <li>Turbo 2.x pipeline</li>
        <li>Shared <code>@repo/ui</code> package</li>
      </ul>
    </main>
  );
}

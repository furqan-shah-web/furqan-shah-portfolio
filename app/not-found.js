export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="font-head text-7xl font-extrabold text-accent">404</p>
        <p className="mt-3 text-muted">This page doesn’t exist.</p>
        <a href="/" className="mt-6 inline-block rounded-xl bg-accent px-5 py-3 font-semibold text-onaccent">Back to home</a>
      </div>
    </main>
  );
}

import { HeadContent, Link, Outlet, createRootRoute } from "@tanstack/react-router"

export const Route = createRootRoute({
  head: () => ({
    meta: [{ title: "Kissena Baked Goods" }],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@700&family=IBM+Plex+Sans:wght@400;600;700&display=swap",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    ],
  }),
  component: RootLayout,
})

function RootLayout() {
  return (
    <>
      <HeadContent />
      <header className="border-b border-edge">
        <div className="max-w-4xl mx-auto px-6 py-4 flex flex-wrap gap-6 items-center justify-between">
          <Link to="/" className="font-display text-xl">
            Kissena Baked Goods
          </Link>
          <nav className="flex flex-wrap gap-6" aria-label="Site menu">
            <Link
              to="/"
              className="text-ink-soft hover:text-ink"
              activeProps={{ className: "font-semibold underline decoration-brand underline-offset-8" }}
              activeOptions={{ exact: true }}
            >
              Home
            </Link>
            <Link
              to="/income-statement"
              className="text-ink-soft hover:text-ink"
              activeProps={{ className: "font-semibold underline decoration-brand underline-offset-8" }}
            >
              Income Statement
            </Link>
            <Link
              to="/balance-sheet"
              className="text-ink-soft hover:text-ink"
              activeProps={{ className: "font-semibold underline decoration-brand underline-offset-8" }}
            >
              Balance Sheet
            </Link>
            <Link
              to="/disclosures"
              className="text-ink-soft hover:text-ink"
              activeProps={{ className: "font-semibold underline decoration-brand underline-offset-8" }}
              activeOptions={{ exact: true }}
            >
              Disclosures
            </Link>
          </nav>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-6 py-12">
        <Outlet />
      </main>
      <footer className="border-t border-edge mt-16">
        <div className="max-w-4xl mx-auto px-6 py-8 text-ink-soft">
          <p>Kissena Baked Goods Inc., Astoria, Queens, New York</p>
          <p>© 20X5 Kissena Baked Goods Inc.</p>
          <p>A fictional company used for accounting examples.</p>
        </div>
      </footer>
    </>
  )
}

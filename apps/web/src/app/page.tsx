import Link from "next/link";

export default function HomePage() {
  return (
    <main className="splash-page">
      <section className="splash-shell">
        <p className="eyebrow">Home Food Better Life</p>
        <h1>Fresh home food, clear pricing, simple access.</h1>
        <p className="lead">
          Choose how you want to continue. Buyers browse food and place orders. Sellers publish today&apos;s food and manage requests.
        </p>

        <div className="entry-grid" aria-label="Choose your role">
          <article className="entry-card">
            <div>
              <p className="eyebrow">Buyer</p>
              <h2>Find food nearby</h2>
              <p>Browse today&apos;s items, book online, and complete checkout with all charges shown first.</p>
            </div>
            <Link className="entry-button" href="/buyer/login">
              Buyer Login
            </Link>
          </article>

          <article className="entry-card">
            <div>
              <p className="eyebrow">Seller</p>
              <h2>Publish food today</h2>
              <p>Add your prepared food, set pickup or delivery, and track orders from one place.</p>
            </div>
            <Link className="entry-button" href="/seller/login">
              Seller Login
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}

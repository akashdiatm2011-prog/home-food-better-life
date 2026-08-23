import Link from "next/link";
import { RoleGate } from "@/components/role-gate";
import { SignOutButton } from "@/components/sign-out-button";

const listings = [
  {
    id: "paneer-paratha",
    title: "Paneer Paratha Combo",
    status: "Live",
    orders: 6,
    delivery: "Pickup or delivery",
    price: 90,
  },
  {
    id: "rice-bowl",
    title: "Veg Rice Bowl",
    status: "Draft",
    orders: 0,
    delivery: "Pickup only",
    price: 75,
  },
];

function SellerDashboard() {
  return (
    <main>
      <nav className="topbar" aria-label="Seller navigation">
        <div>
          <Link className="ghost button-link" href="/">
            Home
          </Link>
          <strong>Seller Page</strong>
        </div>
        <SignOutButton />
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow">Seller view</p>
          <h1>Upload today&apos;s food and keep every charge visible.</h1>
          <p className="lead">
            Sellers manage their food list, decide pickup or delivery, and track orders after login.
          </p>
        </div>
        <aside className="trust-panel" aria-label="Seller summary">
          <span>Prepared today</span>
          <strong>18</strong>
          <p>Listings ready for booking</p>
        </aside>
      </section>

      <section className="workspace">
        <div className="feed">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Seller dashboard</p>
              <h2>Food listings</h2>
            </div>
            <button className="ghost" type="button">Add new</button>
          </div>

          <div className="food-grid">
            {listings.map((item) => (
              <article className="food-card" key={item.id}>
                <div className="food-photo" aria-hidden="true">
                  {item.title
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div className="food-card-body">
                  <div className="food-title-row">
                    <h3>{item.title}</h3>
                    <strong>INR {item.price}</strong>
                  </div>
                  <p>Status: {item.status}</p>
                  <p>{item.delivery}</p>
                  <div className="labels">
                    <span>{item.orders} orders</span>
                  </div>
                  <div className="food-actions">
                    <span>Update listing details anytime</span>
                    <button type="button">Edit</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="checkout" aria-label="Seller upload panel">
          <p className="eyebrow">New item</p>
          <h2>Publish today&apos;s food</h2>
          <form className="seller-form">
            <label>
              Food name
              <input value="Mixed Veg Thali" readOnly />
            </label>
            <label>
              Price per plate
              <input value="INR 110" readOnly />
            </label>
            <label>
              Quantity available
              <input value="15 plates" readOnly />
            </label>
            <label>
              Quality note
              <textarea value="Prepared this morning with fresh vegetables." readOnly />
            </label>
            <button type="button">Publish listing</button>
          </form>
        </aside>
      </section>
    </main>
  );
}

export default function SellerPage() {
  return <RoleGate allowedRoles={["vendor"]}><SellerDashboard /></RoleGate>;
}

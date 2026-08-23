import Link from "next/link";
import { RoleGate } from "@/components/role-gate";
import { SignOutButton } from "@/components/sign-out-button";

const buyerListings = [
  {
    id: "veg-thali",
    title: "Homemade Veg Thali",
    vendor: "Anita's Kitchen",
    location: "Salt Lake, 1.2 km",
    price: 120,
    deliveryCharge: 35,
    labels: ["Fresh today", "Veg", "Pickup or delivery"],
  },
  {
    id: "chicken-biryani",
    title: "Chicken Biryani",
    vendor: "Rahul Home Foods",
    location: "New Town, 2.4 km",
    price: 180,
    deliveryCharge: 0,
    labels: ["Fresh today", "Non-veg", "Pickup only"],
  },
  {
    id: "paneer-bowl",
    title: "Paneer Rice Bowl",
    vendor: "Mina's Home Kitchen",
    location: "Garia, 3.1 km",
    price: 95,
    deliveryCharge: 25,
    labels: ["Fresh today", "Veg", "Delivery available"],
  },
];

const selectedItem = buyerListings[0];
const quantity = 2;
const subtotal = selectedItem.price * quantity;
const deliveryCharge = selectedItem.deliveryCharge;
const platformCharge = 10;
const tax = 0;
const total = subtotal + deliveryCharge + platformCharge + tax;

function BuyerDashboard() {
  return (
    <main>
      <nav className="topbar" aria-label="Buyer navigation">
        <div>
          <Link className="ghost button-link" href="/">
            Home
          </Link>
          <strong>Buyer Page</strong>
        </div>
        <SignOutButton />
      </nav>

      <section className="buyer-hero">
        <div>
          <p className="eyebrow">Buyer view</p>
          <h1>Choose today&apos;s food, then pay with all charges shown up front.</h1>
          <p className="lead">
            The buyer page is where people browse nearby food, compare vendors, and see pickup or delivery costs before booking.
          </p>
        </div>
        <aside className="trust-panel" aria-label="Buyer summary">
          <span>Saved address</span>
          <strong>Home</strong>
          <p>Salt Lake, Kolkata</p>
          <p>Default fulfillment: delivery</p>
        </aside>
      </section>

      <section className="workspace">
        <div className="feed">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Nearby listings</p>
              <h2>Available today</h2>
            </div>
            <button className="ghost" type="button">Sort</button>
          </div>

          <div className="food-grid">
            {buyerListings.map((food) => (
              <article className="food-card" key={food.id}>
                <div className="food-photo" aria-hidden="true">
                  {food.title
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <div className="food-card-body">
                  <div className="food-title-row">
                    <h3>{food.title}</h3>
                    <strong>INR {food.price}</strong>
                  </div>
                  <p>{food.vendor} - {food.location}</p>
                  <div className="labels">
                    {food.labels.map((label) => (
                      <span key={label}>{label}</span>
                    ))}
                  </div>
                  <div className="food-actions">
                    <span>Delivery charge: INR {food.deliveryCharge || 0}</span>
                    <button type="button">Open</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="checkout" aria-label="Buyer checkout summary">
          <p className="eyebrow">Checkout preview</p>
          <h2>{selectedItem.title}</h2>
          <p>{quantity} plates - Delivery selected</p>
          <dl>
            <div>
              <dt>Food subtotal</dt>
              <dd>INR {subtotal}</dd>
            </div>
            <div>
              <dt>Delivery charge</dt>
              <dd>INR {deliveryCharge}</dd>
            </div>
            <div>
              <dt>Platform charge</dt>
              <dd>INR {platformCharge}</dd>
            </div>
            <div>
              <dt>Tax</dt>
              <dd>INR {tax}</dd>
            </div>
            <div className="total">
              <dt>Total payable</dt>
              <dd>INR {total}</dd>
            </div>
          </dl>
          <button type="button">Pay online</button>
          <p className="microcopy">Pickup is available where shown. Delivery only adds the delivery charge listed here.</p>
        </aside>
      </section>
    </main>
  );
}

export default function BuyerPage() {
  return <RoleGate allowedRoles={["buyer"]}><BuyerDashboard /></RoleGate>;
}

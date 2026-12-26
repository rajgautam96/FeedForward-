import React from "react";
import {
  ArrowRight,
  HeartHandshake,
  PackageCheck,
  Truck,
  Leaf,
} from "lucide-react";
export default function Home({ navigate }) {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">
            <Leaf size={16} /> A little food goes a long way.
          </span>
          <h1>
            Good food.
            <br />
            Better <em>tomorrows.</em>
          </h1>
          <p>
            Connect surplus food with the communities that need it. Every meal
            rescued is a step towards a world without hunger.
          </p>
          <div className="actions">
            <button className="yellow" onClick={() => navigate("Donate")}>
              Donate food <ArrowRight size={18} />
            </button>
            <button className="outline" onClick={() => navigate("Explore")}>
              Find available food
            </button>
          </div>
        </div>
        <div className="hero-media">
          <div className="hero-image" />
          <div className="float-card">
            <span className="float-icon">
              <HeartHandshake size={27} />
            </span>
            <div>
              <strong>Share what you have.</strong>
              <small>Make a meaningful difference.</small>
            </div>
          </div>
        </div>
      </section>
      <section className="strip">
        <div>
          <PackageCheck />
          <strong>Rescue surplus food</strong>
        </div>
        <div>
          <HeartHandshake />
          <strong>Connect local communities</strong>
        </div>
        <div>
          <Truck />
          <strong>Coordinate safe pickups</strong>
        </div>
      </section>
      <section className="intro">
        <div>
          <p className="eyebrow">WHY FEEDFORWARD</p>
          <h2>
            From your kitchen
            <br />
            to someone's table.
          </h2>
        </div>
        <p>
          Restaurants, grocery stores and community organizations can work
          together to reduce preventable waste and make nutritious meals more
          accessible.
        </p>
      </section>
      <section className="steps">
        {[
          [
            "01",
            "List surplus",
            "Share the food type, quantity, pickup location and availability.",
          ],
          [
            "02",
            "Connect locally",
            "Find organizations that can collect and distribute the food.",
          ],
          [
            "03",
            "Deliver with care",
            "Follow collection and delivery updates in one place.",
          ],
        ].map(([n, t, d]) => (
          <article key={n}>
            <span>{n}</span>
            <h3>{t}</h3>
            <p>{d}</p>
            <button
              className="text-button"
              onClick={() =>
                navigate(
                  n === "01" ? "Donate" : n === "02" ? "Explore" : "Track",
                )
              }
            >
              Learn more <ArrowRight size={15} />
            </button>
          </article>
        ))}
      </section>
      <section className="cta">
        <h2>Let no good meal go to waste.</h2>
        <button className="yellow" onClick={() => navigate("Donate")}>
          Start donating <ArrowRight size={17} />
        </button>
      </section>
    </>
  );
}

import React, { useState } from "react";
import {
  ArrowRight, ArrowUpRight, HeartHandshake, PackageCheck, Truck,
  Search, HandHeart, Sprout, Sparkles,
} from "lucide-react";

const categories = [
  { name: "Cooked meals", description: "Ready-to-share meals", image: "meals.jpg" },
  { name: "Bakery", description: "Fresh bread & baked goods", image: "bread.jpg" },
  { name: "Produce", description: "Fruit & vegetables", image: "produce.jpg" },
];

const process = [
  { title: "Share surplus food", text: "Restaurants and shops can list available food with quantities and pickup details.", icon: PackageCheck, page: "Donate" },
  { title: "Connect with local partners", text: "Organizations can find suitable donations and coordinate a collection.", icon: HandHeart, page: "Explore" },
  { title: "Follow the food journey", text: "Keep track of each pickup, from collection through delivery.", icon: Truck, page: "Track" },
];

export default function Home({ navigate, onExplore }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow"><Sprout size={18} /> Less waste. More nourishment.</p>
          <h1>Good food deserves a <em>second chance.</em></h1>
          <p className="hero-description">
            Bring surplus food and local communities together. Find a donation,
            share what you have, and make every meal count.
          </p>
          <form className="hero-search" onSubmit={(e) => {
            e.preventDefault();
            onExplore(query, category);
          }}>
            <div className="hero-search-input">
              <Search size={19} aria-hidden="true" />
              <input value={query} onChange={(e) => setQuery(e.target.value)}
                aria-label="Search food or location" placeholder="Food or location" />
            </div>
            <select value={category} onChange={(e) => setCategory(e.target.value)}
              aria-label="Food category">
              <option value="All">All categories</option>
              {categories.map(({ name }) => <option key={name}>{name}</option>)}
              <option>Packaged food</option>
            </select>
            <button className="yellow" type="submit">Find food <ArrowRight size={16} /></button>
          </form>
          <button className="hero-link text-button" onClick={() => navigate("Donate")}>
            Have food to share? List a donation <ArrowUpRight size={17} />
          </button>
        </div>
        <div className="hero-media">
          <div className="collage-main">
            <img src="/images/community.jpg" alt="Volunteers packing food donations together" fetchPriority="high" />
          </div>
          <div className="collage-bottom">
            <img src="/images/produce.jpg" alt="Fresh vegetables ready to share" />
            <img src="/images/volunteers.jpg" alt="Volunteers transporting relief supplies" />
          </div>
          <div className="collage-mark" aria-hidden="true"><HeartHandshake size={34} strokeWidth={1.5} /></div>
        </div>
      </section>

      <section className="category-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Find what you need</p>
            <h2>Food worth <em>sharing.</em></h2>
          </div>
          <div className="section-heading-right">
            <p>Discover donations by food type and connect with the people offering them.</p>
            <button className="yellow" onClick={() => onExplore("", "All")}>
              Explore all food <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
        <div className="category-grid">
          {categories.map((c) => (
            <button key={c.name} className="category-card" onClick={() => onExplore("", c.name)}>
              <div className="category-photo"><img src={"/images/" + c.image} alt="" loading="lazy" /></div>
              <div className="category-info">
                <div><h3>{c.name}</h3><p>{c.description}</p></div>
                <span className="category-arrow"><ArrowUpRight size={22} /></span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="journey-section">
        <div className="journey-inner">
          <div className="journey-intro">
            <p className="eyebrow">How FeedForward works</p>
            <h2>From surplus to <em>shared meals.</em></h2>
            <p>A simple way for donors, community organizations and volunteers to work together — one pickup at a time.</p>
            <button className="yellow" onClick={() => navigate("Donate")}>
              Start donating <ArrowRight size={18} />
            </button>
            <div className="journey-photo">
              <img src="/images/volunteers.jpg" alt="A team of volunteers coordinating food relief" loading="lazy" />
            </div>
          </div>
          <div className="journey-steps">
            {process.map(({ title, text, icon: Icon, page }) => (
              <article key={page}>
                <span className="journey-icon"><Icon size={29} strokeWidth={1.6} /></span>
                <div><h3>{title}</h3><p>{text}</p>
                  <button className="text-button" onClick={() => navigate(page)}>
                    {page === "Donate" ? "List food" : page === "Explore" ? "Find food" : "Track pickups"} <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="advisor-banner">
        <div className="advisor-banner-icon"><Sparkles size={32} strokeWidth={1.6} /></div>
        <div>
          <p className="eyebrow">Food rescue advisor</p>
          <h2>Plan your next donation.</h2>
          <p>Get guidance on coordinating pickups and organizing a donation.</p>
        </div>
        <button className="primary" onClick={() => navigate("Advisor")}>Ask AI advisor <ArrowRight size={17} /></button>
      </section>
    </main>
  );
}

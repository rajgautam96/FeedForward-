import React from "react";
import { MapPin, Clock, Package, ArrowUpRight } from "lucide-react";
export default function DonationCard({ d, onNext, role, connected }) {
  const expired =
    new Date(d.expiresAt) <= new Date() && d.status === "AVAILABLE";
  const labels = {
    AVAILABLE: "Claim donation",
    CLAIMED: "Mark collected",
    COLLECTED: "Mark delivered",
  };
  const next = {
    AVAILABLE: "CLAIMED",
    CLAIMED: "COLLECTED",
    COLLECTED: "DELIVERED",
  };
  const eligible = !connected || role === "NGO" || role === "VOLUNTEER";
  return (
    <article className="donation-card">
      <div className="card-top">
        <span className="food-icon">
          <Package size={23} />
        </span>
        <span
          className={"status " + (expired ? "expired" : d.status.toLowerCase())}
        >
          {expired ? "Expired" : d.status.toLowerCase()}
        </span>
      </div>
      <p className="eyebrow">{d.category}</p>
      <h3>{d.name}</h3>
      <p>{d.organization}</p>
      <div className="info">
        <span>
          <MapPin size={15} />
          {d.city}
        </span>
        <span>
          <Clock size={15} />
          Until{" "}
          {new Date(d.expiresAt).toLocaleString([], {
            dateStyle: "short",
            timeStyle: "short",
          })}
        </span>
      </div>
      <p className="note">{d.notes}</p>
      <div className="card-bottom">
        <b>
          {d.servings} <small>servings</small>
        </b>
        <a
          href={
            "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(d.city)
          }
          target="_blank"
          rel="noreferrer"
        >
          Map <ArrowUpRight size={14} />
        </a>
      </div>
      {!expired && labels[d.status] && eligible && (
        <button
          className="secondary wide"
          onClick={() => onNext(d.id, next[d.status])}
        >
          {labels[d.status]}
        </button>
      )}
    </article>
  );
}

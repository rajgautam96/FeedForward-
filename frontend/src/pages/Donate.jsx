import React from "react";
export default function Donate({ onSubmit }) {
  return (
    <section className="workspace">
      <p className="eyebrow">DONOR WORKSPACE</p>
      <h1>Share surplus food.</h1>
      <p>
        Provide accurate information so recipients can plan their collection.
      </p>
      <form
        className="form-panel"
        onSubmit={(e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(e.currentTarget));
          data.servings = Number(data.servings);
          data.expiresAt = new Date(data.expiresAt).toISOString();
          onSubmit(data);
        }}
      >
        <div className="form-grid">
          <label>
            Food name
            <input
              name="name"
              required
              placeholder="Vegetable rice and dal"
              maxLength="120"
            />
          </label>
          <label>
            Organization
            <input
              name="organization"
              required
              placeholder="Restaurant or store"
              maxLength="120"
            />
          </label>
          <label>
            Category
            <select name="category">
              <option>Cooked meals</option>
              <option>Bakery</option>
              <option>Produce</option>
              <option>Packaged food</option>
            </select>
          </label>
          <label>
            Number of servings
            <input name="servings" type="number" min="1" max="10000" required />
          </label>
          <label>
            Pickup area or address
            <input
              name="city"
              required
              placeholder="BTM Layout, Bengaluru"
              maxLength="200"
            />
          </label>
          <label>
            Available until
            <input
              name="expiresAt"
              type="datetime-local"
              min={new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
                .toISOString()
                .slice(0, 16)}
              required
            />
          </label>
        </div>
        <label>
          Storage, allergens and pickup instructions
          <textarea
            name="notes"
            required
            maxLength="1000"
            rows="4"
            placeholder="Include preparation time, temperature history and known allergens."
          />
        </label>
        <label className="check">
          <input type="checkbox" required /> I will confirm food handling and
          suitability with the recipient before collection.
        </label>
        <button className="primary">Publish donation</button>
      </form>
    </section>
  );
}

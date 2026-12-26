import { api, connected, readLocal, writeLocal } from "./api";
const initial = [
  {
    id: "1",
    name: "Vegetable rice & dal",
    organization: "Green Table Kitchen",
    city: "BTM Layout, Bengaluru",
    servings: 45,
    category: "Cooked meals",
    status: "AVAILABLE",
    expiresAt: new Date(Date.now() + 10800000).toISOString(),
    notes: "Packed individually; verify storage and allergens with donor.",
  },
  {
    id: "2",
    name: "Fresh bread & rolls",
    organization: "The Morning Oven",
    city: "Koramangala, Bengaluru",
    servings: 30,
    category: "Bakery",
    status: "AVAILABLE",
    expiresAt: new Date(Date.now() + 18000000).toISOString(),
    notes: "Contains wheat.",
  },
  {
    id: "3",
    name: "Seasonal fresh produce",
    organization: "Harvest Market",
    city: "Jayanagar, Bengaluru",
    servings: 24,
    category: "Produce",
    status: "AVAILABLE",
    expiresAt: new Date(Date.now() + 86400000).toISOString(),
    notes: "Whole produce, collection during opening hours.",
  },
];
const key = "feedforward-donations";
export async function listDonations() {
  return connected ? api("/donations") : readLocal(key, initial);
}
export async function createDonation(data) {
  if (connected)
    return api("/donations", { method: "POST", body: JSON.stringify(data) });
  const items = await listDonations(),
    item = { ...data, id: crypto.randomUUID(), status: "AVAILABLE" };
  writeLocal(key, [item, ...items]);
  return item;
}
export async function advanceDonation(id, status) {
  if (connected)
    return api("/donations/" + id + "/status", {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
  const items = await listDonations();
  let found;
  const next = items.map((d) => (d.id === id ? (found = { ...d, status }) : d));
  writeLocal(key, next);
  return found;
}
export async function askAdvisor(question) {
  if (connected)
    return api("/ai/advice", {
      method: "POST",
      body: JSON.stringify({ question }),
    });
  return {
    answer:
      "Planning checklist: confirm the recipient can handle the quantity and dietary requirements, verify packaging, preparation time and storage with the donor, and arrange timely collection. Do not rely on this tool to decide whether food is safe. Follow applicable food-safety guidance.",
    source: "Offline checklist",
  };
}

"use client";
import { useMemo, useState } from "react";
import { categories, menuItems } from "@/lib/menu";
import { useCart } from "@/components/CartProvider";
export default function MenuPage() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const { add } = useCart();
  const filtered = useMemo(() => menuItems.filter(x => (active === "All" || x.category === active) && (x.name.toLowerCase().includes(query.toLowerCase()) || x.description.toLowerCase().includes(query.toLowerCase()))), [active, query]);
  return <main className="page"><div className="page-heading"><span className="eyebrow">FRESH FROM OUR KITCHEN</span><h1>Our <em>menu.</em></h1><p>Find something delicious for today.</p></div><div className="tools"><div className="categories">{categories.map(c=><button key={c} className={active===c?"category active":"category"} onClick={()=>setActive(c)}>{c}</button>)}</div><input aria-label="Search dishes" placeholder="Search dishes..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="grid menu-grid">{filtered.map(item=><article className="card" key={item.id}><div className="dish-art">{item.vegetarian?"🥬":"🍛"}<small>{item.vegetarian?"VEG":"NON-VEG"}</small></div><div className="card-body"><small>{item.badge||item.category}</small><h3>{item.name}</h3><p>{item.description}</p><div className="card-bottom"><b>₹{item.price}</b><button className="add" onClick={()=>add(item)}>Add +</button></div></div></article>)}</div>{filtered.length===0&&<p className="empty">No dishes match your search.</p>}</main>;
}

"use client";
import { useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
export default function CheckoutPage() {
  const { lines, update, subtotal, clear } = useCart();
  const [name,setName]=useState(""); const [phone,setPhone]=useState(""); const [address,setAddress]=useState(""); const [kind,setKind]=useState("Delivery"); const [notes,setNotes]=useState(""); const [message,setMessage]=useState("");
  const delivery = kind === "Delivery" ? 30 : 0; const total = subtotal + delivery;
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!lines.length) { setMessage("Your cart is empty."); return; }
    if (!/^\d{10}$/.test(phone) || !name.trim() || (kind==="Delivery" && !address.trim())) { setMessage("Enter your name, valid 10-digit mobile number and delivery address."); return; }
    const number=(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER||"").replace(/\D/g,"");
    if (number.length < 10) { setMessage("WhatsApp is not configured. Add NEXT_PUBLIC_WHATSAPP_NUMBER to .env.local."); return; }
    const rows=lines.map(x=>x.item.name+" × "+x.quantity+" = ₹"+(x.item.price*x.quantity)).join("\n");
    const text="Hello MK'S KITCHEN! I would like to place an order.\n\n"+rows+"\n\nSubtotal: ₹"+subtotal+"\nDelivery estimate: ₹"+delivery+"\nEstimated total: ₹"+total+"\n\nName: "+name+"\nPhone: "+phone+"\nOrder type: "+kind+"\nAddress: "+(kind==="Delivery"?address:"Not applicable")+"\nNotes: "+(notes||"None")+"\n\nPlease confirm availability and final charges.";
    window.open("https://wa.me/"+number+"?text="+encodeURIComponent(text),"_blank","noopener,noreferrer");
    clear(); setMessage("WhatsApp opened with your order details. Send the message there to submit your request.");
  }
  return <main className="page"><div className="page-heading"><span className="eyebrow">ALMOST THERE</span><h1>Your <em>order.</em></h1><p>Review your items and send your order request.</p></div><div className="checkout"><section className="panel"><h2>Order summary</h2>{lines.length?lines.map(line=><div className="cart-line" key={line.item.id}><div><b>{line.item.name}</b><small>₹{line.item.price} each</small></div><div className="qty"><button aria-label="Decrease quantity" onClick={()=>update(line.item.id,line.quantity-1)}>−</button><span>{line.quantity}</span><button aria-label="Increase quantity" onClick={()=>update(line.item.id,line.quantity+1)}>+</button></div><b>₹{line.item.price*line.quantity}</b></div>):<p className="empty">Cart is empty. <Link href="/menu">Browse menu</Link></p>}<div className="bill"><p><span>Subtotal</span><b>₹{subtotal}</b></p><p><span>Delivery estimate</span><b>₹{delivery}</b></p><p className="total"><span>Estimated total</span><b>₹{total}</b></p><small>₹30 is a temporary delivery estimate, not a live Rapido quote. Final charges are confirmed by the kitchen.</small></div></section><form className="panel form" onSubmit={submit}><h2>Your details</h2><label>Full name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Mobile number<input value={phone} onChange={e=>setPhone(e.target.value.replace(/\D/g,"").slice(0,10))} inputMode="numeric" required/></label><label>Order type<select value={kind} onChange={e=>setKind(e.target.value)}><option>Delivery</option><option>Pickup</option><option>Dine / Visit</option></select></label>{kind==="Delivery"&&<label>Delivery address<textarea value={address} onChange={e=>setAddress(e.target.value)} required/></label>}<label>Special instructions (optional)<textarea value={notes} onChange={e=>setNotes(e.target.value)}/></label><button className="button submit" disabled={!lines.length}>Continue on WhatsApp ↗</button>{message&&<p className="status" role="status">{message}</p>}<small>Order requests are not confirmed until the kitchen replies. No online payment is collected here.</small></form></div></main>;
}

"use client";
import Link from "next/link";
import { useCart } from "./CartProvider";
export default function Header() {
  const { count } = useCart();
  return <header className="header"><Link className="brand" href="/"><span className="brand-icon">MK</span><span>MK&apos;S <b>KITCHEN</b><small>TASTE BEYOND EXPECTATIONS</small></span></Link><nav><Link href="/">Home</Link><Link href="/menu">Menu</Link><Link className="cart-link" href="/checkout">Cart ({count})</Link></nav></header>;
}

export type MenuItem = { id: string; name: string; description: string; price: number; category: string; vegetarian: boolean; badge?: string };
export const categories = ["All", "Biryani", "Non-Veg Curries", "Veg Curries", "Extras", "Combos"];
export const menuItems: MenuItem[] = [
  { id: "chicken-biryani", name: "Chicken Biryani", description: "Aromatic basmati rice, tender chicken and house dum masala.", price: 149, category: "Biryani", vegetarian: false, badge: "Signature offer" },
  { id: "special-chicken-biryani", name: "Special Chicken Biryani", description: "A hearty biryani with extra chicken and fragrant spices.", price: 199, category: "Biryani", vegetarian: false },
  { id: "veg-biryani", name: "Veg Biryani", description: "Seasonal vegetables layered with fragrant basmati rice.", price: 119, category: "Biryani", vegetarian: true },
  { id: "chicken-curry", name: "Chicken Curry", description: "Homestyle chicken curry with an Andhra-inspired spice blend.", price: 179, category: "Non-Veg Curries", vegetarian: false },
  { id: "spicy-chicken-curry", name: "Spicy Chicken Curry", description: "A bold curry for those who love extra heat.", price: 189, category: "Non-Veg Curries", vegetarian: false },
  { id: "paneer-curry", name: "Paneer Curry", description: "Soft paneer in a rich, gently spiced gravy.", price: 159, category: "Veg Curries", vegetarian: true },
  { id: "dal-tadka", name: "Dal Tadka", description: "Comforting lentils finished with a fragrant tempering.", price: 99, category: "Veg Curries", vegetarian: true },
  { id: "boiled-egg", name: "Boiled Egg (2 pcs)", description: "A simple add-on for your meal.", price: 30, category: "Extras", vegetarian: false },
  { id: "raita", name: "Raita", description: "Cooling yoghurt accompaniment.", price: 25, category: "Extras", vegetarian: true },
  { id: "family-combo", name: "Family Biryani Combo", description: "A sharing-size combo; confirm serving size when ordering.", price: 399, category: "Combos", vegetarian: false }
];

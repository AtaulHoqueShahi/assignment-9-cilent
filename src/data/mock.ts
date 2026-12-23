/**
 * MOCK DATA — frontend preview only.
 * Seeded demo users/menu/orders/transactions live here, kept separate from any
 * future real authentication or API layer. Replace with API calls later.
 */
import type { MenuItem, Order, Transaction, User } from "@/types";

export const CATEGORIES = [
  "All",
  "Classic Pizzas",
  "Vegetarian Pizzas",
  "Meat Lovers",
  "Specialty / Gourmet Pizzas",
  "Sides & Appetizers",
  "Beverages & Desserts",
] as const;

export const INITIAL_USERS: User[] = [
  {
    id: "u_cust_1",
    name: "Amina Rahman",
    email: "amina@example.com",
    role: "customer",
    isBlocked: false,
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "u_vend_1",
    name: "Marco Bellini",
    businessName: "Bellini Woodfire Kitchen",
    email: "marco@bellinipizza.com",
    role: "vendor",
    isBlocked: false,
    subscriptionPlan: "free",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "u_vend_2",
    name: "Sofia Alvarez",
    businessName: "Casa Di Sofia",
    email: "sofia@casadisofia.com",
    role: "vendor",
    isBlocked: false,
    subscriptionPlan: "premium",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
  },
  {
    id: "u_admin_1",
    name: "Tariq Mahmud",
    email: "admin@pizzahub.io",
    role: "admin",
    isBlocked: false,
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
  },
];

export const INITIAL_MENU: MenuItem[] = [
  {
    id: "m1",
    vendorId: "u_vend_2",
    vendorName: "Casa Di Sofia",
    vendorPlan: "premium",
    itemName: "San Marzano Margherita",
    category: "Classic Pizzas",
    description:
      "Hand-stretched sourdough crust, crushed San Marzano tomatoes, fresh fior di latte, sweet basil, and cold-pressed olive oil.",
    price: 14.5,
    location: "Gulshan, Dhaka",
    status: "approved",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "m2",
    vendorId: "u_vend_1",
    vendorName: "Bellini Woodfire Kitchen",
    vendorPlan: "free",
    itemName: "Diavola Crispy Pepperoni",
    category: "Meat Lovers",
    description:
      "Cup-and-char spicy pepperoni, aged mozzarella, chili-infused honey drizzle, and oregano.",
    price: 17.9,
    location: "Banani, Dhaka",
    status: "approved",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "m3",
    vendorId: "u_vend_2",
    vendorName: "Casa Di Sofia",
    vendorPlan: "premium",
    itemName: "Truffle Wild Mushroom",
    category: "Specialty / Gourmet Pizzas",
    description:
      "Roasted cremini & shiitake mushrooms, black truffle crema, fontina cheese, and crispy thyme.",
    price: 21.0,
    location: "Dhanmondi, Dhaka",
    status: "approved",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "m4",
    vendorId: "u_vend_1",
    vendorName: "Bellini Woodfire Kitchen",
    vendorPlan: "free",
    itemName: "Garden Heirloom Veggie",
    category: "Vegetarian Pizzas",
    description:
      "Charred zucchini, sweet bell peppers, Kalamata olives, red onions, and whipped ricotta.",
    price: 15.75,
    location: "Uttara, Dhaka",
    status: "approved",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "m5",
    vendorId: "u_vend_2",
    vendorName: "Casa Di Sofia",
    vendorPlan: "premium",
    itemName: "Garlic Knots & Marinara",
    category: "Sides & Appetizers",
    description:
      "Six warm baked dough knots brushed with roasted garlic butter, served with slow-simmered marinara.",
    price: 7.5,
    location: "Gulshan, Dhaka",
    status: "approved",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "m6",
    vendorId: "u_vend_1",
    vendorName: "Bellini Woodfire Kitchen",
    vendorPlan: "free",
    itemName: "Blood Orange Spritz & Tiramisu",
    category: "Beverages & Desserts",
    description:
      "Chilled citrus soda paired with espresso-soaked mascarpone tiramisu dusted with cocoa.",
    price: 9.25,
    location: "Banani, Dhaka",
    status: "approved",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: "m7",
    vendorId: "u_vend_1",
    vendorName: "Bellini Woodfire Kitchen",
    vendorPlan: "free",
    itemName: "Smoked Brisket BBQ Pie",
    category: "Meat Lovers",
    description:
      "Slow-smoked beef brisket, smoky BBQ glaze, pickled jalapeños, and cheddar-mozzarella blend.",
    price: 19.5,
    location: "Banani, Dhaka",
    status: "pending",
    active: true,
    images: [
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "ord_101",
    itemId: "m1",
    itemName: "San Marzano Margherita",
    itemImage: INITIAL_MENU[0].images[0],
    vendorId: "u_vend_2",
    vendorName: "Casa Di Sofia",
    customerId: "u_cust_1",
    customerName: "Amina Rahman",
    deliveryDate: "2026-12-24",
    deliveryAddress: "House 14, Road 7, Gulshan-1, Dhaka",
    message: "Extra chili flakes on the side please.",
    status: "pending",
    createdAt: "2026-12-22",
    amount: 14.5,
  },
  {
    id: "ord_102",
    itemId: "m2",
    itemName: "Diavola Crispy Pepperoni",
    itemImage: INITIAL_MENU[1].images[0],
    vendorId: "u_vend_1",
    vendorName: "Bellini Woodfire Kitchen",
    customerId: "u_cust_1",
    customerName: "Amina Rahman",
    deliveryDate: "2026-12-20",
    deliveryAddress: "House 14, Road 7, Gulshan-1, Dhaka",
    message: "Call on arrival.",
    status: "accepted",
    createdAt: "2026-12-19",
    amount: 17.9,
  },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "txn_9001",
    vendorId: "u_vend_2",
    vendorName: "Casa Di Sofia",
    plan: "premium",
    amount: 29.0,
    currency: "USD",
    stripeSessionId: "cs_live_a9b8c7d6e5",
    status: "succeeded",
    createdAt: "2026-12-01",
  },
  {
    id: "txn_9002",
    vendorId: "u_vend_1",
    vendorName: "Bellini Woodfire Kitchen",
    plan: "premium",
    amount: 29.0,
    currency: "USD",
    stripeSessionId: "cs_test_fail_1122",
    status: "failed",
    createdAt: "2026-12-10",
  },
];

/** Static marketing copy from the reference homepage. */
export const FEATURES = [
  {
    icon: "flame",
    title: "48-Hour Cold Ferment Dough",
    desc: "Every partner kitchen ferments dough slowly for airy crusts, crisp blisters, and effortless digestion.",
  },
  {
    icon: "shield-check",
    title: "Admin-Verified Quality",
    desc: "New menu items and vendors are reviewed before going live so you always order with confidence.",
  },
  {
    icon: "clock",
    title: "Transparent Order Lifecycle",
    desc: "Track pending, accepted, or cancelled orders with clear schedules and zero hidden fees.",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "The San Marzano Margherita arrived piping hot in 29 minutes. Best crust in Dhaka!",
    author: "Nadia Chowdhury",
    role: "Verified Customer",
  },
  {
    quote:
      "Upgrading to Premium boosted our orders immediately and unlocked unlimited menu listings.",
    author: "Marco Bellini",
    role: "Bellini Woodfire Kitchen",
  },
  {
    quote:
      "Clean scheduling for family dinners and super responsive local pizza shops.",
    author: "Rohan Das",
    role: "Verified Customer",
  },
] as const;

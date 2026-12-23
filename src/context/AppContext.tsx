"use client";

/**
 * Frontend-preview store (mock state only — no real auth/API yet).
 * Mirrors the reference prototype's state machine: users, menu, orders,
 * transactions, filters, modals and toasts.
 */
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  INITIAL_MENU,
  INITIAL_ORDERS,
  INITIAL_TRANSACTIONS,
  INITIAL_USERS,
} from "@/data/mock";
import type {
  MenuItem,
  MenuStatus,
  Order,
  Role,
  SortOrder,
  Toast,
  ToastType,
  Transaction,
  User,
} from "@/types";

interface NewMenuItemInput {
  itemName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  imageUrl: string;
}

interface PlaceOrderInput {
  deliveryDate: string;
  deliveryAddress: string;
  message: string;
}

interface AppContextValue {
  users: User[];
  currentUser: User | null;
  menuItems: MenuItem[];
  orders: Order[];
  transactions: Transaction[];
  toast: Toast | null;
  notify: (message: string, type?: ToastType) => void;

  // demo auth (mock — replace with real auth later)
  switchRoleDemo: (role: "guest" | Role) => void;
  signInWithEmail: (email: string) => boolean;
  registerDemoUser: (input: {
    name: string;
    email: string;
    role: Exclude<Role, "admin">;
  }) => void;
  logout: () => void;
  updateDisplayName: (name: string) => void;

  // menu filters
  selectedCategory: string;
  setSelectedCategory: (v: string) => void;
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  locationFilter: string;
  setLocationFilter: (v: string) => void;
  sortOrder: SortOrder;
  setSortOrder: (v: SortOrder) => void;
  locations: string[];
  publicMenu: MenuItem[];
  resetFilters: () => void;

  // modals
  detailItem: MenuItem | null;
  setDetailItem: (item: MenuItem | null) => void;
  orderItem: MenuItem | null;
  setOrderItem: (item: MenuItem | null) => void;
  stripeModalOpen: boolean;
  setStripeModalOpen: (open: boolean) => void;
  openOrderModal: (item: MenuItem) => void;

  // orders
  placeOrder: (input: PlaceOrderInput) => void;
  cancelOrder: (orderId: string) => void;
  vendorOrderDecision: (orderId: string, decision: "accepted" | "rejected") => void;

  // vendor / admin
  addMenuItem: (input: NewMenuItemInput) => void;
  upgradeToPremium: () => void;
  toggleBlockUser: (userId: string) => void;
  updateMenuStatus: (itemId: string, status: MenuStatus) => void;
  deleteMenuItem: (itemId: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");

  const [detailItem, setDetailItem] = useState<MenuItem | null>(null);
  const [orderItem, setOrderItem] = useState<MenuItem | null>(null);
  const [stripeModalOpen, setStripeModalOpen] = useState(false);

  const notify = useCallback((message: string, type: ToastType = "success") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, type });
    toastTimer.current = setTimeout(() => setToast(null), 3600);
  }, []);

  const switchRoleDemo = useCallback(
    (role: "guest" | Role) => {
      if (role === "guest") {
        setCurrentUser(null);
        router.push("/");
        notify("Switched to Guest view.", "info");
        return;
      }
      const found = users.find((u) => u.role === role);
      if (found) {
        setCurrentUser(found);
        router.push(`/dashboard/${found.role}`);
        notify(`Signed in as ${found.name} (${role.toUpperCase()})`);
      }
    },
    [users, router, notify],
  );

  const signInWithEmail = useCallback(
    (email: string) => {
      const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (!found) {
        notify("No account matched that email. Try a Demo Role switcher above.", "error");
        return false;
      }
      setCurrentUser(found);
      router.push(`/dashboard/${found.role}`);
      notify(`Welcome back, ${found.name}!`);
      return true;
    },
    [users, router, notify],
  );

  const registerDemoUser = useCallback(
    (input: { name: string; email: string; role: Exclude<Role, "admin"> }) => {
      const newUser: User = {
        id: `u_${Date.now()}`,
        name: input.name || "Pizza Fan",
        email: input.email,
        role: input.role, // Admin cannot be created via public signup
        isBlocked: false,
        subscriptionPlan: input.role === "vendor" ? "free" : undefined,
        image:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=160&q=80",
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      router.push(`/dashboard/${newUser.role}`);
      notify(`Account created as ${newUser.role}!`);
    },
    [router, notify],
  );

  const logout = useCallback(() => switchRoleDemo("guest"), [switchRoleDemo]);

  const updateDisplayName = useCallback(
    (name: string) => {
      if (!currentUser) return;
      const updated = { ...currentUser, name };
      setCurrentUser(updated);
      setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updated : u)));
    },
    [currentUser],
  );

  const locations = useMemo(() => {
    const set = new Set(
      menuItems
        .filter((m) => m.status === "approved" && m.active)
        .map((m) => m.location),
    );
    return ["All", ...Array.from(set)];
  }, [menuItems]);

  const publicMenu = useMemo(() => {
    return menuItems
      .filter((item) => item.status === "approved" && item.active)
      .filter((item) => (selectedCategory === "All" ? true : item.category === selectedCategory))
      .filter((item) => (locationFilter === "All" ? true : item.location === locationFilter))
      .filter((item) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          item.itemName.toLowerCase().includes(q) ||
          item.vendorName.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortOrder === "asc") return a.price - b.price;
        if (sortOrder === "desc") return b.price - a.price;
        return (b.vendorPlan === "premium" ? 1 : 0) - (a.vendorPlan === "premium" ? 1 : 0);
      });
  }, [menuItems, selectedCategory, locationFilter, searchQuery, sortOrder]);

  const resetFilters = useCallback(() => {
    setSelectedCategory("All");
    setLocationFilter("All");
    setSearchQuery("");
  }, []);

  const openOrderModal = useCallback(
    (item: MenuItem) => {
      if (!currentUser) {
        notify("Please sign in as a Customer to place an order.", "error");
        router.push("/auth?mode=signin");
        return;
      }
      if (currentUser.isBlocked) {
        notify("Your account is blocked. Contact support.", "error");
        return;
      }
      if (currentUser.role === "admin") {
        notify("Admins cannot place customer orders.", "error");
        return;
      }
      if (currentUser.role === "vendor" && currentUser.id === item.vendorId) {
        notify("Vendors cannot order their own menu items.", "error");
        return;
      }
      if (item.status !== "approved" || !item.active) {
        notify("Only approved & active items can be ordered.", "error");
        return;
      }
      setOrderItem(item);
    },
    [currentUser, router, notify],
  );

  const placeOrder = useCallback(
    ({ deliveryDate, deliveryAddress, message }: PlaceOrderInput) => {
      if (!orderItem || !currentUser) return;
      const duplicate = orders.find(
        (o) =>
          o.customerId === currentUser.id &&
          o.itemId === orderItem.id &&
          o.deliveryDate === deliveryDate &&
          o.status === "pending",
      );
      if (duplicate) {
        notify("You already have a pending order for this item on that date.", "error");
        return;
      }
      const newOrder: Order = {
        id: `ord_${Date.now().toString().slice(-4)}`,
        itemId: orderItem.id,
        itemName: orderItem.itemName,
        itemImage: orderItem.images[0],
        vendorId: orderItem.vendorId,
        vendorName: orderItem.vendorName,
        customerId: currentUser.id,
        customerName: currentUser.name,
        deliveryDate,
        deliveryAddress,
        message,
        status: "pending",
        createdAt: "2026-12-22",
        amount: orderItem.price,
      };
      setOrders((prev) => [newOrder, ...prev]);
      setOrderItem(null);
      notify("Order submitted! Status: Pending.");
    },
    [orderItem, currentUser, orders, notify],
  );

  const cancelOrder = useCallback(
    (orderId: string) => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId) return o;
          if (o.customerId !== currentUser?.id) return o;
          if (o.status !== "pending") return o;
          return { ...o, status: "cancelled" as Order["status"] };
        }),
      );
      notify("Pending order cancelled.");
    },
    [currentUser, notify],
  );

  const vendorOrderDecision = useCallback(
    (orderId: string, decision: "accepted" | "rejected") => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId) return o;
          if (o.vendorId !== currentUser?.id || o.status !== "pending") return o;
          return { ...o, status: decision };
        }),
      );
      notify(`Order ${decision}.`);
    },
    [currentUser, notify],
  );

  const addMenuItem = useCallback(
    (input: NewMenuItemInput) => {
      if (!currentUser || currentUser.role !== "vendor") return;
      const activeCount = menuItems.filter(
        (m) => m.vendorId === currentUser.id && m.active,
      ).length;
      if (currentUser.subscriptionPlan === "free" && activeCount >= 3) {
        notify("Free plan limit reached (max 3 active items). Upgrade to Premium!", "error");
        setStripeModalOpen(true);
        return;
      }
      const created: MenuItem = {
        id: `m_${Date.now()}`,
        vendorId: currentUser.id,
        vendorName: currentUser.businessName || currentUser.name,
        vendorPlan: currentUser.subscriptionPlan || "free",
        itemName: input.itemName,
        category: input.category,
        description: input.description,
        price: input.price || 12.0,
        location: input.location,
        status: "pending",
        active: true,
        images: [input.imageUrl],
      };
      setMenuItems((prev) => [created, ...prev]);
      notify("Menu item submitted with Pending status for Admin review.");
      router.push("/dashboard/vendor/my-items");
    },
    [currentUser, menuItems, router, notify],
  );

  const upgradeToPremium = useCallback(() => {
    if (!currentUser || currentUser.role !== "vendor") return;
    const txn: Transaction = {
      id: `txn_${Date.now().toString().slice(-4)}`,
      vendorId: currentUser.id,
      vendorName: currentUser.businessName || currentUser.name,
      plan: "premium",
      amount: 29.0,
      currency: "USD",
      stripeSessionId: `cs_live_${Math.random().toString(36).slice(2, 10)}`,
      status: "succeeded",
      createdAt: "2026-12-22",
    };
    setTransactions((prev) => [txn, ...prev]);
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, subscriptionPlan: "premium" as const } : u)),
    );
    setCurrentUser((prev) => (prev ? { ...prev, subscriptionPlan: "premium" } : prev));
    setMenuItems((prev) =>
      prev.map((m) => (m.vendorId === currentUser.id ? { ...m, vendorPlan: "premium" as const } : m)),
    );
    setStripeModalOpen(false);
    notify("Webhook verified! Upgraded to Premium Subscription.");
  }, [currentUser, notify]);

  const toggleBlockUser = useCallback(
    (userId: string) => {
      setUsers((prev) => {
        const next = prev.map((u) => (u.id === userId ? { ...u, isBlocked: !u.isBlocked } : u));
        const updatedSelf = next.find((u) => u.id === userId);
        if (updatedSelf && currentUser?.id === userId) setCurrentUser(updatedSelf);
        return next;
      });
      notify("User block status updated.");
    },
    [currentUser, notify],
  );

  const updateMenuStatus = useCallback(
    (itemId: string, status: MenuStatus) => {
      setMenuItems((prev) => prev.map((m) => (m.id === itemId ? { ...m, status } : m)));
      notify(`Item marked as ${status}.`);
    },
    [notify],
  );

  const deleteMenuItem = useCallback(
    (itemId: string) => {
      setMenuItems((prev) => prev.filter((m) => m.id !== itemId));
      if (detailItem?.id === itemId) setDetailItem(null);
      if (orderItem?.id === itemId) setOrderItem(null);
      notify("Menu item removed.");
    },
    [notify, detailItem, orderItem],
  );

  const value: AppContextValue = {
    users,
    currentUser,
    menuItems,
    orders,
    transactions,
    toast,
    notify,
    switchRoleDemo,
    signInWithEmail,
    registerDemoUser,
    logout,
    updateDisplayName,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    locationFilter,
    setLocationFilter,
    sortOrder,
    setSortOrder,
    locations,
    publicMenu,
    resetFilters,
    detailItem,
    setDetailItem,
    orderItem,
    setOrderItem,
    stripeModalOpen,
    setStripeModalOpen,
    openOrderModal,
    placeOrder,
    cancelOrder,
    vendorOrderDecision,
    addMenuItem,
    upgradeToPremium,
    toggleBlockUser,
    updateMenuStatus,
    deleteMenuItem,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

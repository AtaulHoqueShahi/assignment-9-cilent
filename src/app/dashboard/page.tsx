"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";

export default function DashboardIndexPage() {
  const router = useRouter();
  const { currentUser } = useApp();

  useEffect(() => {
    if (currentUser) {
      router.replace(`/dashboard/${currentUser.role}`);
    } else {
      router.replace("/auth?mode=signin");
    }
  }, [currentUser, router]);

  return null;
}

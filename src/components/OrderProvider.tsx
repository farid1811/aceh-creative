"use client";

import { createContext, useContext, useRef, useState } from "react";
import { OrderModal } from "@/components/OrderModal";
import { CONSULTATION, type Category } from "@/data/packages";

export type CategoryFilter = Category | "semua";

type OrderContextValue = {
  openOrder: (packageId?: string) => void;
  category: CategoryFilter;
  setCategory: (category: CategoryFilter) => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function useOrder() {
  const value = useContext(OrderContext);
  if (!value) throw new Error("useOrder harus dipakai di dalam OrderProvider");
  return value;
}

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [packageId, setPackageId] = useState(CONSULTATION);
  const [category, setCategory] = useState<CategoryFilter>("semua");

  function openOrder(id = CONSULTATION) {
    setPackageId(id);
    dialogRef.current?.showModal();
  }

  return (
    <OrderContext value={{ openOrder, category, setCategory }}>
      {children}
      <OrderModal
        ref={dialogRef}
        packageId={packageId}
        onPackageChange={setPackageId}
      />
    </OrderContext>
  );
}

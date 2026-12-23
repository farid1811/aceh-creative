"use client";

import { useOrder } from "@/components/OrderProvider";

export function OrderButton({
  packageId,
  className,
  children,
}: {
  packageId?: string;
  className: string;
  children: React.ReactNode;
}) {
  const { openOrder } = useOrder();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() => openOrder(packageId)}
    >
      {children}
    </button>
  );
}

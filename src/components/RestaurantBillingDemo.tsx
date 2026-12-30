"use client";

import { useState } from "react";
import { Calculator, ReceiptText, RotateCcw } from "lucide-react";

interface MenuItem {
  key: string;
  label: string;
  price: number;
  category: "Drinks" | "Food";
}

const MENU_ITEMS: MenuItem[] = [
  { key: "cocktail", label: "Cocktail", price: 50, category: "Drinks" },
  { key: "iced_tea", label: "Iced Tea", price: 45, category: "Drinks" },
  { key: "hot_chocolate", label: "Hot Chocolate", price: 60, category: "Drinks" },
  { key: "orange_juice", label: "Orange Juice", price: 35, category: "Drinks" },
  { key: "milkshake", label: "Milk Shake", price: 70, category: "Drinks" },
  { key: "mountain_dew", label: "Mountain Dew", price: 40, category: "Drinks" },
  { key: "coke", label: "Coke", price: 55, category: "Drinks" },
  { key: "cobra", label: "Cobra", price: 75, category: "Drinks" },
  { key: "fried_chicken", label: "Fried Chicken", price: 490, category: "Food" },
  { key: "kare_kare", label: "Kare Kare", price: 450, category: "Food" },
  { key: "crispy_pata", label: "Crispy Pata", price: 350, category: "Food" },
  { key: "sinigang_baboy", label: "Sinigang Baboy", price: 400, category: "Food" },
  { key: "sinigang_hipon", label: "Sinigang Hipon", price: 500, category: "Food" },
  { key: "paneer_peri_peri", label: "Paneer Peri Peri", price: 250, category: "Food" },
  { key: "asparagus_tofu", label: "Asparagus Tofu", price: 650, category: "Food" },
  { key: "chicken_sisig", label: "Chicken Sisig", price: 370, category: "Food" },
];

const SERVICE_CHARGE = 1.59;
const TAX_RATE = 0.15;

export function RestaurantBillingDemo() {
  const [checked, setChecked] = useState<Record<string, boolean>>({
    iced_tea: true,
    paneer_peri_peri: true,
  });
  const [qty, setQty] = useState<Record<string, number>>({
    iced_tea: 2,
    paneer_peri_peri: 1,
  });
  const [receiptCounter, setReceiptCounter] = useState(1);
  const [receiptRef, setReceiptRef] = useState<string | null>(null);
  const [calcExpr, setCalcExpr] = useState("0");

  const drinksTotal = MENU_ITEMS.filter((i) => i.category === "Drinks").reduce(
    (sum, item) => sum + (checked[item.key] ? (qty[item.key] || 0) * item.price : 0),
    0
  );
  const foodTotal = MENU_ITEMS.filter((i) => i.category === "Food").reduce(
    (sum, item) => sum + (checked[item.key] ? (qty[item.key] || 0) * item.price : 0),
    0
  );

  const hasItems = drinksTotal > 0 || foodTotal > 0;
  const serviceCharge = hasItems ? SERVICE_CHARGE : 0;
  const subtotal = drinksTotal + foodTotal + serviceCharge;
  const tax = subtotal * TAX_RATE;
  const totalCost = subtotal + tax;

  function toggleItem(key: string) {
    const next = !checked[key];
    setChecked((prev) => ({ ...prev, [key]: next }));
    setQty((prev) => ({ ...prev, [key]: next ? Math.max(1, prev[key] || 1) : 0 }));
  }

  function updateQty(key: string, val: string) {
    const num = Math.max(0, Math.min(99, Number.parseInt(val || "0", 10) || 0));
    setQty((prev) => ({ ...prev, [key]: num }));
  }

  function generateReceipt() {
    setReceiptRef(`Bill${10908 + receiptCounter}`);
    setReceiptCounter((c) => c + 1);
  }

  function resetAll() {
    setChecked({});
    setQty({});
    setReceiptRef(null);
    setCalcExpr("0");
  }

  function handleCalcKey(k: string) {
    if (k === "C") {
      setCalcExpr("0");
      return;
    }
    if (k === "=") {
      try {
        if (!/^[0-9+\-*/. ]+$/.test(calcExpr)) return;
        const result = Function(`"use strict"; return (${calcExpr})`)();
        setCalcExpr(Number.isFinite(result) ? String(Number(result.toFixed(2))) : "Error");
      } catch {
        setCalcExpr("Error");
      }
      return;
    }
    setCalcExpr((prev) => (prev === "0" || prev === "Error" ? k : prev + k));
  }

  return (
    <div className="grid gap-6 rounded-2xl border border-white/10 bg-[#191C23] p-6 text-white lg:grid-cols-12">
      {/* Drinks & Food Menu Columns */}
      <div className="space-y-6 lg:col-span-7">
        <div className="grid gap-5 sm:grid-cols-2">
          {(["Drinks", "Food"] as const).map((cat) => (
            <div
              key={cat}
              className="rounded-xl border border-white/10 bg-[#111318] p-4"
            >
              <h2 className="font-heading text-base font-semibold text-[#647FEA]">
                {cat}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {MENU_ITEMS.filter((m) => m.category === cat).map((item) => {
                  const active = Boolean(checked[item.key]);
                  return (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-2 text-sm"
                    >
                      <label
                        htmlFor={`item-check-${item.key}`}
                        className="flex cursor-pointer items-center gap-2 text-[#C8CDD8]"
                      >
                        <input
                          id={`item-check-${item.key}`}
                          name={`check-${item.key}`}
                          type="checkbox"
                          checked={active}
                          onChange={() => toggleItem(item.key)}
                          className="h-4 w-4 rounded accent-[#647FEA]"
                        />
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-[#737780]">
                          P{item.price}
                        </span>
                      </label>
                      <input
                        id={`item-qty-${item.key}`}
                        name={`qty-${item.key}`}
                        type="number"
                        min={0}
                        max={99}
                        disabled={!active}
                        aria-label={`${item.label} quantity`}
                        value={active ? qty[item.key] ?? 1 : 0}
                        onChange={(e) => updateQty(item.key, e.target.value)}
                        className="w-14 rounded border border-white/15 bg-[#191C23] px-2 py-1 text-right font-mono text-xs text-white disabled:opacity-40"
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Totals Summary */}
        <div className="grid gap-3 rounded-xl border border-white/10 bg-[#111318] p-4 text-sm sm:grid-cols-3">
          <div>
            <p className="text-xs text-[#A1A6B3]">Total of Drinks</p>
            <p className="mt-0.5 font-mono font-semibold">P{drinksTotal.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-[#A1A6B3]">Total of Foods</p>
            <p className="mt-0.5 font-mono font-semibold">P{foodTotal.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-[#A1A6B3]">Service Charge</p>
            <p className="mt-0.5 font-mono font-semibold">P{serviceCharge.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-[#A1A6B3]">Paid Tax (15%)</p>
            <p className="mt-0.5 font-mono font-semibold">P{tax.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-[#A1A6B3]">Sub Total</p>
            <p className="mt-0.5 font-mono font-semibold">P{subtotal.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-xs text-[#647FEA]">Total Cost</p>
            <p className="mt-0.5 font-mono text-base font-bold text-white">
              P{totalCost.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Receipt & Built-in Calculator */}
      <div className="space-y-5 lg:col-span-5">
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={generateReceipt}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#647FEA] px-4 py-2 text-xs font-medium text-white hover:bg-[#526de0]"
          >
            <ReceiptText className="h-3.5 w-3.5" />
            Generate Receipt
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#111318] px-4 py-2 text-xs font-medium text-[#C8CDD8] hover:border-white/30 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-white p-4 font-mono text-xs text-[#17191E]">
          <div className="flex items-center justify-between border-b border-[#E5E4DF] pb-2 font-semibold">
            <span>{receiptRef ? `Receipt Ref: ${receiptRef}` : "Receipt Preview"}</span>
            <span>{new Date().toISOString().slice(0, 10)}</span>
          </div>
          <div className="mt-3 max-h-40 space-y-1 overflow-y-auto">
            {MENU_ITEMS.filter((i) => checked[i.key] && (qty[i.key] || 0) > 0).map(
              (item) => (
                <div key={item.key} className="flex justify-between">
                  <span>
                    {item.label} × {qty[item.key]}
                  </span>
                  <span>P{((qty[item.key] || 0) * item.price).toFixed(2)}</span>
                </div>
              )
            )}
            {!hasItems && (
              <p className="text-[#737780]">Select items on the left to compute billing.</p>
            )}
          </div>
          <div className="mt-3 space-y-1 border-t border-[#E5E4DF] pt-2">
            <div className="flex justify-between">
              <span>Service Charge</span>
              <span>P{serviceCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax Paid (15%)</span>
              <span>P{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total Cost</span>
              <span>P{totalCost.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Built-in Calculator */}
        <div className="rounded-xl border border-white/10 bg-[#111318] p-4">
          <div className="flex items-center justify-between text-xs text-[#A1A6B3]">
            <span className="inline-flex items-center gap-1.5 font-mono">
              <Calculator className="h-3.5 w-3.5 text-[#8974C9]" />
              Calculator
            </span>
          </div>
          <div className="mt-2 rounded-lg border border-white/10 bg-[#191C23] px-3 py-2 text-right font-mono text-base text-white">
            {calcExpr}
          </div>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {["7", "8", "9", "+", "4", "5", "6", "-", "1", "2", "3", "*", "0", "C", "=", "/"].map(
              (key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleCalcKey(key)}
                  className="rounded-lg border border-white/10 bg-[#191C23] py-2 font-mono text-xs font-semibold text-white hover:border-[#647FEA] hover:bg-[#647FEA]/20"
                >
                  {key}
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

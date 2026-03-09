"use client";

import { useState } from "react";
import { loadRazorpayScript } from "@/lib/razorpay";
import { Sparkles, Check, Shield } from "lucide-react";

declare global {
  interface Window {
    Razorpay: new (options: {
      key: string;
      amount: number;
      currency: string;
      name: string;
      description: string;
      order_id: string;
      handler: (response: { razorpay_payment_id: string; razorpay_order_id: string }) => void;
    }) => { open: () => void };
  }
}

interface PaywallProps {
  reportId: string;
  amount: number;
  onSuccess?: () => void;
}

const INCLUDES = [
  "4-week action plan with weekly focus",
  "Specific tasks for each week",
  "Clear 30-day milestone checkpoint",
];

export function Paywall({ reportId, amount, onSuccess }: PaywallProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async () => {
    setError(null);
    setIsLoading(true);

    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reportId, amount }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to create order");
      }

      const { orderId, keyId } = await res.json();

      if (!keyId) {
        throw new Error("Payment not configured. Add Razorpay keys to .env");
      }

      await loadRazorpayScript();

      const options = {
        key: keyId,
        amount: amount * 100,
        currency: "INR",
        name: "StuckNoMore",
        description: "Full Clarity Report + 30-day Action Plan",
        order_id: orderId,
        handler: async function (response: {
          razorpay_payment_id: string;
          razorpay_order_id: string;
        }) {
          const verifyRes = await fetch("/api/payment/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              reportId,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
            }),
          });

          if (verifyRes.ok) {
            onSuccess?.();
            window.location.reload();
          } else {
            setError("Payment verification failed");
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-teal-200/80 dark:border-teal-800/50 shadow-xl shadow-teal-900/10">
      {/* Header */}
      <div className="px-8 pt-8 pb-6 bg-gradient-to-br from-teal-50 to-white dark:from-teal-900/30 dark:to-zinc-900 border-b border-teal-100/80 dark:border-teal-800/30">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-teal-100 flex items-center justify-center shadow-sm">
            <Sparkles className="w-6 h-6 text-teal-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Unlock your full report</h3>
            <p className="text-sm text-teal-600 dark:text-teal-400 font-medium">One-time payment • No subscription</p>
          </div>
        </div>
        <p className="text-zinc-600 dark:text-zinc-400 text-[15px] leading-relaxed">
          Get your 30-day action plan, weekly breakdown, and progress checkpoint. Everything you need
          to get unstuck.
        </p>
      </div>

      {/* Includes */}
      <div className="px-8 py-6 border-b border-zinc-100 dark:border-zinc-800">
        <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
          What you get
        </p>
        <ul className="space-y-2.5">
          {INCLUDES.map((item, i) => (
            <li key={i} className="flex items-center gap-3 text-zinc-700 dark:text-zinc-300">
              <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center flex-shrink-0">
                <Check className="w-3 h-3" strokeWidth={2.5} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Price & CTA */}
      <div className="px-8 py-6">
        <div className="flex items-baseline gap-2 mb-6">
          <span className="text-4xl font-bold text-teal-600 dark:text-teal-400">₹299</span>
          <span className="text-zinc-500 dark:text-zinc-400 text-sm">one-time</span>
        </div>
        {error && (
          <p className="text-red-600 text-sm mb-4 font-medium">{error}</p>
        )}
        <button
          onClick={handlePayment}
          disabled={isLoading}
          className="w-full py-4 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-teal-900/15 hover:shadow-xl hover:shadow-teal-900/20 cursor-pointer"
        >
          {isLoading ? "Opening payment..." : "Pay ₹299 & unlock full report"}
        </button>
        <p className="flex items-center justify-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mt-4">
          <Shield className="w-3.5 h-3.5 text-teal-500" />
          Secure payment via Razorpay
        </p>
      </div>
    </div>
  );
}

"use client";
import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type SavedSplit = {
  id: string;
  title: string;
  total: number;
  splitMethod: "equal" | "custom";
  createdAt: number;
  participants: Array<{ name: string; amount: number }>;
};

const SplitsPage = () => {
  const [splits, setSplits] = useState<SavedSplit[]>([]);

  useEffect(() => {
    try {
      const existing = JSON.parse(localStorage.getItem("billSplits") || "[]");
      setSplits(existing);
    } catch {}
  }, []);

  const totalCount = splits.length;

  const removeSplit = (id: string) => {
    setSplits((prev) => {
      const next = prev.filter((s) => s.id !== id);
      localStorage.setItem("billSplits", JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <div className="max-w-3xl mx-auto p-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Bill Splits</h1>
          <Link href="/" className="btn btn-ghost btn-sm">Back</Link>
        </div>

        {totalCount === 0 ? (
          <div className="rounded-xl border border-gray-800 bg-gray-800 p-6 text-center text-gray-400">
            No saved bill splits yet. Create one from the sidebar Bill Split button.
          </div>
        ) : (
          <div className="space-y-4">
            {splits.map((s) => (
              <div key={s.id} className="rounded-xl border border-gray-800 bg-gray-800">
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <div className="text-lg font-semibold">{s.title}</div>
                    <div className="text-sm text-gray-400">
                      {new Date(s.createdAt).toLocaleString()} • {s.splitMethod === "equal" ? "Equal" : "Custom %"}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-400">Total</div>
                    <div className="text-xl font-bold">${s.total.toFixed(2)}</div>
                  </div>
                </div>
                <div className="border-t border-gray-700 divide-y divide-gray-700">
                  {s.participants.map((p, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3">
                      <div className="text-gray-200">{p.name || "Unnamed"}</div>
                      <div className="font-medium">${p.amount.toFixed(2)}</div>
                    </div>
                  ))}
                </div>
                <div className="p-3 flex items-center justify-end gap-2">
                  <button className="btn btn-error btn-outline btn-sm" onClick={() => removeSplit(s.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SplitsPage;



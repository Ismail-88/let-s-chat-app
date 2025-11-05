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

const BillBoradPage = () => {
  const [splits, setSplits] = useState<SavedSplit[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const existing = JSON.parse(localStorage.getItem("billSplits") || "[]");
      setSplits(existing);
    } catch {}
  }, []);

  useEffect(() => {
    if (!selectedId && splits.length > 0) {
      setSelectedId(splits[0].id);
    }
  }, [splits, selectedId]);

  const selected = useMemo(() => splits.find((s) => s.id === selectedId) || null, [splits, selectedId]);

  const removeSplit = (id: string) => {
    setSplits((prev) => {
      const next = prev.filter((s) => s.id !== id);
      localStorage.setItem("billSplits", JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="h-full w-full overflow-hidden flex bg-gray-900 ">
      {/* Bills Sidebar */}
      <aside className="w-full lg:w-[360px] border-r border-gray-800 bg-gray-900 overflow-y-auto">
        <div className="p-4 flex items-center justify-between border-b border-gray-800">
          <h2 className="text-lg font-semibold">Bills</h2>
          <Link href="/chats" className="btn btn-ghost btn-xs">Back</Link>
        </div>
        {splits.length === 0 ? (
          <div className="p-4 text-sm text-gray-400">No saved bill splits yet.</div>
        ) : (
          <div className="p-2">
            {splits.map((s) => (
              <div
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className={`p-3 rounded-lg cursor-pointer mb-2 transition-colors ${
                  selectedId === s.id ? "bg-gray-800 border border-gray-700" : "hover:bg-gray-800/50"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="truncate">
                    <div className="text-sm font-medium truncate">{s.title}</div>
                    <div className="text-xs text-gray-400 truncate">
                      {new Date(s.createdAt).toLocaleString()} • {s.splitMethod === "equal" ? "Equal" : "Custom %"}
                    </div>
                  </div>
                  <div className="text-sm font-semibold ml-2">${s.total.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </aside>

      {/* Bill Details */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-3xl mx-auto p-4">
          <h1 className="text-2xl font-bold mb-4">Bill Borad</h1>
          {!selected ? (
            <div className="rounded-xl border border-gray-800 bg-gray-800 p-6 text-center text-gray-400">
              Select a bill from the left to view details.
            </div>
          ) : (
            <div className="rounded-xl border border-gray-800 bg-gray-800">
              <div className="p-4 flex items-center justify-between">
                <div>
                  <div className="text-lg font-semibold">{selected.title}</div>
                  <div className="text-sm text-gray-400">
                    {new Date(selected.createdAt).toLocaleString()} • {selected.splitMethod === "equal" ? "Equal" : "Custom %"}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Total</div>
                  <div className="text-xl font-bold">${selected.total.toFixed(2)}</div>
                </div>
              </div>
              <div className="border-t border-gray-700 divide-y divide-gray-700">
                {selected.participants.map((p, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3">
                    <div className="text-gray-200">{p.name || "Unnamed"}</div>
                    <div className="font-medium">${p.amount.toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div className="p-3 flex items-center justify-end gap-2">
                <button className="btn btn-error btn-outline btn-sm" onClick={() => removeSplit(selected.id)}>
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default BillBoradPage;



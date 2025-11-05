"use client";
import React, { useEffect, useMemo, useState } from "react";
import { useSearchUsers, useSidebarChats } from "@/hooks/useChat";
import useDebounce from "@/hooks/useDebounce";
import { useRouter } from "next/navigation";
import { useGetCurrentUser } from "@/hooks/useAuth";

type Participant = {
  id: string; // local row id
  userId: string; // selected contact id
  name: string;
  percentage?: number; // used when splitMethod === "custom"
};

interface BillSplitModalProps {
  id: string; // dialog element id
}

const BillSplitModal: React.FC<BillSplitModalProps> = ({ id }) => {
  const [title, setTitle] = useState("");
  const [totalAmount, setTotalAmount] = useState<string>("");
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [splitMethod, setSplitMethod] = useState<"equal" | "custom">("equal");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 400);
  const router = useRouter();
  const { data: currentUser } = useGetCurrentUser();

  const { data: contactsData } = useSidebarChats();
  const contacts = (contactsData?.data?.contacts || []) as Array<{
    _id: string;
    fullname: string;
    username?: string;
    avatar?: string;
  }>;
  const currentUserId = currentUser?.data?._id as string | undefined;
  const currentUserName = currentUser?.data?.fullname as string | undefined;

  // Ensure current user is included as a participant by default
  useEffect(() => {
    if (!currentUserId || !currentUserName) return;
    setParticipants((prev) => {
      const exists = prev.some((p) => p.userId === currentUserId);
      if (exists) return prev;
      return [{ id: crypto.randomUUID(), userId: currentUserId, name: currentUserName }, ...prev];
    });
  }, [currentUserId, currentUserName]);
  // Contact search using server search intersected with contacts
  const { data: searchResults } = useSearchUsers(debouncedSearch);
type UserLite = {
  _id: string;
  fullname: string;
  username?: string;
  avatar?: string;
};

// If `contacts` can be undefined/null, memoize a safe fallback ONCE.
// If it's always an array, keep `contactsSafe = contacts`.
const contactsSafe: UserLite[] = useMemo(
  () => (Array.isArray(contacts) ? contacts : []),
  [contacts]
);

const filteredContacts = useMemo<UserLite[]>(() => {
  const q = debouncedSearch.trim();

  // If no query, show nothing (hide list until user types)
  if (!q) return [];

  // Narrow searchResults?.data safely to UserLite[]
  const raw = searchResults?.data;
  const results: UserLite[] = Array.isArray(raw) ? (raw as UserLite[]) : [];

  if (results.length === 0) return [];

  // Build a Set from stable, memoized contacts
  const contactIds = new Set(contactsSafe.map((c) => c._id));

  // Intersect global search with contacts and exclude current user
  return results.filter((u) => contactIds.has(u._id) && u._id !== currentUserId);
  // Keep everything used inside memo in the deps:
}, [contactsSafe, debouncedSearch, searchResults?.data, currentUserId]);

  const parsedTotal = useMemo(() => {
    const n = Number(totalAmount);
    return Number.isFinite(n) && n >= 0 ? n : 0;
  }, [totalAmount]);

  const totalCustomPercentage = useMemo(
    () => participants.reduce((sum, p) => sum + (p.percentage ? p.percentage : 0), 0),
    [participants]
  );

  const computedShares = useMemo(() => {
    const active = participants.filter((p) => p.name.trim().length > 0);
    if (active.length === 0) return [] as { id: string; name: string; amount: number }[];

    if (splitMethod === "equal") {
      const each = active.length > 0 ? parsedTotal / active.length : 0;
      return active.map((p) => ({ id: p.id, name: p.name, amount: Number.isFinite(each) ? each : 0 }));
    }

    const safeTotalPct = totalCustomPercentage === 0 ? 1 : totalCustomPercentage;
    return active.map((p) => {
      const pct = (p.percentage ?? 0) / safeTotalPct; // normalize if not exactly 100
      const amt = parsedTotal * pct;
      return { id: p.id, name: p.name, amount: Number.isFinite(amt) ? amt : 0 };
    });
  }, [participants, parsedTotal, splitMethod, totalCustomPercentage]);

  const addParticipant = (userId: string, name: string) => {
    setParticipants((prev) => {
      if (prev.some((p) => p.userId === userId)) return prev; // avoid duplicates
      return [...prev, { id: crypto.randomUUID(), userId, name }];
    });
  };

  const removeParticipant = (id: string) => {
    setParticipants((prev) => prev.filter((p) => p.id !== id));
  };

  const updateParticipant = (id: string, patch: Partial<Participant>) => {
    setParticipants((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const resetForm = () => {
    setTitle("");
    setTotalAmount("");
    setParticipants([]);
    setSplitMethod("equal");
    setSearch("");
  };

  const handleClose = () => {
    (document.getElementById(id) as HTMLDialogElement)?.close();
  };

  return (
    <dialog id={id} className="modal">
      <div className="modal-box max-w-2xl bg-gray-900 text-gray-100 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-lg">Bill Split</h3>
          <button className="btn btn-ghost btn-sm" onClick={handleClose}>
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Title</label>
              <input
                type="text"
                className="input input-bordered w-full bg-gray-800 border-gray-700 text-gray-100"
                placeholder="e.g., Dinner at Bella Italia"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Total Amount</label>
              <input
                type="number"
                min={0}
                step="0.01"
                className="input input-bordered w-full bg-gray-800 border-gray-700 text-gray-100"
                placeholder="0.00"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Split Method</label>
            <div className="join">
              <button
                className={`btn join-item ${splitMethod === "equal" ? "btn-primary" : "btn-ghost"}`}
                onClick={() => setSplitMethod("equal")}
              >
                Equal
              </button>
              <button
                className={`btn join-item ${splitMethod === "custom" ? "btn-primary" : "btn-ghost"}`}
                onClick={() => setSplitMethod("custom")}
              >
                Custom %
              </button>
            </div>
            {splitMethod === "custom" && (
              <p className={`mt-2 text-xs ${totalCustomPercentage === 100 ? "text-green-400" : "text-amber-400"}`}>
                Percent total: {totalCustomPercentage}% {totalCustomPercentage !== 100 ? "(will be normalized)" : ""}
              </p>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm text-gray-300">Participants</label>
            </div>
            <div className="mb-3">
              <input
                type="text"
                className="input input-bordered w-full bg-gray-800 border-gray-700 text-gray-100"
                placeholder="Search your contacts..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            {debouncedSearch ? (
              <div className="max-h-40 overflow-y-auto rounded-lg border border-gray-800 divide-y divide-gray-800 mb-3">
                {filteredContacts.length === 0 ? (
                  <div className="p-3 text-sm text-gray-400">No contacts found.</div>
                ) : (
                  filteredContacts.map((c) => {
                    const selected = participants.some((p) => p.userId === c._id);
                    return (
                      <div key={c._id} className="flex items-center justify-between p-2 hover:bg-gray-800/60">
                        <div className="text-gray-200 text-sm">{c.fullname}</div>
                        <button
                          className={`btn btn-xs ${selected ? "btn-disabled" : "btn-outline"}`}
                          onClick={() => addParticipant(c._id, c.fullname)}
                          disabled={selected}
                        >
                          {selected ? "Added" : "Add"}
                        </button>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="text-xs text-gray-400 mb-3">Type to search your contacts…</div>
            )}

            {participants.length > 0 && (
              <div className="space-y-2">
                {participants.map((p) => (
                  <div key={p.id} className="grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-6 text-sm text-gray-200 truncate">{p.name}</div>
                    {splitMethod === "custom" ? (
                      <div className="col-span-4 flex items-center gap-2">
                        <input
                          type="number"
                          min={0}
                          step="0.01"
                          className="input input-bordered w-full bg-gray-800 border-gray-700 text-gray-100"
                          placeholder="%"
                          value={p.percentage ?? ""}
                          onChange={(e) => updateParticipant(p.id, { percentage: Number(e.target.value) })}
                        />
                        <span className="text-sm text-gray-400">%</span>
                      </div>
                    ) : (
                      <div className="col-span-4 text-sm text-gray-400">Equal share</div>
                    )}
                    <button className="btn btn-error btn-outline btn-sm col-span-2" onClick={() => removeParticipant(p.id)}>
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm text-gray-300 mb-2">Result</label>
            <div className="rounded-xl border border-gray-700 bg-gray-800 divide-y divide-gray-700">
              {computedShares.length === 0 ? (
                <div className="p-3 text-sm text-gray-400">Add participants to see split.</div>
              ) : (
                computedShares.map((s) => (
                  <div key={s.id} className="flex items-center justify-between p-3">
                    <span className="text-gray-200">{s.name || "Unnamed"}</span>
                    <span className="font-semibold">${s.amount.toFixed(2)}</span>
                  </div>
                ))
              )}
              {parsedTotal > 0 && (
                <div className="flex items-center justify-between p-3 text-sm">
                  <span className="text-gray-400">Total</span>
                  <span className="text-gray-300">${parsedTotal.toFixed(2)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              className="btn btn-ghost"
              onClick={() => {
                resetForm();
                handleClose();
              }}
            >
              Close
            </button>
            <button
              className="btn btn-primary"
              onClick={() => {
                const payload = {
                  id: crypto.randomUUID(),
                  title: title || "Untitled bill",
                  total: parsedTotal,
                  splitMethod,
                  createdAt: Date.now(),
                  participants: computedShares.map((s) => ({ name: s.name, amount: s.amount })),
                };
                try {
                  const existing = JSON.parse(localStorage.getItem("billSplits") || "[]");
                  localStorage.setItem("billSplits", JSON.stringify([payload, ...existing]));
                } catch {}
                handleClose();
                resetForm();
                router.push("/bill-borad");
              }}
              disabled={participants.filter((p) => p.name.trim().length > 0).length < 2 || parsedTotal <= 0}
            >
              Save
            </button>
          </div>
        </div>
      </div>

      <form method="dialog" className="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
  );
};

export default BillSplitModal;



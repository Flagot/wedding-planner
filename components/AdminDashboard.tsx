"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

type BookingStatus = "PENDING" | "APPROVED" | "REJECTED";

interface Booking {
  id: string;
  referenceNumber: string;
  clientName: string;
  email: string;
  weddingDate: string;
  createdAt: string;
  receiptUrl: string | null;
  status: BookingStatus;
  service: { name: string };
}

interface AdminDashboardProps {
  bookings: Booking[];
  stats: {
    total: number;
    pending: number;
    approved: number;
  };
}

export default function AdminDashboard({
  bookings: initialBookings,
  stats,
}: AdminDashboardProps) {
  const router = useRouter();
  const [filter, setFilter] = useState<"ALL" | BookingStatus>("ALL");
  const [bookings, setBookings] = useState(initialBookings);
  const [updating, setUpdating] = useState<string | null>(null);

  const filtered =
    filter === "ALL"
      ? bookings
      : bookings.filter((b) => b.status === filter);

  async function updateStatus(id: string, status: BookingStatus) {
    setUpdating(id);
    try {
      const res = await fetch(`/api/admin/bookings/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status } : b))
        );
        router.refresh();
      }
    } finally {
      setUpdating(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  function statusBadge(status: BookingStatus) {
    const styles = {
      PENDING: "bg-yellow-100 text-yellow-800",
      APPROVED: "bg-green-100 text-green-800",
      REJECTED: "bg-red-100 text-red-800",
    };
    return (
      <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>
        {status}
      </span>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-playfair text-3xl font-bold text-charcoal">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-charcoal/70">
            Manage bookings and review payment receipts.
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="rounded-full border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
        >
          Logout
        </button>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm text-charcoal/60">Total Bookings</p>
          <p className="mt-2 font-playfair text-3xl font-bold">{stats.total}</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm text-charcoal/60">Pending Approvals</p>
          <p className="mt-2 font-playfair text-3xl font-bold text-yellow-600">
            {stats.pending}
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-md">
          <p className="text-sm text-charcoal/60">Approved Bookings</p>
          <p className="mt-2 font-playfair text-3xl font-bold text-green-600">
            {stats.approved}
          </p>
        </div>
      </div>

      <div className="mt-8 flex gap-2">
        {(["ALL", "PENDING", "APPROVED", "REJECTED"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              filter === f
                ? "bg-charcoal text-white"
                : "bg-white text-charcoal hover:bg-gray-100"
            }`}
          >
            {f === "ALL" ? "All" : f.charAt(0) + f.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-md">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b bg-gray-50">
            <tr>
              <th className="px-4 py-3 font-medium">Ref #</th>
              <th className="px-4 py-3 font-medium">Client</th>
              <th className="px-4 py-3 font-medium">Service</th>
              <th className="px-4 py-3 font-medium">Wedding Date</th>
              <th className="px-4 py-3 font-medium">Submitted</th>
              <th className="px-4 py-3 font-medium">Receipt</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-charcoal/50">
                  No bookings found.
                </td>
              </tr>
            ) : (
              filtered.map((booking) => (
                <tr key={booking.id} className="border-b last:border-0">
                  <td className="px-4 py-3 font-mono text-xs">
                    {booking.referenceNumber}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium">{booking.clientName}</p>
                    <p className="text-xs text-charcoal/50">{booking.email}</p>
                  </td>
                  <td className="px-4 py-3">{booking.service.name}</td>
                  <td className="px-4 py-3">
                    {new Date(booking.weddingDate).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    {new Date(booking.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    {booking.receiptUrl ? (
                      <a
                        href={booking.receiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-accent hover:underline"
                      >
                        View
                      </a>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="px-4 py-3">{statusBadge(booking.status)}</td>
                  <td className="px-4 py-3">
                    {booking.status === "PENDING" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateStatus(booking.id, "APPROVED")}
                          disabled={updating === booking.id}
                          className="rounded-full bg-green-600 px-3 py-1 text-xs text-white hover:bg-green-700 disabled:opacity-50"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateStatus(booking.id, "REJECTED")}
                          disabled={updating === booking.id}
                          className="rounded-full bg-red-600 px-3 py-1 text-xs text-white hover:bg-red-700 disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

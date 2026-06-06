import AdminDashboard from "@/components/AdminDashboard";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard | Yared Weddings",
};

export default async function AdminPage() {
  if (!(await isAdminAuthenticated())) {
    redirect("/admin/login");
  }

  const bookings = await prisma.booking.findMany({
    include: { service: true },
    orderBy: { createdAt: "desc" },
  });

  const stats = {
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "PENDING").length,
    approved: bookings.filter((b) => b.status === "APPROVED").length,
  };

  const serialized = bookings.map((b) => ({
    ...b,
    weddingDate: b.weddingDate.toISOString(),
    createdAt: b.createdAt.toISOString(),
  }));

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AdminDashboard bookings={serialized} stats={stats} />
      </div>
    </div>
  );
}

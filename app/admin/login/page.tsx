import AdminLoginForm from "@/components/AdminLoginForm";

export const metadata = {
  title: "Admin Login | Yared Weddings",
};

export default function AdminLoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <AdminLoginForm />
    </div>
  );
}

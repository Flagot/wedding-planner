"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

interface Service {
  id: string;
  name: string;
  priceRange: string;
  shortDescription: string;
}

interface BookingFormProps {
  service: Service;
}

interface FormData {
  clientName: string;
  email: string;
  phone: string;
  weddingDate: string;
  guestCount: string;
  notes: string;
}

const initialForm: FormData = {
  clientName: "",
  email: "",
  phone: "",
  weddingDate: "",
  guestCount: "",
  notes: "",
};

export default function BookingForm({ service }: BookingFormProps) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [receipt, setReceipt] = useState<File | null>(null);
  const [errors, setErrors] = useState<Partial<FormData & { receipt: string }>>({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  function updateField(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function validateStep1(): boolean {
    const newErrors: Partial<FormData> = {};
    if (!form.clientName.trim()) newErrors.clientName = "Full name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.weddingDate) newErrors.weddingDate = "Wedding date is required";
    if (!form.guestCount || Number(form.guestCount) < 1) {
      newErrors.guestCount = "Guest count must be at least 1";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function validateStep3(): boolean {
    if (!receipt) {
      setErrors({ receipt: "Please upload your payment receipt" });
      return false;
    }
    const allowed = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowed.includes(receipt.type)) {
      setErrors({ receipt: "Only JPG, PNG, or PDF files are allowed" });
      return false;
    }
    setErrors({});
    return true;
  }

  function handleNext() {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2) setStep(3);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateStep3()) return;

    setLoading(true);
    setSubmitError("");

    try {
      const uploadData = new FormData();
      uploadData.append("receipt", receipt!);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: uploadData,
      });

      if (!uploadRes.ok) {
        throw new Error("Failed to upload receipt");
      }

      const { url: receiptUrl } = await uploadRes.json();

      const bookingRes = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: service.id,
          clientName: form.clientName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          weddingDate: form.weddingDate,
          guestCount: Number(form.guestCount),
          notes: form.notes.trim() || null,
          receiptUrl,
        }),
      });

      if (!bookingRes.ok) {
        const data = await bookingRes.json();
        throw new Error(data.error || "Failed to create booking");
      }

      const { referenceNumber } = await bookingRes.json();
      router.push(`/book/success?ref=${referenceNumber}`);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card mx-auto max-w-2xl">
      <div className="mb-8 flex items-center justify-center gap-2">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
                step >= s
                  ? "bg-charcoal text-white"
                  : "bg-primary text-charcoal/50"
              }`}
            >
              {s}
            </div>
            {s < 3 && (
              <div
                className={`h-0.5 w-12 ${step > s ? "bg-charcoal" : "bg-primary"}`}
              />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        {step === 1 && (
          <div className="space-y-5">
            <h2 className="font-playfair text-2xl font-semibold text-charcoal">
              Personal Information
            </h2>

            <div>
              <label className="mb-1 block text-sm font-medium">Full Name *</label>
              <input
                type="text"
                value={form.clientName}
                onChange={(e) => updateField("clientName", e.target.value)}
                className="w-full rounded-xl border border-primary px-4 py-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {errors.clientName && (
                <p className="mt-1 text-sm text-red-600">{errors.clientName}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="w-full rounded-xl border border-primary px-4 py-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Phone *</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="w-full rounded-xl border border-primary px-4 py-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Wedding Date *</label>
              <input
                type="date"
                value={form.weddingDate}
                onChange={(e) => updateField("weddingDate", e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full rounded-xl border border-primary px-4 py-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {errors.weddingDate && (
                <p className="mt-1 text-sm text-red-600">{errors.weddingDate}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Guest Count *</label>
              <input
                type="number"
                min="1"
                value={form.guestCount}
                onChange={(e) => updateField("guestCount", e.target.value)}
                className="w-full rounded-xl border border-primary px-4 py-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
              {errors.guestCount && (
                <p className="mt-1 text-sm text-red-600">{errors.guestCount}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">Notes (optional)</label>
              <textarea
                value={form.notes}
                onChange={(e) => updateField("notes", e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-primary px-4 py-3 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
              />
            </div>

            <button type="button" onClick={handleNext} className="btn-primary w-full">
              Continue to Summary
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <h2 className="font-playfair text-2xl font-semibold text-charcoal">
              Booking Summary
            </h2>

            <div className="rounded-xl bg-primary/30 p-6">
              <h3 className="font-playfair text-xl font-semibold">{service.name}</h3>
              <p className="mt-1 text-accent">{service.priceRange}</p>
              <p className="mt-3 text-sm text-charcoal/70">{service.shortDescription}</p>
            </div>

            <div className="space-y-2 text-sm">
              <p><span className="font-medium">Name:</span> {form.clientName}</p>
              <p><span className="font-medium">Email:</span> {form.email}</p>
              <p><span className="font-medium">Phone:</span> {form.phone}</p>
              <p><span className="font-medium">Wedding Date:</span> {form.weddingDate}</p>
              <p><span className="font-medium">Guests:</span> {form.guestCount}</p>
              {form.notes && (
                <p><span className="font-medium">Notes:</span> {form.notes}</p>
              )}
            </div>

            <div className="flex gap-4">
              <button type="button" onClick={() => setStep(1)} className="btn-secondary flex-1">
                Back
              </button>
              <button type="button" onClick={handleNext} className="btn-primary flex-1">
                Continue to Payment
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <h2 className="font-playfair text-2xl font-semibold text-charcoal">
              Payment & Receipt Upload
            </h2>

            <div className="rounded-xl border border-primary bg-primary/10 p-6">
              <h3 className="font-semibold text-charcoal">Bank Transfer Details</h3>
              <div className="mt-3 space-y-1 text-sm text-charcoal/80">
                <p><span className="font-medium">Bank:</span> Bliss National Bank</p>
                <p><span className="font-medium">Account Name:</span> Yared Weddings</p>
                <p><span className="font-medium">Account Number:</span> 1234-5678-9012</p>
                <p><span className="font-medium">Routing Number:</span> 987654321</p>
                <p><span className="font-medium">Reference:</span> Your full name</p>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium">
                Upload Payment Receipt (JPG, PNG, or PDF) *
              </label>
              <input
                type="file"
                accept=".jpg,.jpeg,.png,.pdf,image/jpeg,image/png,application/pdf"
                onChange={(e) => {
                  setReceipt(e.target.files?.[0] || null);
                  setErrors((prev) => ({ ...prev, receipt: undefined }));
                }}
                className="w-full rounded-xl border border-primary px-4 py-3 file:mr-4 file:rounded-full file:border-0 file:bg-primary file:px-4 file:py-2 file:text-sm file:font-medium"
              />
              {errors.receipt && (
                <p className="mt-1 text-sm text-red-600">{errors.receipt}</p>
              )}
              {receipt && (
                <p className="mt-2 text-sm text-charcoal/60">
                  Selected: {receipt.name}
                </p>
              )}
            </div>

            {submitError && (
              <p className="text-sm text-red-600">{submitError}</p>
            )}

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="btn-secondary flex-1"
                disabled={loading}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-primary flex-1 disabled:opacity-50"
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit Booking"}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}

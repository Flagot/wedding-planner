import { prisma } from "@/lib/prisma";
import { generateReferenceNumber } from "@/lib/reference";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      serviceId,
      clientName,
      email,
      phone,
      weddingDate,
      guestCount,
      notes,
      receiptUrl,
    } = body;

    if (
      !serviceId ||
      !clientName ||
      !email ||
      !phone ||
      !weddingDate ||
      !guestCount ||
      !receiptUrl
    ) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const service = await prisma.service.findUnique({
      where: { id: serviceId },
    });

    if (!service) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }

    let referenceNumber = generateReferenceNumber();
    let exists = await prisma.booking.findUnique({
      where: { referenceNumber },
    });

    while (exists) {
      referenceNumber = generateReferenceNumber();
      exists = await prisma.booking.findUnique({
        where: { referenceNumber },
      });
    }

    const booking = await prisma.booking.create({
      data: {
        referenceNumber,
        clientName,
        email,
        phone,
        weddingDate: new Date(weddingDate),
        guestCount: Number(guestCount),
        notes: notes || null,
        receiptUrl,
        serviceId,
        status: "PENDING",
      },
    });

    console.log(
      `[Email Placeholder] Booking confirmation sent to ${email} — Ref: ${referenceNumber}`
    );

    return NextResponse.json({
      id: booking.id,
      referenceNumber: booking.referenceNumber,
    });
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}

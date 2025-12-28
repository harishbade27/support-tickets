import { NextResponse } from "next/server";
import {
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { ticketSchema } from "@/lib/ticketSchema";

//get ticket by id
export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return NextResponse.json(
      { message: "Missing ticket id" },
      { status: 400 }
    );
  }

  const ref = doc(db, "tickets", id);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    return NextResponse.json(
      { message: "Ticket not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    id: snap.id,
    ...snap.data(),
  });
}

//update ticket
export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const body = await request.json();

  const parsed = ticketSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { errors: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  await updateDoc(doc(db, "tickets", id), {
    ...parsed.data,
    updatedAt: serverTimestamp(),
  });

  return NextResponse.json({ success: true });
}

//delete ticket
export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  await deleteDoc(doc(db, "tickets", id));
  return NextResponse.json({ success: true });
}

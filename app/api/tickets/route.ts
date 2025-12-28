import { NextResponse } from "next/server";
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { ticketSchema } from "@/lib/ticketSchema";

const PAGE_SIZE = 20;

//get tickets with filters
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);

    const statusParam = searchParams.get("status") ?? "all";
    const sortParam = searchParams.get("sort");
    const startDate = searchParams.get("startDate");
    const endDate = searchParams.get("endDate");

    const sort: "asc" | "desc" =
      sortParam === "asc" ? "asc" : "desc";

    // Validate status
    const validStatuses = ["all", "open", "in-progress", "closed"];
    if (!validStatuses.includes(statusParam)) {
      return NextResponse.json(
        { message: "Invalid status parameter" },
        { status: 400 }
      );
    }

    // Date filters
    let startTs: Timestamp | undefined;
    let endTs: Timestamp | undefined;

    if (startDate) {
      const d = new Date(`${startDate}T00:00:00Z`);
      if (isNaN(d.getTime())) {
        return NextResponse.json(
          { message: "Invalid startDate (YYYY-MM-DD)" },
          { status: 400 }
        );
      }
      startTs = Timestamp.fromDate(d);
    }

    if (endDate) {
      const d = new Date(`${endDate}T23:59:59.999Z`);
      if (isNaN(d.getTime())) {
        return NextResponse.json(
          { message: "Invalid endDate (YYYY-MM-DD)" },
          { status: 400 }
        );
      }
      endTs = Timestamp.fromDate(d);
    }

    if (startTs && endTs && startTs > endTs) {
      return NextResponse.json(
        { message: "startDate cannot be after endDate" },
        { status: 400 }
      );
    }

    const constraints: any[] = [];

    if (statusParam !== "all") {
      constraints.push(where("status", "==", statusParam));
    }

    if (startTs) {
      constraints.push(where("createdAt", ">=", startTs));
    }

    if (endTs) {
      constraints.push(where("createdAt", "<=", endTs));
    }

    constraints.push(orderBy("createdAt", sort));

    constraints.push(limit(PAGE_SIZE));

    const q = query(collection(db, "tickets"), ...constraints);
    const snap = await getDocs(q);

    const tickets = snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json({ data: tickets });
  } catch (error: any) {
    console.error("GET tickets error:", error);

    // Firestore index hint
    if (error.code === "failed-precondition") {
      return NextResponse.json(
        {
          message:
            "Firestore index required (status + createdAt). Check Firebase console.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { message: "Failed to fetch tickets" },
      { status: 500 }
    );
  }
}

//create ticket
export async function POST(req: Request) {
  try {
    const body = await req.json();

    const parsed = ticketSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { errors: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const docRef = await addDoc(collection(db, "tickets"), {
      ...parsed.data,
      createdAt: serverTimestamp(),
      updatedAt: "",
    });

    return NextResponse.json({
      id: docRef.id,
      message: "Ticket created successfully",
    });
  } catch (error) {
    console.error("POST ticket error:", error);
    return NextResponse.json(
      { message: "Failed to create ticket" },
      { status: 500 }
    );
  }
}

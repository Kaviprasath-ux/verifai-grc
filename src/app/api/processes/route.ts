import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { z } from "zod";

const processSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().optional(),
  department: z.string().optional(),
  owner: z.string().optional(),
  status: z.string().optional(),
});

// GET /api/processes - List all processes
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || "";

    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { processId: { contains: search, mode: "insensitive" } },
      ];
    }

    const processes = await prisma.process.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(processes);
  } catch (error) {
    console.error("Error fetching processes:", error);
    return NextResponse.json(
      { error: "Failed to fetch processes" },
      { status: 500 }
    );
  }
}

// POST /api/processes - Create a new process
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = processSchema.parse(body);

    // Generate next process ID
    const lastProcess = await prisma.process.findFirst({
      orderBy: { processId: "desc" },
    });
    const lastNumber = lastProcess
      ? parseInt(lastProcess.processId.replace("PRO", ""))
      : 0;
    const newProcessId = `PRO${String(lastNumber + 1).padStart(2, "0")}`;

    const process = await prisma.process.create({
      data: {
        processId: newProcessId,
        ...validatedData,
      },
    });

    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "CREATE",
        entity: "Process",
        entityId: process.id,
        details: JSON.stringify({ processId: process.processId, name: process.name }),
      },
    });

    return NextResponse.json(process, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Error creating process:", error);
    return NextResponse.json(
      { error: "Failed to create process" },
      { status: 500 }
    );
  }
}

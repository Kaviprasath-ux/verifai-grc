import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { z } from "zod";

const updateRiskSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  department: z.string().optional(),
  category: z.string().optional(),
  riskType: z.enum(["ASSET_RISK", "PROCESS_RISK"]).optional(),
  sources: z.string().optional(),
  cause: z.string().optional(),
  status: z.enum(["OPEN", "IN_PROGRESS", "COMPLETED", "AWAITING_APPROVAL", "ASSESSMENT_PENDING"]).optional(),
  rating: z.enum(["LOW", "MEDIUM", "HIGH", "VERY_HIGH", "CATASTROPHIC"]).optional().nullable(),
  ownerId: z.string().optional().nullable(),
});

// GET /api/risks/[id] - Get a single risk
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const risk = await prisma.risk.findUnique({
      where: { id },
      include: {
        owner: {
          select: { id: true, name: true, email: true },
        },
        processes: {
          include: { process: true },
        },
        threats: {
          include: { threat: true },
        },
        vulnerabilities: {
          include: { vulnerability: true },
        },
        assessments: {
          include: { assessor: { select: { id: true, name: true } } },
          orderBy: { createdAt: "desc" },
        },
        responses: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!risk) {
      return NextResponse.json({ error: "Risk not found" }, { status: 404 });
    }

    return NextResponse.json(risk);
  } catch (error) {
    console.error("Error fetching risk:", error);
    return NextResponse.json(
      { error: "Failed to fetch risk" },
      { status: 500 }
    );
  }
}

// PUT /api/risks/[id] - Update a risk
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const validatedData = updateRiskSchema.parse(body);

    const existingRisk = await prisma.risk.findUnique({
      where: { id },
    });

    if (!existingRisk) {
      return NextResponse.json({ error: "Risk not found" }, { status: 404 });
    }

    const risk = await prisma.risk.update({
      where: { id },
      data: validatedData,
      include: {
        owner: true,
        processes: { include: { process: true } },
        threats: { include: { threat: true } },
        vulnerabilities: { include: { vulnerability: true } },
      },
    });

    // Log the action
    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "UPDATE",
        entity: "Risk",
        entityId: risk.id,
        details: JSON.stringify({ riskId: risk.riskId, changes: validatedData }),
      },
    });

    return NextResponse.json(risk);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Error updating risk:", error);
    return NextResponse.json(
      { error: "Failed to update risk" },
      { status: 500 }
    );
  }
}

// DELETE /api/risks/[id] - Delete a risk
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;

    const existingRisk = await prisma.risk.findUnique({
      where: { id },
    });

    if (!existingRisk) {
      return NextResponse.json({ error: "Risk not found" }, { status: 404 });
    }

    await prisma.risk.delete({
      where: { id },
    });

    // Log the action
    await prisma.auditLog.create({
      data: {
        userId: session.user.id,
        action: "DELETE",
        entity: "Risk",
        entityId: id,
        details: JSON.stringify({ riskId: existingRisk.riskId, name: existingRisk.name }),
      },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting risk:", error);
    return NextResponse.json(
      { error: "Failed to delete risk" },
      { status: 500 }
    );
  }
}

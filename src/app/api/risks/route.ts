import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { z } from "zod";

const riskSchema = z.object({
  name: z.string().min(1, "Name is required"),
  description: z.string().min(1, "Description is required"),
  department: z.string().optional(),
  category: z.string().optional(),
  riskType: z.enum(["ASSET_RISK", "PROCESS_RISK"]),
  sources: z.string().optional(),
  cause: z.string().optional(),
  ownerId: z.string().optional(),
  processIds: z.array(z.string()).optional(),
  threatIds: z.array(z.string()).optional(),
  vulnerabilityIds: z.array(z.string()).optional(),
});

// GET /api/risks - List all risks
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("pageSize") || "10");
    const search = searchParams.get("search") || "";
    const status = searchParams.get("status");
    const riskType = searchParams.get("riskType");
    const rating = searchParams.get("rating");

    const where: Record<string, unknown> = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { riskId: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
      ];
    }

    if (status) {
      where.status = status;
    }

    if (riskType) {
      where.riskType = riskType;
    }

    if (rating) {
      where.rating = rating;
    }

    const [risks, total] = await Promise.all([
      prisma.risk.findMany({
        where,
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
        },
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: "desc" },
      }),
      prisma.risk.count({ where }),
    ]);

    return NextResponse.json({
      data: risks,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    });
  } catch (error) {
    console.error("Error fetching risks:", error);
    return NextResponse.json(
      { error: "Failed to fetch risks" },
      { status: 500 }
    );
  }
}

// POST /api/risks - Create a new risk
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = riskSchema.parse(body);

    // Generate next risk ID
    const lastRisk = await prisma.risk.findFirst({
      orderBy: { riskId: "desc" },
    });
    const lastNumber = lastRisk
      ? parseInt(lastRisk.riskId.replace("RID", ""))
      : 0;
    const newRiskId = `RID${String(lastNumber + 1).padStart(4, "0")}`;

    const risk = await prisma.risk.create({
      data: {
        riskId: newRiskId,
        name: validatedData.name,
        description: validatedData.description,
        department: validatedData.department,
        category: validatedData.category,
        riskType: validatedData.riskType,
        sources: validatedData.sources,
        cause: validatedData.cause,
        ownerId: validatedData.ownerId,
        processes: validatedData.processIds
          ? {
              create: validatedData.processIds.map((processId) => ({
                processId,
              })),
            }
          : undefined,
        threats: validatedData.threatIds
          ? {
              create: validatedData.threatIds.map((threatId) => ({
                threatId,
              })),
            }
          : undefined,
        vulnerabilities: validatedData.vulnerabilityIds
          ? {
              create: validatedData.vulnerabilityIds.map((vulnerabilityId) => ({
                vulnerabilityId,
              })),
            }
          : undefined,
      },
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
        action: "CREATE",
        entity: "Risk",
        entityId: risk.id,
        details: JSON.stringify({ riskId: risk.riskId, name: risk.name }),
      },
    });

    return NextResponse.json(risk, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Validation failed", details: error.issues },
        { status: 400 }
      );
    }
    console.error("Error creating risk:", error);
    return NextResponse.json(
      { error: "Failed to create risk" },
      { status: 500 }
    );
  }
}

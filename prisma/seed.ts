import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Role and RiskType are now strings instead of enums

async function main() {
  console.log("Seeding database...");

  // Create demo user
  const hashedPassword = await bcrypt.hash("admin123", 10);

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@verifai.com" },
    update: {},
    create: {
      email: "admin@verifai.com",
      name: "Admin User",
      password: hashedPassword,
      role: "ADMIN",
      department: "IT",
    },
  });

  console.log("Created admin user:", adminUser.email);

  // Create departments
  const departments = [
    "IT Operations",
    "IT Support",
    "Compliance",
    "HR",
    "Operations",
    "Procurement",
    "Internal Audit",
    "Finance",
  ];

  for (const dept of departments) {
    await prisma.department.upsert({
      where: { name: dept },
      update: {},
      create: { name: dept },
    });
  }

  console.log("Created departments");

  // Create risk categories
  const categories = [
    "Information Security",
    "Compliance",
    "Operational",
    "Strategic",
    "Financial",
    "Reputational",
    "Regulatory",
    "IT",
    "Data Risk",
    "Fraud",
    "Human Resource",
    "Security",
    "Vendor",
  ];

  for (const cat of categories) {
    await prisma.riskCategory.upsert({
      where: { name: cat },
      update: {},
      create: { name: cat },
    });
  }

  console.log("Created risk categories");

  // Create processes
  const processes = [
    { name: "Customer KYC Verification", department: "Compliance" },
    { name: "Incident Reporting", department: "IT Operations" },
    { name: "Access Management", department: "IT Support" },
    { name: "Vendor Onboarding", department: "Procurement" },
    { name: "Employee Onboarding", department: "HR" },
    { name: "Data Backup", department: "IT Operations" },
    { name: "Change Management", department: "IT Operations" },
    { name: "Audit Planning", department: "Internal Audit" },
    { name: "Financial Reporting", department: "Finance" },
    { name: "Security Monitoring", department: "IT Operations" },
  ];

  for (let i = 0; i < processes.length; i++) {
    const processId = `PRO${String(i + 1).padStart(2, "0")}`;
    await prisma.process.upsert({
      where: { processId },
      update: {},
      create: {
        processId,
        name: processes[i].name,
        department: processes[i].department,
        status: "Active",
      },
    });
  }

  console.log("Created processes");

  // Create threats
  const threats = [
    "Cyber attacks",
    "Data breach",
    "Phishing",
    "Malware",
    "Ransomware",
    "Insider threat",
    "Social engineering",
    "DDoS attack",
    "System failure",
    "Natural disaster",
    "Power outage",
    "Network intrusion",
    "Unauthorized access",
    "Data loss",
    "Identity theft",
  ];

  for (const threat of threats) {
    await prisma.threat.upsert({
      where: { name: threat },
      update: {},
      create: { name: threat, category: "Cybersecurity" },
    });
  }

  console.log("Created threats");

  // Create vulnerabilities
  const vulnerabilities = [
    "Lack of Incident Response Plan",
    "Weak password policies",
    "Unpatched systems",
    "Lack of encryption",
    "Insufficient access controls",
    "Missing security training",
    "Outdated software",
    "No backup strategy",
    "Poor network segmentation",
    "Lack of monitoring",
    "Missing MFA",
    "Unsecured APIs",
    "Shadow IT",
    "Third-party risk",
    "Configuration errors",
  ];

  for (const vuln of vulnerabilities) {
    await prisma.vulnerability.upsert({
      where: { name: vuln },
      update: {},
      create: { name: vuln, category: "Technical" },
    });
  }

  console.log("Created vulnerabilities");

  // Create sample risks
  const sampleRisks = [
    {
      name: "Cybersecurity Incident Response Failure",
      description: "Inadequate incident response procedures may lead to delayed detection and containment of security incidents.",
      department: "IT Operations",
      category: "Information Security",
      riskType: "PROCESS_RISK",
    },
    {
      name: "Data Privacy Compliance Gap",
      description: "Non-compliance with data privacy regulations such as GDPR may result in significant fines and reputational damage.",
      department: "Compliance",
      category: "Regulatory",
      riskType: "PROCESS_RISK",
    },
    {
      name: "Critical System Unavailability",
      description: "Extended downtime of critical business systems may disrupt operations and impact revenue.",
      department: "IT Operations",
      category: "Operational",
      riskType: "ASSET_RISK",
    },
  ];

  for (let i = 0; i < sampleRisks.length; i++) {
    const riskId = `RID${String(i + 1).padStart(4, "0")}`;
    await prisma.risk.upsert({
      where: { riskId },
      update: {},
      create: {
        riskId,
        ...sampleRisks[i],
        ownerId: adminUser.id,
        status: "OPEN",
      },
    });
  }

  console.log("Created sample risks");

  // Create compliance frameworks
  const frameworks = [
    { name: "ISO 27001", version: "2022", description: "Information Security Management System" },
    { name: "SOC 2", version: "Type II", description: "Service Organization Control 2" },
    { name: "GDPR", version: "2016/679", description: "General Data Protection Regulation" },
    { name: "NIST CSF", version: "2.0", description: "Cybersecurity Framework" },
  ];

  for (const fw of frameworks) {
    await prisma.framework.upsert({
      where: { id: fw.name },
      update: {},
      create: fw,
    });
  }

  console.log("Created frameworks");

  // Create asset classifications
  const classifications = [
    { name: "Public", level: 1 },
    { name: "Internal", level: 2 },
    { name: "Confidential", level: 3 },
    { name: "Restricted", level: 4 },
  ];

  for (const cls of classifications) {
    await prisma.assetClassification.upsert({
      where: { name: cls.name },
      update: {},
      create: cls,
    });
  }

  console.log("Created asset classifications");

  console.log("Database seeding completed!");
}

main()
  .catch((e) => {
    console.error("Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  ClipboardCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  Users,
  TrendingUp,
  Calendar,
  Target,
  Shield,
  ChevronRight,
  Download,
  Plus,
  Eye,
  BarChart3,
  PieChart,
  Loader2,
  Edit,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  auditEngagements as initialAuditEngagements,
  auditFindings,
  auditRisks,
  auditSchedule,
  auditTeamMembers,
  getAuditStats,
  getFindingsBySeverity,
  getFindingsByStatus,
  getUpcomingAudits,
  type AuditEngagement,
  type AuditFinding,
  type AuditType,
  type AuditStatus,
  type AuditRiskLevel,
} from "@/lib/dummy-data";

const statusColors: Record<string, string> = {
  "Planned": "bg-slate-100 text-slate-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Fieldwork": "bg-purple-100 text-purple-700",
  "Draft Report": "bg-amber-100 text-amber-700",
  "Final Report": "bg-cyan-100 text-cyan-700",
  "Completed": "bg-green-100 text-green-700",
  "Cancelled": "bg-red-100 text-red-700",
};

const severityColors: Record<string, string> = {
  "Critical": "bg-red-100 text-red-700",
  "High": "bg-orange-100 text-orange-700",
  "Medium": "bg-amber-100 text-amber-700",
  "Low": "bg-blue-100 text-blue-700",
  "Observation": "bg-slate-100 text-slate-700",
};

const findingStatusColors: Record<string, string> = {
  "Open": "bg-red-100 text-red-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Remediation Pending": "bg-amber-100 text-amber-700",
  "Closed": "bg-green-100 text-green-700",
  "Accepted": "bg-purple-100 text-purple-700",
  "Overdue": "bg-red-100 text-red-700",
};

const riskColors: Record<string, string> = {
  "Critical": "bg-red-500",
  "High": "bg-orange-500",
  "Medium": "bg-amber-500",
  "Low": "bg-green-500",
};

// Form data interface for creating/editing audits
interface AuditFormData {
  name: string;
  type: AuditType;
  status: AuditStatus;
  department: string;
  scope: string;
  objectives: string;
  leadAuditor: string;
  auditTeam: string;
  plannedStartDate: string;
  plannedEndDate: string;
  budget: string;
  riskRating: AuditRiskLevel;
}

export default function AuditDashboardPage() {
  // State management for audit data
  const [auditEngagements, setAuditEngagements] = useState<AuditEngagement[]>(initialAuditEngagements);
  const [selectedYear, setSelectedYear] = useState("2024");
  const [selectedAudit, setSelectedAudit] = useState<AuditEngagement | null>(null);
  const [selectedFinding, setSelectedFinding] = useState<AuditFinding | null>(null);

  // CRUD dialog states
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isStatusUpdateDialogOpen, setIsStatusUpdateDialogOpen] = useState(false);
  const [auditToEdit, setAuditToEdit] = useState<AuditEngagement | null>(null);
  const [auditToDelete, setAuditToDelete] = useState<AuditEngagement | null>(null);
  const [auditToUpdateStatus, setAuditToUpdateStatus] = useState<AuditEngagement | null>(null);
  const [newStatus, setNewStatus] = useState<AuditStatus>("Planned");

  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState<AuditFormData>({
    name: "",
    type: "Internal",
    status: "Planned",
    department: "",
    scope: "",
    objectives: "",
    leadAuditor: "",
    auditTeam: "",
    plannedStartDate: "",
    plannedEndDate: "",
    budget: "",
    riskRating: "Medium",
  });

  // Calculate stats based on current state
  const stats = {
    planned: auditEngagements.filter(a => a.status === "Planned").length,
    inProgress: auditEngagements.filter(a => ["In Progress", "Fieldwork", "Draft Report"].includes(a.status)).length,
    openFindings: auditFindings.filter(f => ["Open", "In Progress", "Remediation Pending"].includes(f.status)).length,
    completed: auditEngagements.filter(a => a.status === "Completed").length,
    criticalFindings: auditFindings.filter(f => f.severity === "Critical" && f.status !== "Closed").length,
    highFindings: auditFindings.filter(f => f.severity === "High" && f.status !== "Closed").length,
  };

  const findingsBySeverity = getFindingsBySeverity();
  const findingsByStatus = getFindingsByStatus();
  const upcomingAudits = getUpcomingAudits(60);

  const activeAudits = auditEngagements.filter(a =>
    ["In Progress", "Fieldwork", "Draft Report"].includes(a.status)
  );

  const openFindings = auditFindings.filter(f =>
    ["Open", "In Progress", "Remediation Pending"].includes(f.status)
  );

  const totalBudget = auditEngagements.reduce((sum, a) => sum + a.budget, 0);
  const totalSpent = auditEngagements.reduce((sum, a) => sum + (a.actualCost || 0), 0);

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      type: "Internal",
      status: "Planned",
      department: "",
      scope: "",
      objectives: "",
      leadAuditor: "",
      auditTeam: "",
      plannedStartDate: "",
      plannedEndDate: "",
      budget: "",
      riskRating: "Medium",
    });
  };

  // Handle create audit
  const handleCreateAudit = async () => {
    if (!formData.name || !formData.department || !formData.scope) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const newAudit: AuditEngagement = {
        id: `audit-${Date.now()}`,
        auditId: `AUD-${new Date().getFullYear()}-${String(auditEngagements.length + 1).padStart(3, '0')}`,
        name: formData.name,
        type: formData.type,
        status: formData.status,
        department: formData.department,
        scope: formData.scope,
        objectives: formData.objectives.split('\n').filter(obj => obj.trim()),
        leadAuditor: formData.leadAuditor,
        auditTeam: formData.auditTeam.split(',').map(m => m.trim()).filter(m => m),
        plannedStartDate: formData.plannedStartDate,
        plannedEndDate: formData.plannedEndDate,
        actualStartDate: null,
        actualEndDate: null,
        budget: parseFloat(formData.budget) || 0,
        actualCost: null,
        riskRating: formData.riskRating,
        findingsCount: { critical: 0, high: 0, medium: 0, low: 0, observations: 0 },
        progress: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setAuditEngagements([newAudit, ...auditEngagements]);
      setIsCreateDialogOpen(false);
      resetForm();
      toast.success("Audit created successfully");
    } catch (error) {
      toast.error("Failed to create audit");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle edit audit
  const handleEditAudit = async () => {
    if (!auditToEdit) return;
    if (!formData.name || !formData.department || !formData.scope) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedAudit: AuditEngagement = {
        ...auditToEdit,
        name: formData.name,
        type: formData.type,
        status: formData.status,
        department: formData.department,
        scope: formData.scope,
        objectives: formData.objectives.split('\n').filter(obj => obj.trim()),
        leadAuditor: formData.leadAuditor,
        auditTeam: formData.auditTeam.split(',').map(m => m.trim()).filter(m => m),
        plannedStartDate: formData.plannedStartDate,
        plannedEndDate: formData.plannedEndDate,
        budget: parseFloat(formData.budget) || 0,
        riskRating: formData.riskRating,
        updatedAt: new Date().toISOString(),
      };

      setAuditEngagements(auditEngagements.map(a =>
        a.id === auditToEdit.id ? updatedAudit : a
      ));
      setIsEditDialogOpen(false);
      setAuditToEdit(null);
      resetForm();
      toast.success("Audit updated successfully");
    } catch (error) {
      toast.error("Failed to update audit");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete audit
  const handleDeleteAudit = async () => {
    if (!auditToDelete) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAuditEngagements(auditEngagements.filter(a => a.id !== auditToDelete.id));
      setIsDeleteDialogOpen(false);
      setAuditToDelete(null);
      toast.success("Audit deleted successfully");
    } catch (error) {
      toast.error("Failed to delete audit");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle status update
  const handleStatusUpdate = async () => {
    if (!auditToUpdateStatus) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedAudit: AuditEngagement = {
        ...auditToUpdateStatus,
        status: newStatus,
        actualStartDate: newStatus === "In Progress" && !auditToUpdateStatus.actualStartDate
          ? new Date().toISOString()
          : auditToUpdateStatus.actualStartDate,
        actualEndDate: newStatus === "Completed"
          ? new Date().toISOString()
          : null,
        updatedAt: new Date().toISOString(),
      };

      setAuditEngagements(auditEngagements.map(a =>
        a.id === auditToUpdateStatus.id ? updatedAudit : a
      ));
      setIsStatusUpdateDialogOpen(false);
      setAuditToUpdateStatus(null);
      toast.success(`Audit status updated to ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update status");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open edit dialog with pre-filled data
  const openEditDialog = (audit: AuditEngagement) => {
    setAuditToEdit(audit);
    setFormData({
      name: audit.name,
      type: audit.type,
      status: audit.status,
      department: audit.department,
      scope: audit.scope,
      objectives: audit.objectives.join('\n'),
      leadAuditor: audit.leadAuditor,
      auditTeam: audit.auditTeam.join(', '),
      plannedStartDate: audit.plannedStartDate,
      plannedEndDate: audit.plannedEndDate,
      budget: audit.budget.toString(),
      riskRating: audit.riskRating,
    });
    setIsEditDialogOpen(true);
  };

  // Open status update dialog
  const openStatusUpdateDialog = (audit: AuditEngagement) => {
    setAuditToUpdateStatus(audit);
    setNewStatus(audit.status);
    setIsStatusUpdateDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Internal Audit Dashboard"
        description="Overview of audit activities, findings, and team performance"
      >
        <div className="flex gap-2">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2023">2023</SelectItem>
              <SelectItem value="2022">2022</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button onClick={() => setIsCreateDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            New Audit
          </Button>
        </div>
      </PageHeader>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Planned Audits</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.planned}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {upcomingAudits.length} starting in next 60 days
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <ClipboardCheck className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Active engagements
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Open Findings</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-amber-600">{stats.openFindings}</div>
            <div className="flex gap-1 mt-1">
              {stats.criticalFindings > 0 && (
                <Badge variant="outline" className="text-red-600 border-red-300 text-xs">
                  {stats.criticalFindings} Critical
                </Badge>
              )}
              {stats.highFindings > 0 && (
                <Badge variant="outline" className="text-orange-600 border-orange-300 text-xs">
                  {stats.highFindings} High
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
            <p className="text-xs text-muted-foreground mt-1">
              This year
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Budget Utilization</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">${(totalSpent / 1000).toFixed(0)}k</span>
              <span className="text-muted-foreground">of ${(totalBudget / 1000).toFixed(0)}k</span>
            </div>
            <Progress value={(totalSpent / totalBudget) * 100} className="h-2 mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((totalSpent / totalBudget) * 100)}% utilized
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Finding Closure Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">
                {Math.round((findingsByStatus.closed / auditFindings.length) * 100)}%
              </span>
              <span className="text-green-600 text-sm">+5% vs last quarter</span>
            </div>
            <Progress
              value={(findingsByStatus.closed / auditFindings.length) * 100}
              className="h-2 mt-2"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {findingsByStatus.closed} of {auditFindings.length} findings closed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Team Capacity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">{auditTeamMembers.length}</span>
              <span className="text-muted-foreground">auditors</span>
            </div>
            <div className="flex gap-2 mt-2">
              <Badge variant="outline" className="text-xs">
                {auditTeamMembers.reduce((sum, m) => sum + m.activeAudits, 0)} Active
              </Badge>
              <Badge variant="outline" className="text-xs text-green-600">
                {auditTeamMembers.filter(m => m.activeAudits === 0).length} Available
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="audits">Active Audits</TabsTrigger>
          <TabsTrigger value="findings">Findings</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Findings by Severity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Findings by Severity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { label: "Critical", count: findingsBySeverity.critical, color: "bg-red-500" },
                    { label: "High", count: findingsBySeverity.high, color: "bg-orange-500" },
                    { label: "Medium", count: findingsBySeverity.medium, color: "bg-amber-500" },
                    { label: "Low", count: findingsBySeverity.low, color: "bg-blue-500" },
                    { label: "Observation", count: findingsBySeverity.observation, color: "bg-slate-400" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      <span className="flex-1 text-sm">{item.label}</span>
                      <span className="font-medium">{item.count}</span>
                      <div className="w-24">
                        <Progress
                          value={(item.count / auditFindings.length) * 100}
                          className="h-2"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Findings by Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Findings by Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { label: "Open", count: findingsByStatus.open, color: "bg-red-500" },
                    { label: "In Progress", count: findingsByStatus.inProgress, color: "bg-blue-500" },
                    { label: "Remediation Pending", count: findingsByStatus.remediationPending, color: "bg-amber-500" },
                    { label: "Closed", count: findingsByStatus.closed, color: "bg-green-500" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${item.color}`} />
                      <span className="flex-1 text-sm">{item.label}</span>
                      <span className="font-medium">{item.count}</span>
                      <div className="w-24">
                        <Progress
                          value={(item.count / auditFindings.length) * 100}
                          className="h-2"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Risk Coverage */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Risk Universe Coverage</CardTitle>
                <CardDescription>Audit coverage of identified risks</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {auditRisks.slice(0, 5).map((risk) => (
                    <div key={risk.id} className="flex items-center gap-3">
                      <div className={`w-2 h-8 rounded ${riskColors[risk.inherentRisk]}`} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{risk.name}</p>
                        <p className="text-xs text-muted-foreground">{risk.category}</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {risk.relatedAudits.length} audits
                      </Badge>
                    </div>
                  ))}
                </div>
                <Button variant="link" className="mt-2 p-0 h-auto">
                  View all risks <ChevronRight className="h-4 w-4" />
                </Button>
              </CardContent>
            </Card>

            {/* Upcoming Audits */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Upcoming Audits</CardTitle>
                <CardDescription>Next 60 days</CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingAudits.length > 0 ? (
                  <div className="space-y-3">
                    {upcomingAudits.slice(0, 5).map((audit) => (
                      <div key={audit.id} className="flex items-center gap-3">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{audit.name}</p>
                          <p className="text-xs text-muted-foreground">{audit.department}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm">{new Date(audit.nextAuditDate).toLocaleDateString()}</p>
                          <Badge className={`text-xs ${riskColors[audit.riskRating]} text-white`}>
                            {audit.riskRating}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No audits scheduled in the next 60 days</p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="audits" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Active Audit Engagements</CardTitle>
              <CardDescription>Currently in progress audits with progress tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Lead Auditor</TableHead>
                    <TableHead>Findings</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activeAudits.map((audit) => (
                    <TableRow key={audit.id}>
                      <TableCell className="font-mono text-sm">{audit.auditId}</TableCell>
                      <TableCell className="font-medium">{audit.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{audit.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[audit.status]}>{audit.status}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Progress value={audit.progress} className="w-16 h-2" />
                          <span className="text-sm">{audit.progress}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{audit.leadAuditor}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {audit.findingsCount.critical > 0 && (
                            <Badge className="bg-red-500 text-white text-xs">{audit.findingsCount.critical}</Badge>
                          )}
                          {audit.findingsCount.high > 0 && (
                            <Badge className="bg-orange-500 text-white text-xs">{audit.findingsCount.high}</Badge>
                          )}
                          {audit.findingsCount.medium > 0 && (
                            <Badge className="bg-amber-500 text-white text-xs">{audit.findingsCount.medium}</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedAudit(audit)}
                            title="View Details"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(audit)}
                            title="Edit Audit"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openStatusUpdateDialog(audit)}
                            title="Update Status"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setAuditToDelete(audit);
                              setIsDeleteDialogOpen(true);
                            }}
                            title="Delete Audit"
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="findings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Open Findings</CardTitle>
              <CardDescription>Findings requiring attention and remediation</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Finding ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Audit</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {openFindings.map((finding) => {
                    const isOverdue = new Date(finding.dueDate) < new Date();
                    return (
                      <TableRow key={finding.id}>
                        <TableCell className="font-mono text-sm">{finding.findingId}</TableCell>
                        <TableCell className="font-medium max-w-[200px] truncate">{finding.title}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{finding.auditName}</TableCell>
                        <TableCell>
                          <Badge className={severityColors[finding.severity]}>{finding.severity}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={findingStatusColors[finding.status]}>{finding.status}</Badge>
                        </TableCell>
                        <TableCell>{finding.responsibleOwner}</TableCell>
                        <TableCell>
                          <span className={isOverdue ? "text-red-600 font-medium" : ""}>
                            {new Date(finding.dueDate).toLocaleDateString()}
                          </span>
                          {isOverdue && (
                            <Badge className="ml-2 bg-red-100 text-red-700 text-xs">Overdue</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedFinding(finding)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Audit Schedule</CardTitle>
              <CardDescription>Planned audits and their schedule status</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Last Audit</TableHead>
                    <TableHead>Next Audit</TableHead>
                    <TableHead>Risk Rating</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditSchedule.map((schedule) => (
                    <TableRow key={schedule.id}>
                      <TableCell className="font-medium">{schedule.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{schedule.type}</Badge>
                      </TableCell>
                      <TableCell>{schedule.department}</TableCell>
                      <TableCell>{schedule.frequency}</TableCell>
                      <TableCell>
                        {schedule.lastAuditDate ? new Date(schedule.lastAuditDate).toLocaleDateString() : "-"}
                      </TableCell>
                      <TableCell>{new Date(schedule.nextAuditDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge className={`${riskColors[schedule.riskRating]} text-white`}>
                          {schedule.riskRating}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={schedule.status === "Approved" ? "default" : "outline"}>
                          {schedule.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Audit Team</CardTitle>
              <CardDescription>Team members and their current assignments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {auditTeamMembers.map((member) => (
                  <Card key={member.id} className="border">
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Users className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium">{member.name}</p>
                          <p className="text-sm text-muted-foreground">{member.role}</p>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {member.certifications.map((cert, i) => (
                              <Badge key={i} variant="outline" className="text-xs">
                                {cert}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex gap-4 mt-3 text-sm">
                            <span>
                              <span className="font-medium">{member.activeAudits}</span>
                              <span className="text-muted-foreground"> active</span>
                            </span>
                            <span>
                              <span className="font-medium">{member.completedAudits}</span>
                              <span className="text-muted-foreground"> completed</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Audit Detail Dialog */}
      <Dialog open={!!selectedAudit} onOpenChange={() => setSelectedAudit(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Audit Details - {selectedAudit?.auditId}</DialogTitle>
          </DialogHeader>
          {selectedAudit && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Audit Name</p>
                  <p className="font-medium">{selectedAudit.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <Badge variant="outline">{selectedAudit.type}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-medium">{selectedAudit.department}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={statusColors[selectedAudit.status]}>{selectedAudit.status}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Lead Auditor</p>
                  <p className="font-medium">{selectedAudit.leadAuditor}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Risk Rating</p>
                  <Badge className={`${riskColors[selectedAudit.riskRating]} text-white`}>
                    {selectedAudit.riskRating}
                  </Badge>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Scope</p>
                <p className="text-sm mt-1">{selectedAudit.scope}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Objectives</p>
                <ul className="list-disc list-inside text-sm space-y-1">
                  {selectedAudit.objectives.map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Progress</p>
                <div className="flex items-center gap-3">
                  <Progress value={selectedAudit.progress} className="flex-1" />
                  <span className="font-medium">{selectedAudit.progress}%</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Budget</p>
                  <p className="font-medium">${selectedAudit.budget.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Actual Cost</p>
                  <p className="font-medium">
                    {selectedAudit.actualCost ? `$${selectedAudit.actualCost.toLocaleString()}` : "-"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Finding Detail Dialog */}
      <Dialog open={!!selectedFinding} onOpenChange={() => setSelectedFinding(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Finding Details - {selectedFinding?.findingId}</DialogTitle>
          </DialogHeader>
          {selectedFinding && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Title</p>
                <p className="font-medium">{selectedFinding.title}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Severity</p>
                  <Badge className={severityColors[selectedFinding.severity]}>{selectedFinding.severity}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={findingStatusColors[selectedFinding.status]}>{selectedFinding.status}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Audit</p>
                  <p className="font-medium">{selectedFinding.auditName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <Badge variant="outline">{selectedFinding.category}</Badge>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Description</p>
                <p className="text-sm mt-1">{selectedFinding.description}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Root Cause</p>
                <p className="text-sm mt-1">{selectedFinding.rootCause}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Impact</p>
                <p className="text-sm mt-1">{selectedFinding.impact}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Recommendation</p>
                <p className="text-sm mt-1">{selectedFinding.recommendation}</p>
              </div>
              {selectedFinding.managementResponse && (
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-sm text-muted-foreground">Management Response</p>
                  <p className="text-sm mt-1">{selectedFinding.managementResponse}</p>
                </div>
              )}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Responsible Owner</p>
                  <p className="font-medium">{selectedFinding.responsibleOwner}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Due Date</p>
                  <p className="font-medium">{new Date(selectedFinding.dueDate).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Audit Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={(open) => {
        setIsCreateDialogOpen(open);
        if (!open) resetForm();
      }}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Audit</DialogTitle>
            <DialogDescription>
              Fill in the details below to create a new audit engagement
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Audit Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Annual Financial Audit"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department *</Label>
                <Input
                  id="department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="e.g., Finance"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="type">Audit Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value as AuditType })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Internal">Internal</SelectItem>
                    <SelectItem value="External">External</SelectItem>
                    <SelectItem value="Regulatory">Regulatory</SelectItem>
                    <SelectItem value="SOX">SOX</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Operational">Operational</SelectItem>
                    <SelectItem value="Financial">Financial</SelectItem>
                    <SelectItem value="Compliance">Compliance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as AuditStatus })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Planned">Planned</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Fieldwork">Fieldwork</SelectItem>
                    <SelectItem value="Draft Report">Draft Report</SelectItem>
                    <SelectItem value="Final Report">Final Report</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="scope">Scope *</Label>
              <Textarea
                id="scope"
                value={formData.scope}
                onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                placeholder="Describe the audit scope..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="objectives">Objectives (one per line)</Label>
              <Textarea
                id="objectives"
                value={formData.objectives}
                onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                placeholder="Enter each objective on a new line..."
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="leadAuditor">Lead Auditor</Label>
                <Input
                  id="leadAuditor"
                  value={formData.leadAuditor}
                  onChange={(e) => setFormData({ ...formData, leadAuditor: e.target.value })}
                  placeholder="e.g., John Smith"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="auditTeam">Audit Team (comma separated)</Label>
                <Input
                  id="auditTeam"
                  value={formData.auditTeam}
                  onChange={(e) => setFormData({ ...formData, auditTeam: e.target.value })}
                  placeholder="e.g., Jane Doe, Mike Johnson"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="plannedStartDate">Planned Start Date</Label>
                <Input
                  id="plannedStartDate"
                  type="date"
                  value={formData.plannedStartDate}
                  onChange={(e) => setFormData({ ...formData, plannedStartDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="plannedEndDate">Planned End Date</Label>
                <Input
                  id="plannedEndDate"
                  type="date"
                  value={formData.plannedEndDate}
                  onChange={(e) => setFormData({ ...formData, plannedEndDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="budget">Budget ($)</Label>
                <Input
                  id="budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  placeholder="e.g., 50000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="riskRating">Risk Rating</Label>
                <Select value={formData.riskRating} onValueChange={(value) => setFormData({ ...formData, riskRating: value as AuditRiskLevel })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsCreateDialogOpen(false);
              resetForm();
            }} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleCreateAudit} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Audit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Audit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
        setIsEditDialogOpen(open);
        if (!open) {
          setAuditToEdit(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Audit - {auditToEdit?.auditId}</DialogTitle>
            <DialogDescription>
              Update the audit engagement details
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Audit Name *</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Annual Financial Audit"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-department">Department *</Label>
                <Input
                  id="edit-department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="e.g., Finance"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-type">Audit Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value as AuditType })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Internal">Internal</SelectItem>
                    <SelectItem value="External">External</SelectItem>
                    <SelectItem value="Regulatory">Regulatory</SelectItem>
                    <SelectItem value="SOX">SOX</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="Operational">Operational</SelectItem>
                    <SelectItem value="Financial">Financial</SelectItem>
                    <SelectItem value="Compliance">Compliance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value as AuditStatus })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Planned">Planned</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Fieldwork">Fieldwork</SelectItem>
                    <SelectItem value="Draft Report">Draft Report</SelectItem>
                    <SelectItem value="Final Report">Final Report</SelectItem>
                    <SelectItem value="Completed">Completed</SelectItem>
                    <SelectItem value="Cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-scope">Scope *</Label>
              <Textarea
                id="edit-scope"
                value={formData.scope}
                onChange={(e) => setFormData({ ...formData, scope: e.target.value })}
                placeholder="Describe the audit scope..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-objectives">Objectives (one per line)</Label>
              <Textarea
                id="edit-objectives"
                value={formData.objectives}
                onChange={(e) => setFormData({ ...formData, objectives: e.target.value })}
                placeholder="Enter each objective on a new line..."
                rows={4}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-leadAuditor">Lead Auditor</Label>
                <Input
                  id="edit-leadAuditor"
                  value={formData.leadAuditor}
                  onChange={(e) => setFormData({ ...formData, leadAuditor: e.target.value })}
                  placeholder="e.g., John Smith"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-auditTeam">Audit Team (comma separated)</Label>
                <Input
                  id="edit-auditTeam"
                  value={formData.auditTeam}
                  onChange={(e) => setFormData({ ...formData, auditTeam: e.target.value })}
                  placeholder="e.g., Jane Doe, Mike Johnson"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-plannedStartDate">Planned Start Date</Label>
                <Input
                  id="edit-plannedStartDate"
                  type="date"
                  value={formData.plannedStartDate}
                  onChange={(e) => setFormData({ ...formData, plannedStartDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-plannedEndDate">Planned End Date</Label>
                <Input
                  id="edit-plannedEndDate"
                  type="date"
                  value={formData.plannedEndDate}
                  onChange={(e) => setFormData({ ...formData, plannedEndDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-budget">Budget ($)</Label>
                <Input
                  id="edit-budget"
                  type="number"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  placeholder="e.g., 50000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-riskRating">Risk Rating</Label>
                <Select value={formData.riskRating} onValueChange={(value) => setFormData({ ...formData, riskRating: value as AuditRiskLevel })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsEditDialogOpen(false);
              setAuditToEdit(null);
              resetForm();
            }} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleEditAudit} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Audit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Audit Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the audit "{auditToDelete?.name}" ({auditToDelete?.auditId}).
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting} onClick={() => setAuditToDelete(null)}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAudit}
              disabled={isSubmitting}
              className="bg-red-600 hover:bg-red-700"
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Status Update Dialog */}
      <Dialog open={isStatusUpdateDialogOpen} onOpenChange={(open) => {
        setIsStatusUpdateDialogOpen(open);
        if (!open) setAuditToUpdateStatus(null);
      }}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Update Audit Status</DialogTitle>
            <DialogDescription>
              Change the status of "{auditToUpdateStatus?.name}"
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Current Status</Label>
              <div>
                <Badge className={statusColors[auditToUpdateStatus?.status || "Planned"]}>
                  {auditToUpdateStatus?.status}
                </Badge>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="newStatus">New Status</Label>
              <Select value={newStatus} onValueChange={(value) => setNewStatus(value as AuditStatus)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Planned">Planned</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Fieldwork">Fieldwork</SelectItem>
                  <SelectItem value="Draft Report">Draft Report</SelectItem>
                  <SelectItem value="Final Report">Final Report</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                  <SelectItem value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {newStatus === "In Progress" && !auditToUpdateStatus?.actualStartDate && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-700">
                  Starting this audit will set the actual start date to today.
                </p>
              </div>
            )}
            {newStatus === "Completed" && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-sm text-green-700">
                  Completing this audit will set the actual end date to today.
                </p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsStatusUpdateDialogOpen(false);
              setAuditToUpdateStatus(null);
            }} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleStatusUpdate} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Status
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

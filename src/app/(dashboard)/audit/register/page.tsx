"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  ClipboardList,
  Search,
  Plus,
  Eye,
  Edit,
  Trash2,
  Calendar,
  Users,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileText,
  Download,
  Filter,
  Loader2,
} from "lucide-react";
import {
  auditEngagements as initialAuditEngagements,
  auditFindings as initialAuditFindings,
  auditTeamMembers,
  type AuditEngagement,
  type AuditFinding,
} from "@/lib/dummy-data";
import { toast } from "sonner";

const statusColors: Record<string, string> = {
  "Planned": "bg-slate-100 text-slate-700",
  "In Progress": "bg-blue-100 text-blue-700",
  "Fieldwork": "bg-purple-100 text-purple-700",
  "Draft Report": "bg-amber-100 text-amber-700",
  "Final Report": "bg-cyan-100 text-cyan-700",
  "Completed": "bg-green-100 text-green-700",
  "Cancelled": "bg-red-100 text-red-700",
};

const typeColors: Record<string, string> = {
  "Internal": "bg-blue-100 text-blue-700",
  "External": "bg-purple-100 text-purple-700",
  "Regulatory": "bg-red-100 text-red-700",
  "SOX": "bg-amber-100 text-amber-700",
  "IT": "bg-cyan-100 text-cyan-700",
  "Operational": "bg-green-100 text-green-700",
  "Financial": "bg-orange-100 text-orange-700",
  "Compliance": "bg-pink-100 text-pink-700",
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
};

type AuditFormData = {
  name: string;
  type: string;
  department: string;
  scope: string;
  leadAuditor: string;
  plannedStartDate: string;
  plannedEndDate: string;
  budget: string;
};

type FindingFormData = {
  title: string;
  description: string;
  severity: string;
  auditId: string;
  responsibleOwner: string;
  dueDate: string;
};

export default function AuditRegisterPage() {
  // State management for audits and findings
  const [audits, setAudits] = useState<AuditEngagement[]>(initialAuditEngagements);
  const [findings, setFindings] = useState<AuditFinding[]>(initialAuditFindings);

  // UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [selectedAudit, setSelectedAudit] = useState<AuditEngagement | null>(null);
  const [activeTab, setActiveTab] = useState("audits");

  // Dialog states
  const [showAddAuditDialog, setShowAddAuditDialog] = useState(false);
  const [showEditAuditDialog, setShowEditAuditDialog] = useState(false);
  const [showAddFindingDialog, setShowAddFindingDialog] = useState(false);
  const [showEditFindingDialog, setShowEditFindingDialog] = useState(false);

  // Delete confirmation states
  const [showDeleteAuditDialog, setShowDeleteAuditDialog] = useState(false);
  const [showDeleteFindingDialog, setShowDeleteFindingDialog] = useState(false);
  const [auditToDelete, setAuditToDelete] = useState<string | null>(null);
  const [findingToDelete, setFindingToDelete] = useState<string | null>(null);

  // Edit states
  const [editingAudit, setEditingAudit] = useState<AuditEngagement | null>(null);
  const [editingFinding, setEditingFinding] = useState<AuditFinding | null>(null);

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form data
  const [auditFormData, setAuditFormData] = useState<AuditFormData>({
    name: "",
    type: "",
    department: "",
    scope: "",
    leadAuditor: "",
    plannedStartDate: "",
    plannedEndDate: "",
    budget: "",
  });

  const [findingFormData, setFindingFormData] = useState<FindingFormData>({
    title: "",
    description: "",
    severity: "",
    auditId: "",
    responsibleOwner: "",
    dueDate: "",
  });

  const types = [...new Set(audits.map(a => a.type))];
  const statuses = [...new Set(audits.map(a => a.status))];

  const filteredAudits = audits.filter(audit => {
    const matchesSearch = audit.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      audit.auditId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || audit.status === statusFilter;
    const matchesType = typeFilter === "all" || audit.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getAuditFindings = (auditId: string) => {
    return findings.filter(f => f.auditId === auditId);
  };

  // CRUD Handlers for Audits
  const handleCreateAudit = async () => {
    if (!auditFormData.name || !auditFormData.type || !auditFormData.department) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const leadAuditorData = auditTeamMembers.find(m => m.id === auditFormData.leadAuditor);

      const newAudit: AuditEngagement = {
        id: `ae-${Date.now()}`,
        auditId: `AUD-2024-${String(audits.length + 1).padStart(3, '0')}`,
        name: auditFormData.name,
        type: auditFormData.type as any,
        status: "Planned",
        department: auditFormData.department,
        scope: auditFormData.scope,
        objectives: [],
        leadAuditor: leadAuditorData?.name || "Unassigned",
        auditTeam: [],
        plannedStartDate: auditFormData.plannedStartDate,
        plannedEndDate: auditFormData.plannedEndDate,
        actualStartDate: null,
        actualEndDate: null,
        progress: 0,
        budget: parseFloat(auditFormData.budget) || 0,
        actualCost: null,
        findingsCount: {
          critical: 0,
          high: 0,
          medium: 0,
          low: 0,
          observations: 0,
        },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setAudits([...audits, newAudit]);
      setShowAddAuditDialog(false);
      resetAuditForm();
      toast.success("Audit engagement created successfully");
    } catch (error) {
      toast.error("Failed to create audit engagement");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateAudit = async () => {
    if (!editingAudit) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const leadAuditorData = auditTeamMembers.find(m => m.id === auditFormData.leadAuditor);

      const updatedAudit: AuditEngagement = {
        ...editingAudit,
        name: auditFormData.name,
        type: auditFormData.type as any,
        department: auditFormData.department,
        scope: auditFormData.scope,
        leadAuditor: leadAuditorData?.name || editingAudit.leadAuditor,
        plannedStartDate: auditFormData.plannedStartDate,
        plannedEndDate: auditFormData.plannedEndDate,
        budget: parseFloat(auditFormData.budget) || editingAudit.budget,
        updatedAt: new Date().toISOString(),
      };

      setAudits(audits.map(a => a.id === editingAudit.id ? updatedAudit : a));
      setShowEditAuditDialog(false);
      setEditingAudit(null);
      resetAuditForm();
      toast.success("Audit engagement updated successfully");
    } catch (error) {
      toast.error("Failed to update audit engagement");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteAudit = async () => {
    if (!auditToDelete) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAudits(audits.filter(a => a.id !== auditToDelete));
      // Also remove associated findings
      setFindings(findings.filter(f => f.auditId !== audits.find(a => a.id === auditToDelete)?.auditId));
      setShowDeleteAuditDialog(false);
      setAuditToDelete(null);
      toast.success("Audit engagement deleted successfully");
    } catch (error) {
      toast.error("Failed to delete audit engagement");
    } finally {
      setIsSubmitting(false);
    }
  };

  // CRUD Handlers for Findings
  const handleCreateFinding = async () => {
    if (!findingFormData.title || !findingFormData.severity || !findingFormData.auditId) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const audit = audits.find(a => a.auditId === findingFormData.auditId);

      const newFinding: AuditFinding = {
        id: `af-${Date.now()}`,
        findingId: `FND-2024-${String(findings.length + 1).padStart(3, '0')}`,
        auditId: findingFormData.auditId,
        auditName: audit?.name || "",
        title: findingFormData.title,
        description: findingFormData.description,
        severity: findingFormData.severity as any,
        status: "Open",
        responsibleOwner: findingFormData.responsibleOwner,
        dueDate: findingFormData.dueDate,
        identifiedDate: new Date().toISOString().split('T')[0],
        closedDate: null,
        recommendation: "",
        managementResponse: null,
        actionPlan: null,
        evidence: [],
        impact: "",
        rootCause: "",
        riskRating: findingFormData.severity as any,
      };

      setFindings([...findings, newFinding]);

      // Update audit findings count
      if (audit) {
        const updatedAudit = { ...audit };
        const severityKey = findingFormData.severity.toLowerCase() as 'critical' | 'high' | 'medium' | 'low';
        if (severityKey === 'critical' || severityKey === 'high' || severityKey === 'medium' || severityKey === 'low') {
          updatedAudit.findingsCount[severityKey]++;
        }
        setAudits(audits.map(a => a.id === audit.id ? updatedAudit : a));
      }

      setShowAddFindingDialog(false);
      resetFindingForm();
      toast.success("Finding created successfully");
    } catch (error) {
      toast.error("Failed to create finding");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateFinding = async () => {
    if (!editingFinding) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedFinding: AuditFinding = {
        ...editingFinding,
        title: findingFormData.title,
        description: findingFormData.description,
        severity: findingFormData.severity as any,
        responsibleOwner: findingFormData.responsibleOwner,
        dueDate: findingFormData.dueDate,
      };

      setFindings(findings.map(f => f.id === editingFinding.id ? updatedFinding : f));
      setShowEditFindingDialog(false);
      setEditingFinding(null);
      resetFindingForm();
      toast.success("Finding updated successfully");
    } catch (error) {
      toast.error("Failed to update finding");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteFinding = async () => {
    if (!findingToDelete) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const finding = findings.find(f => f.id === findingToDelete);

      setFindings(findings.filter(f => f.id !== findingToDelete));

      // Update audit findings count
      if (finding) {
        const audit = audits.find(a => a.auditId === finding.auditId);
        if (audit) {
          const updatedAudit = { ...audit };
          const severityKey = finding.severity.toLowerCase() as 'critical' | 'high' | 'medium' | 'low';
          if (severityKey === 'critical' || severityKey === 'high' || severityKey === 'medium' || severityKey === 'low') {
            updatedAudit.findingsCount[severityKey] = Math.max(0, updatedAudit.findingsCount[severityKey] - 1);
          }
          setAudits(audits.map(a => a.id === audit.id ? updatedAudit : a));
        }
      }

      setShowDeleteFindingDialog(false);
      setFindingToDelete(null);
      toast.success("Finding deleted successfully");
    } catch (error) {
      toast.error("Failed to delete finding");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper functions
  const resetAuditForm = () => {
    setAuditFormData({
      name: "",
      type: "",
      department: "",
      scope: "",
      leadAuditor: "",
      plannedStartDate: "",
      plannedEndDate: "",
      budget: "",
    });
  };

  const resetFindingForm = () => {
    setFindingFormData({
      title: "",
      description: "",
      severity: "",
      auditId: "",
      responsibleOwner: "",
      dueDate: "",
    });
  };

  const openEditAuditDialog = (audit: AuditEngagement) => {
    setEditingAudit(audit);
    const leadAuditor = auditTeamMembers.find(m => m.name === audit.leadAuditor);
    setAuditFormData({
      name: audit.name,
      type: audit.type,
      department: audit.department,
      scope: audit.scope,
      leadAuditor: leadAuditor?.id || "",
      plannedStartDate: audit.plannedStartDate,
      plannedEndDate: audit.plannedEndDate,
      budget: audit.budget.toString(),
    });
    setShowEditAuditDialog(true);
  };

  const openEditFindingDialog = (finding: AuditFinding) => {
    setEditingFinding(finding);
    setFindingFormData({
      title: finding.title,
      description: finding.description,
      severity: finding.severity,
      auditId: finding.auditId,
      responsibleOwner: finding.responsibleOwner,
      dueDate: finding.dueDate,
    });
    setShowEditFindingDialog(true);
  };

  const confirmDeleteAudit = (auditId: string) => {
    setAuditToDelete(auditId);
    setShowDeleteAuditDialog(true);
  };

  const confirmDeleteFinding = (findingId: string) => {
    setFindingToDelete(findingId);
    setShowDeleteFindingDialog(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Register"
        description="Manage audit engagements, findings, and workpapers"
      >
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          {activeTab === "audits" && (
            <Button onClick={() => setShowAddAuditDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              New Audit
            </Button>
          )}
          {activeTab === "findings" && (
            <Button onClick={() => setShowAddFindingDialog(true)}>
              <Plus className="mr-2 h-4 w-4" />
              New Finding
            </Button>
          )}
        </div>
      </PageHeader>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-100 rounded-lg">
                <ClipboardList className="h-5 w-5 text-slate-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{audits.length}</p>
                <p className="text-xs text-muted-foreground">Total Audits</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {audits.filter(a => ["In Progress", "Fieldwork"].includes(a.status)).length}
                </p>
                <p className="text-xs text-muted-foreground">In Progress</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-amber-100 rounded-lg">
                <FileText className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {audits.filter(a => a.status === "Draft Report").length}
                </p>
                <p className="text-xs text-muted-foreground">Draft Reports</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircle2 className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">
                  {audits.filter(a => a.status === "Completed").length}
                </p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{findings.length}</p>
                <p className="text-xs text-muted-foreground">Total Findings</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="audits">Audit Engagements</TabsTrigger>
          <TabsTrigger value="findings">All Findings</TabsTrigger>
        </TabsList>

        <TabsContent value="audits" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-4">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search audits..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    {statuses.map(status => (
                      <SelectItem key={status} value={status}>{status}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {types.map(type => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Audit Table */}
          <Card>
            <CardContent className="pt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Audit ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Department</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Lead Auditor</TableHead>
                    <TableHead>Dates</TableHead>
                    <TableHead>Findings</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredAudits.map((audit) => {
                    const findings = getAuditFindings(audit.auditId);
                    return (
                      <TableRow key={audit.id}>
                        <TableCell className="font-mono text-sm">{audit.auditId}</TableCell>
                        <TableCell className="font-medium max-w-[200px] truncate">{audit.name}</TableCell>
                        <TableCell>
                          <Badge className={typeColors[audit.type]}>{audit.type}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{audit.department}</TableCell>
                        <TableCell>
                          <Badge className={statusColors[audit.status]}>{audit.status}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Progress value={audit.progress} className="w-16 h-2" />
                            <span className="text-sm">{audit.progress}%</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{audit.leadAuditor}</TableCell>
                        <TableCell className="text-sm">
                          <div>
                            <p>{new Date(audit.plannedStartDate).toLocaleDateString()}</p>
                            <p className="text-muted-foreground">to {new Date(audit.plannedEndDate).toLocaleDateString()}</p>
                          </div>
                        </TableCell>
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
                            {audit.findingsCount.low > 0 && (
                              <Badge className="bg-blue-500 text-white text-xs">{audit.findingsCount.low}</Badge>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="sm" onClick={() => setSelectedAudit(audit)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => openEditAuditDialog(audit)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => confirmDeleteAudit(audit.id)}>
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="findings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">All Audit Findings</CardTitle>
              <CardDescription>Complete list of findings across all audits</CardDescription>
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
                  {findings.map((finding) => {
                    const isOverdue = finding.status !== "Closed" && new Date(finding.dueDate) < new Date();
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
                        <TableCell className="text-sm">{finding.responsibleOwner}</TableCell>
                        <TableCell>
                          <span className={isOverdue ? "text-red-600 font-medium" : ""}>
                            {new Date(finding.dueDate).toLocaleDateString()}
                          </span>
                          {isOverdue && <Badge className="ml-2 bg-red-100 text-red-700 text-xs">Overdue</Badge>}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="sm" onClick={() => openEditFindingDialog(finding)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => confirmDeleteFinding(finding.id)}>
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Audit Detail Dialog */}
      <Dialog open={!!selectedAudit} onOpenChange={() => setSelectedAudit(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Audit Details - {selectedAudit?.auditId}</DialogTitle>
          </DialogHeader>
          {selectedAudit && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Audit Name</p>
                  <p className="font-medium">{selectedAudit.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Type</p>
                  <Badge className={typeColors[selectedAudit.type]}>{selectedAudit.type}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-medium">{selectedAudit.department}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={statusColors[selectedAudit.status]}>{selectedAudit.status}</Badge>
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Lead Auditor</p>
                  <p className="font-medium">{selectedAudit.leadAuditor}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Audit Team</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedAudit.auditTeam.map((member, i) => (
                      <Badge key={i} variant="outline">{member}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Planned Start</p>
                  <p className="font-medium">{new Date(selectedAudit.plannedStartDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Planned End</p>
                  <p className="font-medium">{new Date(selectedAudit.plannedEndDate).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Actual Start</p>
                  <p className="font-medium">
                    {selectedAudit.actualStartDate ? new Date(selectedAudit.actualStartDate).toLocaleDateString() : "-"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Actual End</p>
                  <p className="font-medium">
                    {selectedAudit.actualEndDate ? new Date(selectedAudit.actualEndDate).toLocaleDateString() : "-"}
                  </p>
                </div>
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

              <div>
                <p className="text-sm text-muted-foreground mb-2">Findings Summary</p>
                <div className="flex gap-2">
                  <Badge className="bg-red-500 text-white">{selectedAudit.findingsCount.critical} Critical</Badge>
                  <Badge className="bg-orange-500 text-white">{selectedAudit.findingsCount.high} High</Badge>
                  <Badge className="bg-amber-500 text-white">{selectedAudit.findingsCount.medium} Medium</Badge>
                  <Badge className="bg-blue-500 text-white">{selectedAudit.findingsCount.low} Low</Badge>
                  <Badge className="bg-slate-500 text-white">{selectedAudit.findingsCount.observations} Observations</Badge>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Audit Dialog */}
      <Dialog open={showAddAuditDialog} onOpenChange={setShowAddAuditDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create New Audit</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Audit Name *</Label>
              <Input
                placeholder="Enter audit name"
                value={auditFormData.name}
                onChange={(e) => setAuditFormData({ ...auditFormData, name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Audit Type *</Label>
                <Select value={auditFormData.type} onValueChange={(value) => setAuditFormData({ ...auditFormData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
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
                <Label>Department *</Label>
                <Select value={auditFormData.department} onValueChange={(value) => setAuditFormData({ ...auditFormData, department: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Information Technology">Information Technology</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Legal">Legal</SelectItem>
                    <SelectItem value="Human Resources">Human Resources</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Scope</Label>
              <Textarea
                placeholder="Describe the audit scope..."
                rows={3}
                value={auditFormData.scope}
                onChange={(e) => setAuditFormData({ ...auditFormData, scope: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Lead Auditor</Label>
              <Select value={auditFormData.leadAuditor} onValueChange={(value) => setAuditFormData({ ...auditFormData, leadAuditor: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select lead auditor" />
                </SelectTrigger>
                <SelectContent>
                  {auditTeamMembers.map(member => (
                    <SelectItem key={member.id} value={member.id}>{member.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Planned Start Date</Label>
                <Input
                  type="date"
                  value={auditFormData.plannedStartDate}
                  onChange={(e) => setAuditFormData({ ...auditFormData, plannedStartDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Planned End Date</Label>
                <Input
                  type="date"
                  value={auditFormData.plannedEndDate}
                  onChange={(e) => setAuditFormData({ ...auditFormData, plannedEndDate: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Budget ($)</Label>
              <Input
                type="number"
                placeholder="Enter budget amount"
                value={auditFormData.budget}
                onChange={(e) => setAuditFormData({ ...auditFormData, budget: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddAuditDialog(false);
              resetAuditForm();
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
      <Dialog open={showEditAuditDialog} onOpenChange={setShowEditAuditDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Audit Engagement</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Audit Name *</Label>
              <Input
                placeholder="Enter audit name"
                value={auditFormData.name}
                onChange={(e) => setAuditFormData({ ...auditFormData, name: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Audit Type *</Label>
                <Select value={auditFormData.type} onValueChange={(value) => setAuditFormData({ ...auditFormData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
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
                <Label>Department *</Label>
                <Select value={auditFormData.department} onValueChange={(value) => setAuditFormData({ ...auditFormData, department: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Information Technology">Information Technology</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Legal">Legal</SelectItem>
                    <SelectItem value="Human Resources">Human Resources</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Scope</Label>
              <Textarea
                placeholder="Describe the audit scope..."
                rows={3}
                value={auditFormData.scope}
                onChange={(e) => setAuditFormData({ ...auditFormData, scope: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Lead Auditor</Label>
              <Select value={auditFormData.leadAuditor} onValueChange={(value) => setAuditFormData({ ...auditFormData, leadAuditor: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select lead auditor" />
                </SelectTrigger>
                <SelectContent>
                  {auditTeamMembers.map(member => (
                    <SelectItem key={member.id} value={member.id}>{member.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Planned Start Date</Label>
                <Input
                  type="date"
                  value={auditFormData.plannedStartDate}
                  onChange={(e) => setAuditFormData({ ...auditFormData, plannedStartDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Planned End Date</Label>
                <Input
                  type="date"
                  value={auditFormData.plannedEndDate}
                  onChange={(e) => setAuditFormData({ ...auditFormData, plannedEndDate: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Budget ($)</Label>
              <Input
                type="number"
                placeholder="Enter budget amount"
                value={auditFormData.budget}
                onChange={(e) => setAuditFormData({ ...auditFormData, budget: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowEditAuditDialog(false);
              setEditingAudit(null);
              resetAuditForm();
            }} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleUpdateAudit} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Audit
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Finding Dialog */}
      <Dialog open={showAddFindingDialog} onOpenChange={setShowAddFindingDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create New Finding</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Audit *</Label>
              <Select value={findingFormData.auditId} onValueChange={(value) => setFindingFormData({ ...findingFormData, auditId: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select audit" />
                </SelectTrigger>
                <SelectContent>
                  {audits.map(audit => (
                    <SelectItem key={audit.id} value={audit.auditId}>{audit.name} ({audit.auditId})</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input
                placeholder="Enter finding title"
                value={findingFormData.title}
                onChange={(e) => setFindingFormData({ ...findingFormData, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the finding..."
                rows={3}
                value={findingFormData.description}
                onChange={(e) => setFindingFormData({ ...findingFormData, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Severity *</Label>
                <Select value={findingFormData.severity} onValueChange={(value) => setFindingFormData({ ...findingFormData, severity: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Observation">Observation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={findingFormData.dueDate}
                  onChange={(e) => setFindingFormData({ ...findingFormData, dueDate: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Responsible Owner</Label>
              <Input
                placeholder="Enter owner name"
                value={findingFormData.responsibleOwner}
                onChange={(e) => setFindingFormData({ ...findingFormData, responsibleOwner: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowAddFindingDialog(false);
              resetFindingForm();
            }} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleCreateFinding} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Finding
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Finding Dialog */}
      <Dialog open={showEditFindingDialog} onOpenChange={setShowEditFindingDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Finding</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Title *</Label>
              <Input
                placeholder="Enter finding title"
                value={findingFormData.title}
                onChange={(e) => setFindingFormData({ ...findingFormData, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the finding..."
                rows={3}
                value={findingFormData.description}
                onChange={(e) => setFindingFormData({ ...findingFormData, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Severity *</Label>
                <Select value={findingFormData.severity} onValueChange={(value) => setFindingFormData({ ...findingFormData, severity: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Observation">Observation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Due Date</Label>
                <Input
                  type="date"
                  value={findingFormData.dueDate}
                  onChange={(e) => setFindingFormData({ ...findingFormData, dueDate: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Responsible Owner</Label>
              <Input
                placeholder="Enter owner name"
                value={findingFormData.responsibleOwner}
                onChange={(e) => setFindingFormData({ ...findingFormData, responsibleOwner: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setShowEditFindingDialog(false);
              setEditingFinding(null);
              resetFindingForm();
            }} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleUpdateFinding} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Finding
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Audit Confirmation Dialog */}
      <AlertDialog open={showDeleteAuditDialog} onOpenChange={setShowDeleteAuditDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Audit Engagement?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the audit engagement
              and all associated findings.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAudit}
              className="bg-red-600 hover:bg-red-700"
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Finding Confirmation Dialog */}
      <AlertDialog open={showDeleteFindingDialog} onOpenChange={setShowDeleteFindingDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Finding?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the finding.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteFinding}
              className="bg-red-600 hover:bg-red-700"
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

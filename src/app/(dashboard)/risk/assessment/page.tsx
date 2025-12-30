"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  PlayCircle,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  AlertTriangle,
  Calendar,
  User,
  FileText,
  Shield,
  Target,
  TrendingDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  ClipboardCheck,
  RefreshCw,
  ThumbsUp,
  ThumbsDown,
  Info,
  Loader2,
  Trash2,
} from "lucide-react";
import {
  riskAssessments,
  likelihoodCriteria,
  impactCriteria,
  getAssessmentStats,
  getRiskLevelFromScore,
  type RiskAssessment,
  type AssessmentStatus,
  type RiskSeverity,
} from "@/lib/dummy-data";

// Format date
function formatDate(dateString: string | null) {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Check if date is overdue
function isOverdue(dateString: string, status: AssessmentStatus): boolean {
  if (status !== "Pending" && status !== "In Progress") return false;
  return new Date(dateString) < new Date();
}

// Check if due soon (within 7 days)
function isDueSoon(dateString: string, status: AssessmentStatus): boolean {
  if (status !== "Pending" && status !== "In Progress") return false;
  const dueDate = new Date(dateString);
  const now = new Date();
  const sevenDaysFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  return dueDate >= now && dueDate <= sevenDaysFromNow;
}

// Status badge component
function StatusBadge({ status }: { status: AssessmentStatus }) {
  const config: Record<AssessmentStatus, { className: string; icon: React.ElementType }> = {
    Pending: { className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400", icon: Clock },
    "In Progress": { className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: RefreshCw },
    Completed: { className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400", icon: ClipboardCheck },
    Approved: { className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: ThumbsUp },
    Rejected: { className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: ThumbsDown },
  };
  const { className, icon: Icon } = config[status];
  return (
    <Badge variant="secondary" className={className}>
      <Icon className="h-3 w-3 mr-1" />
      {status}
    </Badge>
  );
}

// Assessment type badge
function TypeBadge({ type }: { type: RiskAssessment["assessmentType"] }) {
  const config: Record<RiskAssessment["assessmentType"], { className: string }> = {
    Initial: { className: "bg-blue-100 text-blue-800" },
    Periodic: { className: "bg-green-100 text-green-800" },
    "Ad-hoc": { className: "bg-purple-100 text-purple-800" },
    "Post-Incident": { className: "bg-orange-100 text-orange-800" },
  };
  const { className } = config[type];
  return <Badge variant="secondary" className={className}>{type}</Badge>;
}

// Risk level badge
function RiskLevelBadge({ score }: { score: number }) {
  const level = getRiskLevelFromScore(score);
  const config: Record<RiskSeverity, { className: string }> = {
    Critical: { className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
    High: { className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400" },
    Medium: { className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400" },
    Low: { className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
  };
  return (
    <Badge variant="secondary" className={config[level].className}>
      {level} ({score})
    </Badge>
  );
}

// Control effectiveness badge
function EffectivenessBadge({ effectiveness }: { effectiveness: RiskAssessment["controlEffectiveness"] }) {
  if (!effectiveness) return <span className="text-muted-foreground">—</span>;
  const config: Record<NonNullable<RiskAssessment["controlEffectiveness"]>, { className: string; icon: React.ElementType }> = {
    Effective: { className: "bg-green-100 text-green-800", icon: CheckCircle2 },
    "Partially Effective": { className: "bg-yellow-100 text-yellow-800", icon: AlertCircle },
    Ineffective: { className: "bg-red-100 text-red-800", icon: XCircle },
  };
  const { className, icon: Icon } = config[effectiveness];
  return (
    <Badge variant="secondary" className={className}>
      <Icon className="h-3 w-3 mr-1" />
      {effectiveness}
    </Badge>
  );
}

// Risk score cell with visual indicator
function RiskScoreCell({ score, maxScore = 25 }: { score: number | null; maxScore?: number }) {
  if (score === null) return <span className="text-muted-foreground">—</span>;

  const percentage = (score / maxScore) * 100;
  let colorClass = "bg-green-500";
  if (percentage >= 80) colorClass = "bg-red-500";
  else if (percentage >= 48) colorClass = "bg-orange-500";
  else if (percentage >= 24) colorClass = "bg-yellow-500";

  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${colorClass}`} style={{ width: `${percentage}%` }} />
      </div>
      <span className="text-sm font-medium">{score}</span>
    </div>
  );
}

// Heat map cell for criteria
function getHeatMapColor(level: number): string {
  const colors = [
    "bg-green-400 text-green-900",
    "bg-yellow-300 text-yellow-900",
    "bg-yellow-500 text-yellow-900",
    "bg-orange-500 text-white",
    "bg-red-500 text-white",
  ];
  return colors[level - 1] || colors[0];
}

// Form data type
interface AssessmentFormData {
  riskId: string;
  riskName: string;
  riskCategory: string;
  assessmentType: RiskAssessment["assessmentType"];
  assessor: string;
  assessorEmail: string;
  dueDate: string;
  inherentLikelihood: 1 | 2 | 3 | 4 | 5;
  inherentImpact: 1 | 2 | 3 | 4 | 5;
}

export default function RiskAssessmentPage() {
  // Data state
  const [assessments, setAssessments] = useState<RiskAssessment[]>(riskAssessments);
  const stats = useMemo(() => getAssessmentStats(), []);

  // UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedAssessment, setSelectedAssessment] = useState<RiskAssessment | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState("assessments");
  const itemsPerPage = 10;

  // Dialog states
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [assessmentToDelete, setAssessmentToDelete] = useState<RiskAssessment | null>(null);
  const [editingAssessment, setEditingAssessment] = useState<RiskAssessment | null>(null);

  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState<AssessmentFormData>({
    riskId: "",
    riskName: "",
    riskCategory: "Operational",
    assessmentType: "Initial",
    assessor: "",
    assessorEmail: "",
    dueDate: "",
    inherentLikelihood: 3,
    inherentImpact: 3,
  });

  // Reset form
  const resetForm = () => {
    setFormData({
      riskId: "",
      riskName: "",
      riskCategory: "Operational",
      assessmentType: "Initial",
      assessor: "",
      assessorEmail: "",
      dueDate: "",
      inherentLikelihood: 3,
      inherentImpact: 3,
    });
  };

  // Create Assessment Handler
  const handleCreateAssessment = async () => {
    if (!formData.riskId || !formData.riskName || !formData.assessor || !formData.assessorEmail || !formData.dueDate) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const newAssessment: RiskAssessment = {
        id: `assessment-${Date.now()}`,
        assessmentId: `ASS-${String(assessments.length + 1).padStart(4, "0")}`,
        riskId: formData.riskId,
        riskName: formData.riskName,
        riskCategory: formData.riskCategory,
        assessmentType: formData.assessmentType,
        status: "Pending",
        assessor: formData.assessor,
        assessorEmail: formData.assessorEmail,
        reviewer: null,
        reviewerEmail: null,
        inherentLikelihood: formData.inherentLikelihood,
        inherentImpact: formData.inherentImpact,
        inherentRiskScore: formData.inherentLikelihood * formData.inherentImpact,
        residualLikelihood: null,
        residualImpact: null,
        residualRiskScore: null,
        controlEffectiveness: null,
        controlsReviewed: [],
        findings: null,
        recommendations: null,
        dueDate: formData.dueDate,
        startedAt: null,
        completedAt: null,
        approvedAt: null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setAssessments([newAssessment, ...assessments]);
      setIsCreateDialogOpen(false);
      resetForm();
      toast.success("Assessment created successfully");
    } catch (error) {
      toast.error("Failed to create assessment");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Edit Assessment Handler
  const handleEditAssessment = async () => {
    if (!editingAssessment || !formData.riskId || !formData.riskName || !formData.assessor || !formData.assessorEmail || !formData.dueDate) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAssessments(assessments.map(a =>
        a.id === editingAssessment.id
          ? {
              ...a,
              riskId: formData.riskId,
              riskName: formData.riskName,
              riskCategory: formData.riskCategory,
              assessmentType: formData.assessmentType,
              assessor: formData.assessor,
              assessorEmail: formData.assessorEmail,
              dueDate: formData.dueDate,
              inherentLikelihood: formData.inherentLikelihood,
              inherentImpact: formData.inherentImpact,
              inherentRiskScore: formData.inherentLikelihood * formData.inherentImpact,
              updatedAt: new Date().toISOString(),
            }
          : a
      ));

      setIsEditDialogOpen(false);
      setEditingAssessment(null);
      resetForm();
      toast.success("Assessment updated successfully");
    } catch (error) {
      toast.error("Failed to update assessment");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Assessment Handler
  const handleDeleteAssessment = async () => {
    if (!assessmentToDelete) return;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAssessments(assessments.filter(a => a.id !== assessmentToDelete.id));
      setIsDeleteDialogOpen(false);
      setAssessmentToDelete(null);
      toast.success("Assessment deleted successfully");
    } catch (error) {
      toast.error("Failed to delete assessment");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Start Assessment Handler
  const handleStartAssessment = async (assessment: RiskAssessment) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAssessments(assessments.map(a =>
        a.id === assessment.id
          ? {
              ...a,
              status: "In Progress" as AssessmentStatus,
              startedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : a
      ));

      toast.success("Assessment started successfully");
    } catch (error) {
      toast.error("Failed to start assessment");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Complete Assessment Handler
  const handleCompleteAssessment = async (assessment: RiskAssessment) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAssessments(assessments.map(a =>
        a.id === assessment.id
          ? {
              ...a,
              status: "Completed" as AssessmentStatus,
              completedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : a
      ));

      toast.success("Assessment completed and submitted for review");
    } catch (error) {
      toast.error("Failed to complete assessment");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Approve Assessment Handler
  const handleApproveAssessment = async (assessment: RiskAssessment) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAssessments(assessments.map(a =>
        a.id === assessment.id
          ? {
              ...a,
              status: "Approved" as AssessmentStatus,
              approvedAt: new Date().toISOString(),
              updatedAt: new Date().toISOString(),
            }
          : a
      ));

      toast.success("Assessment approved successfully");
    } catch (error) {
      toast.error("Failed to approve assessment");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reject Assessment Handler
  const handleRejectAssessment = async (assessment: RiskAssessment) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAssessments(assessments.map(a =>
        a.id === assessment.id
          ? {
              ...a,
              status: "Rejected" as AssessmentStatus,
              updatedAt: new Date().toISOString(),
            }
          : a
      ));

      toast.success("Assessment rejected");
    } catch (error) {
      toast.error("Failed to reject assessment");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Edit Dialog
  const openEditDialog = (assessment: RiskAssessment) => {
    setEditingAssessment(assessment);
    setFormData({
      riskId: assessment.riskId,
      riskName: assessment.riskName,
      riskCategory: assessment.riskCategory,
      assessmentType: assessment.assessmentType,
      assessor: assessment.assessor,
      assessorEmail: assessment.assessorEmail,
      dueDate: assessment.dueDate,
      inherentLikelihood: assessment.inherentLikelihood,
      inherentImpact: assessment.inherentImpact,
    });
    setIsEditDialogOpen(true);
  };

  // Open Delete Dialog
  const openDeleteDialog = (assessment: RiskAssessment) => {
    setAssessmentToDelete(assessment);
    setIsDeleteDialogOpen(true);
  };

  // Filter assessments
  const filteredAssessments = useMemo(() => {
    let result = [...assessments];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.assessmentId.toLowerCase().includes(query) ||
          a.riskName.toLowerCase().includes(query) ||
          a.riskId.toLowerCase().includes(query) ||
          a.assessor.toLowerCase().includes(query)
      );
    }

    if (statusFilter !== "all") {
      result = result.filter((a) => a.status === statusFilter);
    }

    if (typeFilter !== "all") {
      result = result.filter((a) => a.assessmentType === typeFilter);
    }

    // Sort by due date, then by status
    result.sort((a, b) => {
      // Pending and In Progress first
      const statusOrder = { Pending: 0, "In Progress": 1, Completed: 2, Rejected: 3, Approved: 4 };
      const statusDiff = statusOrder[a.status] - statusOrder[b.status];
      if (statusDiff !== 0) return statusDiff;
      return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    });

    return result;
  }, [searchQuery, statusFilter, typeFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredAssessments.length / itemsPerPage);
  const paginatedAssessments = filteredAssessments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setTypeFilter("all");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery || statusFilter !== "all" || typeFilter !== "all";

  return (
    <div className="space-y-6">
      <PageHeader title="Risk Assessment" description="Assess and evaluate organizational risks">
        <Button onClick={() => setIsCreateDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Assessment
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Assessments</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card className="border-yellow-200 dark:border-yellow-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            {stats.overdue > 0 && (
              <p className="text-xs text-red-500 mt-1">
                <AlertTriangle className="h-3 w-3 inline mr-1" />
                {stats.overdue} overdue
              </p>
            )}
          </CardContent>
        </Card>
        <Card className="border-blue-200 dark:border-blue-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.inProgress}</div>
            {stats.dueSoon > 0 && (
              <p className="text-xs text-orange-500 mt-1">
                <Clock className="h-3 w-3 inline mr-1" />
                {stats.dueSoon} due soon
              </p>
            )}
          </CardContent>
        </Card>
        <Card className="border-purple-200 dark:border-purple-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Awaiting Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{stats.completed}</div>
          </CardContent>
        </Card>
        <Card className="border-green-200 dark:border-green-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="assessments">Assessments</TabsTrigger>
          <TabsTrigger value="criteria">Assessment Criteria</TabsTrigger>
          <TabsTrigger value="matrix">Risk Matrix</TabsTrigger>
        </TabsList>

        <TabsContent value="assessments" className="space-y-4">
          {/* Search and Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by ID, risk name, or assessor..."
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setCurrentPage(1);
                      }}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={showFilters ? "secondary" : "outline"}
                      onClick={() => setShowFilters(!showFilters)}
                    >
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                      {hasActiveFilters && (
                        <Badge variant="secondary" className="ml-2 bg-primary text-primary-foreground">
                          {[statusFilter !== "all", typeFilter !== "all"].filter(Boolean).length}
                        </Badge>
                      )}
                    </Button>
                    {hasActiveFilters && (
                      <Button variant="ghost" onClick={clearFilters}>
                        <X className="h-4 w-4 mr-2" />
                        Clear
                      </Button>
                    )}
                  </div>
                </div>

                {showFilters && (
                  <div className="grid gap-4 sm:grid-cols-2 pt-4 border-t">
                    <div className="space-y-2">
                      <Label>Status</Label>
                      <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setCurrentPage(1); }}>
                        <SelectTrigger>
                          <SelectValue placeholder="All statuses" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Statuses</SelectItem>
                          <SelectItem value="Pending">Pending</SelectItem>
                          <SelectItem value="In Progress">In Progress</SelectItem>
                          <SelectItem value="Completed">Completed</SelectItem>
                          <SelectItem value="Approved">Approved</SelectItem>
                          <SelectItem value="Rejected">Rejected</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Type</Label>
                      <Select value={typeFilter} onValueChange={(v) => { setTypeFilter(v); setCurrentPage(1); }}>
                        <SelectTrigger>
                          <SelectValue placeholder="All types" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="Initial">Initial</SelectItem>
                          <SelectItem value="Periodic">Periodic</SelectItem>
                          <SelectItem value="Ad-hoc">Ad-hoc</SelectItem>
                          <SelectItem value="Post-Incident">Post-Incident</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Results Count */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {paginatedAssessments.length} of {filteredAssessments.length} assessments
            </p>
          </div>

          {/* Assessments Table */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[130px]">Assessment ID</TableHead>
                      <TableHead className="min-w-[200px]">Risk</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Inherent Risk</TableHead>
                      <TableHead>Residual Risk</TableHead>
                      <TableHead>Assessor</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedAssessments.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="h-32 text-center text-muted-foreground">
                          {hasActiveFilters ? "No assessments match your filters" : "No assessments found"}
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedAssessments.map((assessment) => (
                        <TableRow
                          key={assessment.id}
                          className="cursor-pointer hover:bg-muted/50"
                          onClick={() => setSelectedAssessment(assessment)}
                        >
                          <TableCell className="font-mono text-sm">{assessment.assessmentId}</TableCell>
                          <TableCell>
                            <div className="font-medium">{assessment.riskName}</div>
                            <div className="text-xs text-muted-foreground">
                              {assessment.riskId} • {assessment.riskCategory}
                            </div>
                          </TableCell>
                          <TableCell>
                            <TypeBadge type={assessment.assessmentType} />
                          </TableCell>
                          <TableCell>
                            <StatusBadge status={assessment.status} />
                          </TableCell>
                          <TableCell>
                            <RiskScoreCell score={assessment.inherentRiskScore} />
                          </TableCell>
                          <TableCell>
                            <RiskScoreCell score={assessment.residualRiskScore} />
                          </TableCell>
                          <TableCell className="text-sm">{assessment.assessor}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <span className={`text-sm ${isOverdue(assessment.dueDate, assessment.status) ? "text-red-600 font-medium" : isDueSoon(assessment.dueDate, assessment.status) ? "text-orange-600" : ""}`}>
                                {formatDate(assessment.dueDate)}
                              </span>
                              {isOverdue(assessment.dueDate, assessment.status) && (
                                <AlertTriangle className="h-4 w-4 text-red-500" />
                              )}
                            </div>
                          </TableCell>
                          <TableCell>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedAssessment(assessment); }}>
                                  <Eye className="h-4 w-4 mr-2" />
                                  View Details
                                </DropdownMenuItem>
                                {(assessment.status === "Pending" || assessment.status === "In Progress") && (
                                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); openEditDialog(assessment); }}>
                                    <Edit className="h-4 w-4 mr-2" />
                                    Edit Assessment
                                  </DropdownMenuItem>
                                )}
                                {assessment.status === "Pending" && (
                                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleStartAssessment(assessment); }}>
                                    <PlayCircle className="h-4 w-4 mr-2" />
                                    Start Assessment
                                  </DropdownMenuItem>
                                )}
                                {assessment.status === "In Progress" && (
                                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleCompleteAssessment(assessment); }}>
                                    <CheckCircle2 className="h-4 w-4 mr-2" />
                                    Submit for Review
                                  </DropdownMenuItem>
                                )}
                                {assessment.status === "Completed" && (
                                  <>
                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleApproveAssessment(assessment); }}>
                                      <ThumbsUp className="h-4 w-4 mr-2" />
                                      Approve
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleRejectAssessment(assessment); }}>
                                      <ThumbsDown className="h-4 w-4 mr-2" />
                                      Reject
                                    </DropdownMenuItem>
                                  </>
                                )}
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  onClick={(e) => { e.stopPropagation(); openDeleteDialog(assessment); }}
                                  className="text-red-600"
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-4 py-4 border-t">
                  <p className="text-sm text-muted-foreground">
                    Page {currentPage} of {totalPages}
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4 mr-1" />
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="criteria" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Likelihood Criteria */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Likelihood Criteria
                </CardTitle>
                <CardDescription>Probability of risk occurrence</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {likelihoodCriteria.map((criteria) => (
                    <div key={criteria.level} className="border rounded-lg p-3">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${getHeatMapColor(criteria.level)}`}>
                          {criteria.level}
                        </div>
                        <div>
                          <p className="font-medium">{criteria.name}</p>
                          <p className="text-xs text-muted-foreground">{criteria.description}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">Frequency:</span>
                          <p className="font-medium">{criteria.frequency}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Probability:</span>
                          <p className="font-medium">{criteria.probability}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Impact Criteria */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Impact Criteria
                </CardTitle>
                <CardDescription>Severity of risk consequences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {impactCriteria.map((criteria) => (
                    <div key={criteria.level} className="border rounded-lg p-3">
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${getHeatMapColor(criteria.level)}`}>
                          {criteria.level}
                        </div>
                        <div>
                          <p className="font-medium">{criteria.name}</p>
                          <p className="text-xs text-muted-foreground">{criteria.description}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">Financial:</span>
                          <p className="font-medium">{criteria.financial}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Operational:</span>
                          <p className="font-medium">{criteria.operational}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Reputational:</span>
                          <p className="font-medium">{criteria.reputational}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Regulatory:</span>
                          <p className="font-medium">{criteria.regulatory}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="matrix" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Risk Assessment Matrix</CardTitle>
              <CardDescription>5x5 risk matrix showing likelihood vs impact</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="min-w-[600px]">
                  {/* Header */}
                  <div className="flex">
                    <div className="w-32"></div>
                    <div className="flex-1 grid grid-cols-5 gap-1 text-center text-sm font-medium mb-2">
                      {impactCriteria.map((c) => (
                        <div key={c.level} className="px-1">
                          <p>{c.name}</p>
                          <p className="text-xs text-muted-foreground">({c.level})</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* Matrix Grid */}
                  <div className="space-y-1">
                    {[5, 4, 3, 2, 1].map((likelihood) => {
                      const likelihoodInfo = likelihoodCriteria.find((c) => c.level === likelihood);
                      return (
                        <div key={likelihood} className="flex items-center">
                          <div className="w-32 text-sm font-medium pr-2 text-right">
                            <p>{likelihoodInfo?.name}</p>
                            <p className="text-xs text-muted-foreground">({likelihood})</p>
                          </div>
                          <div className="flex-1 grid grid-cols-5 gap-1">
                            {[1, 2, 3, 4, 5].map((impact) => {
                              const score = likelihood * impact;
                              const level = getRiskLevelFromScore(score);
                              const colorClass = {
                                Critical: "bg-red-500 text-white",
                                High: "bg-orange-500 text-white",
                                Medium: "bg-yellow-400 text-black",
                                Low: "bg-green-400 text-black",
                              }[level];
                              return (
                                <div
                                  key={`${likelihood}-${impact}`}
                                  className={`h-16 flex flex-col items-center justify-center rounded ${colorClass} transition-all hover:scale-105 cursor-pointer`}
                                  title={`Likelihood: ${likelihood}, Impact: ${impact}, Score: ${score}, Level: ${level}`}
                                >
                                  <span className="text-lg font-bold">{score}</span>
                                  <span className="text-xs opacity-80">{level}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {/* Legend */}
                  <div className="flex items-center justify-center gap-4 mt-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-green-400"></div>
                      <span>Low (1-5)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-yellow-400"></div>
                      <span>Medium (6-11)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-orange-500"></div>
                      <span>High (12-19)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-red-500"></div>
                      <span>Critical (20-25)</span>
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <p className="text-sm text-muted-foreground">
                      <strong>Impact</strong> (Horizontal) × <strong>Likelihood</strong> (Vertical) = <strong>Risk Score</strong>
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Assessment Detail Dialog */}
      <Dialog open={!!selectedAssessment} onOpenChange={(open) => !open && setSelectedAssessment(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedAssessment && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <DialogTitle className="text-xl">{selectedAssessment.riskName}</DialogTitle>
                    <DialogDescription className="flex items-center gap-2 mt-1">
                      <span className="font-mono">{selectedAssessment.assessmentId}</span>
                      <span>|</span>
                      <span>{selectedAssessment.riskId}</span>
                    </DialogDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <TypeBadge type={selectedAssessment.assessmentType} />
                    <StatusBadge status={selectedAssessment.status} />
                  </div>
                </div>
              </DialogHeader>

              <Tabs defaultValue="overview" className="mt-4">
                <TabsList>
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="scoring">Risk Scoring</TabsTrigger>
                  <TabsTrigger value="controls">Controls</TabsTrigger>
                  <TabsTrigger value="findings">Findings</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Assessor</p>
                          <p className="text-sm font-medium">{selectedAssessment.assessor}</p>
                          <p className="text-xs text-muted-foreground">{selectedAssessment.assessorEmail}</p>
                        </div>
                      </div>
                      {selectedAssessment.reviewer && (
                        <div className="flex items-center gap-3">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Reviewer</p>
                            <p className="text-sm font-medium">{selectedAssessment.reviewer}</p>
                            <p className="text-xs text-muted-foreground">{selectedAssessment.reviewerEmail}</p>
                          </div>
                        </div>
                      )}
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Risk Category</p>
                          <p className="text-sm font-medium">{selectedAssessment.riskCategory}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Due Date</p>
                          <p className={`text-sm font-medium ${isOverdue(selectedAssessment.dueDate, selectedAssessment.status) ? "text-red-600" : ""}`}>
                            {formatDate(selectedAssessment.dueDate)}
                            {isOverdue(selectedAssessment.dueDate, selectedAssessment.status) && " (Overdue)"}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Started</p>
                          <p className="text-sm font-medium">{formatDate(selectedAssessment.startedAt)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Completed</p>
                          <p className="text-sm font-medium">{formatDate(selectedAssessment.completedAt)}</p>
                        </div>
                      </div>
                      {selectedAssessment.approvedAt && (
                        <div className="flex items-center gap-3">
                          <CheckCircle2 className="h-4 w-4 text-green-500" />
                          <div>
                            <p className="text-xs text-muted-foreground">Approved</p>
                            <p className="text-sm font-medium">{formatDate(selectedAssessment.approvedAt)}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="scoring" className="space-y-6 mt-4">
                  <div className="grid gap-6 md:grid-cols-2">
                    {/* Inherent Risk */}
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Inherent Risk</CardTitle>
                        <CardDescription>Before control effectiveness</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Likelihood</span>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{selectedAssessment.inherentLikelihood} / 5</Badge>
                              <span className="text-xs text-muted-foreground">
                                {likelihoodCriteria.find((c) => c.level === selectedAssessment.inherentLikelihood)?.name}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Impact</span>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline">{selectedAssessment.inherentImpact} / 5</Badge>
                              <span className="text-xs text-muted-foreground">
                                {impactCriteria.find((c) => c.level === selectedAssessment.inherentImpact)?.name}
                              </span>
                            </div>
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Risk Score</span>
                            <RiskLevelBadge score={selectedAssessment.inherentRiskScore} />
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Residual Risk */}
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Residual Risk</CardTitle>
                        <CardDescription>After control effectiveness</CardDescription>
                      </CardHeader>
                      <CardContent>
                        {selectedAssessment.residualRiskScore !== null ? (
                          <div className="space-y-4">
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Likelihood</span>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">{selectedAssessment.residualLikelihood} / 5</Badge>
                                <span className="text-xs text-muted-foreground">
                                  {likelihoodCriteria.find((c) => c.level === selectedAssessment.residualLikelihood)?.name}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm text-muted-foreground">Impact</span>
                              <div className="flex items-center gap-2">
                                <Badge variant="outline">{selectedAssessment.residualImpact} / 5</Badge>
                                <span className="text-xs text-muted-foreground">
                                  {impactCriteria.find((c) => c.level === selectedAssessment.residualImpact)?.name}
                                </span>
                              </div>
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium">Risk Score</span>
                              <RiskLevelBadge score={selectedAssessment.residualRiskScore} />
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-6 text-muted-foreground">
                            <Info className="h-8 w-8 mb-2" />
                            <p className="text-sm">Not yet assessed</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>

                  {/* Risk Reduction */}
                  {selectedAssessment.residualRiskScore !== null && (
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Risk Reduction</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-4">
                          <div className="text-center">
                            <p className="text-2xl font-bold">{selectedAssessment.inherentRiskScore}</p>
                            <p className="text-xs text-muted-foreground">Inherent</p>
                          </div>
                          <ArrowRight className="h-6 w-6 text-muted-foreground" />
                          <div className="text-center">
                            <p className="text-2xl font-bold text-green-600">{selectedAssessment.residualRiskScore}</p>
                            <p className="text-xs text-muted-foreground">Residual</p>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-sm">Reduction</span>
                              <span className="text-sm font-medium text-green-600">
                                {Math.round(((selectedAssessment.inherentRiskScore - selectedAssessment.residualRiskScore) / selectedAssessment.inherentRiskScore) * 100)}%
                              </span>
                            </div>
                            <Progress
                              value={((selectedAssessment.inherentRiskScore - selectedAssessment.residualRiskScore) / selectedAssessment.inherentRiskScore) * 100}
                              className="h-2"
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </TabsContent>

                <TabsContent value="controls" className="space-y-6 mt-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Control Effectiveness</p>
                      <EffectivenessBadge effectiveness={selectedAssessment.controlEffectiveness} />
                    </div>
                  </div>

                  {selectedAssessment.controlsReviewed.length > 0 ? (
                    <div>
                      <h4 className="text-sm font-medium mb-3">Controls Reviewed ({selectedAssessment.controlsReviewed.length})</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedAssessment.controlsReviewed.map((control, index) => (
                          <Badge key={index} variant="outline">
                            <Shield className="h-3 w-3 mr-1" />
                            {control}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
                      <Shield className="h-8 w-8 mb-2" />
                      <p className="text-sm">No controls reviewed yet</p>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="findings" className="space-y-6 mt-4">
                  <div>
                    <h4 className="text-sm font-medium mb-2">Findings</h4>
                    {selectedAssessment.findings ? (
                      <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                        {selectedAssessment.findings}
                      </p>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">No findings recorded</p>
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-medium mb-2">Recommendations</h4>
                    {selectedAssessment.recommendations ? (
                      <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                        {selectedAssessment.recommendations}
                      </p>
                    ) : (
                      <p className="text-sm text-muted-foreground italic">No recommendations recorded</p>
                    )}
                  </div>
                </TabsContent>
              </Tabs>

              <Separator className="my-4" />

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedAssessment(null)}>
                  Close
                </Button>
                {selectedAssessment.status === "Pending" && (
                  <>
                    <Button variant="outline" onClick={() => { openEditDialog(selectedAssessment); setSelectedAssessment(null); }}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button onClick={() => { handleStartAssessment(selectedAssessment); setSelectedAssessment(null); }}>
                      <PlayCircle className="h-4 w-4 mr-2" />
                      Start Assessment
                    </Button>
                  </>
                )}
                {selectedAssessment.status === "In Progress" && (
                  <>
                    <Button variant="outline" onClick={() => { openEditDialog(selectedAssessment); setSelectedAssessment(null); }}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button onClick={() => { handleCompleteAssessment(selectedAssessment); setSelectedAssessment(null); }}>
                      <CheckCircle2 className="h-4 w-4 mr-2" />
                      Submit for Review
                    </Button>
                  </>
                )}
                {selectedAssessment.status === "Completed" && (
                  <>
                    <Button variant="outline" className="text-red-600" onClick={() => { handleRejectAssessment(selectedAssessment); setSelectedAssessment(null); }}>
                      <ThumbsDown className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                    <Button className="bg-green-600 hover:bg-green-700" onClick={() => { handleApproveAssessment(selectedAssessment); setSelectedAssessment(null); }}>
                      <ThumbsUp className="h-4 w-4 mr-2" />
                      Approve
                    </Button>
                  </>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Assessment Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Assessment</DialogTitle>
            <DialogDescription>
              Add a new risk assessment to evaluate organizational risks
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="riskId">
                  Risk ID <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="riskId"
                  placeholder="e.g., RSK-001"
                  value={formData.riskId}
                  onChange={(e) => setFormData({ ...formData, riskId: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="riskCategory">
                  Risk Category <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.riskCategory} onValueChange={(value) => setFormData({ ...formData, riskCategory: value })}>
                  <SelectTrigger id="riskCategory">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Operational">Operational</SelectItem>
                    <SelectItem value="Financial">Financial</SelectItem>
                    <SelectItem value="Compliance">Compliance</SelectItem>
                    <SelectItem value="Strategic">Strategic</SelectItem>
                    <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                    <SelectItem value="Reputational">Reputational</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="riskName">
                Risk Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="riskName"
                placeholder="e.g., Data breach risk"
                value={formData.riskName}
                onChange={(e) => setFormData({ ...formData, riskName: e.target.value })}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="assessmentType">
                  Assessment Type <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.assessmentType} onValueChange={(value: RiskAssessment["assessmentType"]) => setFormData({ ...formData, assessmentType: value })}>
                  <SelectTrigger id="assessmentType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Initial">Initial</SelectItem>
                    <SelectItem value="Periodic">Periodic</SelectItem>
                    <SelectItem value="Ad-hoc">Ad-hoc</SelectItem>
                    <SelectItem value="Post-Incident">Post-Incident</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dueDate">
                  Due Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="assessor">
                  Assessor Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="assessor"
                  placeholder="e.g., John Smith"
                  value={formData.assessor}
                  onChange={(e) => setFormData({ ...formData, assessor: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="assessorEmail">
                  Assessor Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="assessorEmail"
                  type="email"
                  placeholder="e.g., john.smith@example.com"
                  value={formData.assessorEmail}
                  onChange={(e) => setFormData({ ...formData, assessorEmail: e.target.value })}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-medium">Inherent Risk Assessment</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="inherentLikelihood">
                    Likelihood (1-5) <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={String(formData.inherentLikelihood)}
                    onValueChange={(value) => setFormData({ ...formData, inherentLikelihood: Number(value) as 1 | 2 | 3 | 4 | 5 })}
                  >
                    <SelectTrigger id="inherentLikelihood">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {likelihoodCriteria.map((c) => (
                        <SelectItem key={c.level} value={String(c.level)}>
                          {c.level} - {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inherentImpact">
                    Impact (1-5) <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={String(formData.inherentImpact)}
                    onValueChange={(value) => setFormData({ ...formData, inherentImpact: Number(value) as 1 | 2 | 3 | 4 | 5 })}
                  >
                    <SelectTrigger id="inherentImpact">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {impactCriteria.map((c) => (
                        <SelectItem key={c.level} value={String(c.level)}>
                          {c.level} - {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Inherent Risk Score:</span>
                  <RiskLevelBadge score={formData.inherentLikelihood * formData.inherentImpact} />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsCreateDialogOpen(false); resetForm(); }} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleCreateAssessment} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Assessment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Assessment Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Assessment</DialogTitle>
            <DialogDescription>
              Update assessment details
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-riskId">
                  Risk ID <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="edit-riskId"
                  placeholder="e.g., RSK-001"
                  value={formData.riskId}
                  onChange={(e) => setFormData({ ...formData, riskId: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-riskCategory">
                  Risk Category <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.riskCategory} onValueChange={(value) => setFormData({ ...formData, riskCategory: value })}>
                  <SelectTrigger id="edit-riskCategory">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Operational">Operational</SelectItem>
                    <SelectItem value="Financial">Financial</SelectItem>
                    <SelectItem value="Compliance">Compliance</SelectItem>
                    <SelectItem value="Strategic">Strategic</SelectItem>
                    <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                    <SelectItem value="Reputational">Reputational</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-riskName">
                Risk Name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="edit-riskName"
                placeholder="e.g., Data breach risk"
                value={formData.riskName}
                onChange={(e) => setFormData({ ...formData, riskName: e.target.value })}
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-assessmentType">
                  Assessment Type <span className="text-red-500">*</span>
                </Label>
                <Select value={formData.assessmentType} onValueChange={(value: RiskAssessment["assessmentType"]) => setFormData({ ...formData, assessmentType: value })}>
                  <SelectTrigger id="edit-assessmentType">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Initial">Initial</SelectItem>
                    <SelectItem value="Periodic">Periodic</SelectItem>
                    <SelectItem value="Ad-hoc">Ad-hoc</SelectItem>
                    <SelectItem value="Post-Incident">Post-Incident</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-dueDate">
                  Due Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="edit-dueDate"
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-assessor">
                  Assessor Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="edit-assessor"
                  placeholder="e.g., John Smith"
                  value={formData.assessor}
                  onChange={(e) => setFormData({ ...formData, assessor: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-assessorEmail">
                  Assessor Email <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="edit-assessorEmail"
                  type="email"
                  placeholder="e.g., john.smith@example.com"
                  value={formData.assessorEmail}
                  onChange={(e) => setFormData({ ...formData, assessorEmail: e.target.value })}
                />
              </div>
            </div>

            <Separator />

            <div className="space-y-4">
              <h4 className="font-medium">Inherent Risk Assessment</h4>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="edit-inherentLikelihood">
                    Likelihood (1-5) <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={String(formData.inherentLikelihood)}
                    onValueChange={(value) => setFormData({ ...formData, inherentLikelihood: Number(value) as 1 | 2 | 3 | 4 | 5 })}
                  >
                    <SelectTrigger id="edit-inherentLikelihood">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {likelihoodCriteria.map((c) => (
                        <SelectItem key={c.level} value={String(c.level)}>
                          {c.level} - {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-inherentImpact">
                    Impact (1-5) <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={String(formData.inherentImpact)}
                    onValueChange={(value) => setFormData({ ...formData, inherentImpact: Number(value) as 1 | 2 | 3 | 4 | 5 })}
                  >
                    <SelectTrigger id="edit-inherentImpact">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {impactCriteria.map((c) => (
                        <SelectItem key={c.level} value={String(c.level)}>
                          {c.level} - {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="bg-muted p-3 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Inherent Risk Score:</span>
                  <RiskLevelBadge score={formData.inherentLikelihood * formData.inherentImpact} />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setIsEditDialogOpen(false); setEditingAssessment(null); resetForm(); }} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleEditAssessment} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Assessment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the assessment{" "}
              <strong className="text-foreground">{assessmentToDelete?.assessmentId}</strong> for risk{" "}
              <strong className="text-foreground">{assessmentToDelete?.riskName}</strong>.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAssessment}
              disabled={isSubmitting}
              className="bg-red-600 hover:bg-red-700"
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

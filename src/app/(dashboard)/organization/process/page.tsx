"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  GitBranch,
  Layers,
  AlertTriangle,
  Clock,
  Zap,
  Settings,
  CheckCircle2,
  XCircle,
  Circle,
  FileText,
  BarChart3,
  History,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Shield,
  Target,
  Users,
  Server,
  Download,
  RefreshCw,
  Archive,
  Activity,
  Loader2,
} from "lucide-react";
import {
  businessProcesses as initialProcesses,
  processCategories as initialCategories,
  processSteps,
  processRisks,
  processControls,
  processDocuments,
  processMetrics,
  processChangeLogs as initialChangeLogs,
  getOrganizationProcessStats,
  type BusinessProcess,
  type ProcessCategory,
  type ProcessDocument,
  type ProcessMetric,
  type ProcessChangeLog,
} from "@/lib/dummy-data";

// Status Badge Component
function StatusBadge({ status }: { status: BusinessProcess["status"] }) {
  const config = {
    active: { label: "Active", variant: "default" as const, icon: CheckCircle2, className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" },
    draft: { label: "Draft", variant: "secondary" as const, icon: Circle, className: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300" },
    under_review: { label: "Under Review", variant: "outline" as const, icon: RefreshCw, className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" },
    deprecated: { label: "Deprecated", variant: "destructive" as const, icon: XCircle, className: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300" },
    archived: { label: "Archived", variant: "secondary" as const, icon: Archive, className: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300" },
  };
  const { label, icon: Icon, className } = config[status];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

// Criticality Badge Component
function CriticalityBadge({ criticality }: { criticality: BusinessProcess["criticality"] }) {
  const config = {
    low: { label: "Low", className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" },
    medium: { label: "Medium", className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300" },
    high: { label: "High", className: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300" },
    critical: { label: "Critical", className: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300" },
  };
  const { label, className } = config[criticality];
  return <Badge variant="outline" className={className}>{label}</Badge>;
}

// Type Badge Component
function TypeBadge({ type }: { type: BusinessProcess["type"] }) {
  const config = {
    core: { label: "Core", icon: Target, className: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300" },
    support: { label: "Support", icon: Settings, className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" },
    management: { label: "Management", icon: Users, className: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300" },
  };
  const { label, icon: Icon, className } = config[type];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

// Automation Badge Component
function AutomationBadge({ level }: { level: BusinessProcess["automationLevel"] }) {
  const config = {
    manual: { label: "Manual", icon: Users, className: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300" },
    semi_automated: { label: "Semi-Auto", icon: Settings, className: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300" },
    fully_automated: { label: "Automated", icon: Zap, className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300" },
  };
  const { label, icon: Icon, className } = config[level];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

// Document Type Badge
function DocTypeBadge({ type }: { type: ProcessDocument["type"] }) {
  const config = {
    procedure: { label: "Procedure", className: "bg-blue-100 text-blue-800" },
    policy: { label: "Policy", className: "bg-purple-100 text-purple-800" },
    work_instruction: { label: "Work Instruction", className: "bg-teal-100 text-teal-800" },
    form: { label: "Form", className: "bg-green-100 text-green-800" },
    template: { label: "Template", className: "bg-yellow-100 text-yellow-800" },
    flowchart: { label: "Flowchart", className: "bg-orange-100 text-orange-800" },
    sop: { label: "SOP", className: "bg-red-100 text-red-800" },
  };
  const { label, className } = config[type];
  return <Badge variant="outline" className={className}>{label}</Badge>;
}

// Metric Status Badge
function MetricStatusBadge({ status }: { status: ProcessMetric["status"] }) {
  const config = {
    on_track: { label: "On Track", icon: CheckCircle2, className: "bg-green-100 text-green-800" },
    at_risk: { label: "At Risk", icon: AlertTriangle, className: "bg-yellow-100 text-yellow-800" },
    off_track: { label: "Off Track", icon: XCircle, className: "bg-red-100 text-red-800" },
  };
  const { label, icon: Icon, className } = config[status];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

// Change Type Badge
function ChangeTypeBadge({ changeType }: { changeType: ProcessChangeLog["changeType"] }) {
  const config = {
    created: { label: "Created", icon: Plus, className: "bg-green-100 text-green-800" },
    updated: { label: "Updated", icon: Edit, className: "bg-blue-100 text-blue-800" },
    reviewed: { label: "Reviewed", icon: Eye, className: "bg-purple-100 text-purple-800" },
    approved: { label: "Approved", icon: CheckCircle2, className: "bg-teal-100 text-teal-800" },
    deprecated: { label: "Deprecated", icon: XCircle, className: "bg-orange-100 text-orange-800" },
    archived: { label: "Archived", icon: Archive, className: "bg-gray-100 text-gray-800" },
  };
  const { label, icon: Icon, className } = config[changeType];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

// Trend Icon
function TrendIcon({ trend }: { trend: "up" | "down" | "stable" }) {
  if (trend === "up") return <ArrowUpRight className="h-4 w-4 text-green-600" />;
  if (trend === "down") return <ArrowDownRight className="h-4 w-4 text-red-600" />;
  return <Minus className="h-4 w-4 text-gray-500" />;
}

// Category Color
function getCategoryColor(color: string) {
  const colors: Record<string, string> = {
    blue: "bg-blue-500",
    purple: "bg-purple-500",
    green: "bg-green-500",
    yellow: "bg-yellow-500",
    red: "bg-red-500",
    orange: "bg-orange-500",
    slate: "bg-slate-500",
    teal: "bg-teal-500",
  };
  return colors[color] || "bg-gray-500";
}

export default function ProcessPage() {
  // Data state
  const [processes, setProcesses] = useState<BusinessProcess[]>(initialProcesses);
  const [categories, setCategories] = useState<ProcessCategory[]>(initialCategories);
  const [changeLogs, setChangeLogs] = useState<ProcessChangeLog[]>(initialChangeLogs);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [criticalityFilter, setCriticalityFilter] = useState<string>("all");

  // Dialog states
  const [selectedProcess, setSelectedProcess] = useState<BusinessProcess | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProcessCategory | null>(null);
  const [showProcessDialog, setShowProcessDialog] = useState(false);
  const [showCategoryDialog, setShowCategoryDialog] = useState(false);
  const [editingProcess, setEditingProcess] = useState<BusinessProcess | null>(null);
  const [editingCategory, setEditingCategory] = useState<ProcessCategory | null>(null);
  const [processToArchive, setProcessToArchive] = useState<BusinessProcess | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<ProcessCategory | null>(null);

  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form states
  const [processForm, setProcessForm] = useState({
    name: "",
    description: "",
    categoryId: "",
    department: "",
    owner: "",
    type: "core" as BusinessProcess["type"],
    criticality: "medium" as BusinessProcess["criticality"],
    automationLevel: "manual" as BusinessProcess["automationLevel"],
    frequency: "daily" as BusinessProcess["frequency"],
    inputs: "",
    outputs: "",
    systems: "",
    kpis: "",
  });

  const [categoryForm, setCategoryForm] = useState({
    name: "",
    description: "",
    color: "blue",
  });

  // Calculate stats dynamically
  const stats = useMemo(() => ({
    totalProcesses: processes.length,
    activeProcesses: processes.filter(p => p.status === "active").length,
    totalCategories: categories.length,
    criticalProcesses: processes.filter(p => p.criticality === "critical").length,
    processesDueForReview: processes.filter(p => {
      const reviewDate = new Date(p.reviewDate);
      const thirtyDaysFromNow = new Date();
      thirtyDaysFromNow.setDate(thirtyDaysFromNow.getDate() + 30);
      return reviewDate <= thirtyDaysFromNow;
    }).length,
    fullyAutomatedProcesses: processes.filter(p => p.automationLevel === "fully_automated").length,
  }), [processes, categories]);

  // Filter processes
  const filteredProcesses = useMemo(() => {
    return processes.filter((process) => {
      const matchesSearch =
        process.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        process.processId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        process.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        process.owner.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesStatus = statusFilter === "all" || process.status === statusFilter;
      const matchesCategory = categoryFilter === "all" || process.categoryId === categoryFilter;
      const matchesCriticality = criticalityFilter === "all" || process.criticality === criticalityFilter;

      return matchesSearch && matchesStatus && matchesCategory && matchesCriticality;
    });
  }, [processes, searchQuery, statusFilter, categoryFilter, criticalityFilter]);

  // Get related data for selected process
  const selectedProcessSteps = useMemo(() => {
    if (!selectedProcess) return [];
    return processSteps.filter((step) => step.processId === selectedProcess.id);
  }, [selectedProcess]);

  const selectedProcessRisks = useMemo(() => {
    if (!selectedProcess) return [];
    return processRisks.filter((risk) => risk.processId === selectedProcess.id);
  }, [selectedProcess]);

  const selectedProcessControls = useMemo(() => {
    if (!selectedProcess) return [];
    return processControls.filter((control) => control.processId === selectedProcess.id);
  }, [selectedProcess]);

  const selectedProcessDocs = useMemo(() => {
    if (!selectedProcess) return [];
    return processDocuments.filter((doc) => doc.processId === selectedProcess.id);
  }, [selectedProcess]);

  const selectedProcessMetrics = useMemo(() => {
    if (!selectedProcess) return [];
    return processMetrics.filter((metric) => metric.processId === selectedProcess.id);
  }, [selectedProcess]);

  const categoryProcesses = useMemo(() => {
    if (!selectedCategory) return [];
    return processes.filter((p) => p.categoryId === selectedCategory.id);
  }, [selectedCategory, processes]);

  // Unique departments
  const departments = useMemo(() => {
    return [...new Set(processes.map((p) => p.department))].sort();
  }, [processes]);

  // ===== PROCESS HANDLERS =====
  const handleCreateProcess = () => {
    setEditingProcess(null);
    setProcessForm({
      name: "",
      description: "",
      categoryId: "",
      department: "",
      owner: "",
      type: "core",
      criticality: "medium",
      automationLevel: "manual",
      frequency: "daily",
      inputs: "",
      outputs: "",
      systems: "",
      kpis: "",
    });
    setShowProcessDialog(true);
  };

  const handleEditProcess = (process: BusinessProcess) => {
    setEditingProcess(process);
    setProcessForm({
      name: process.name,
      description: process.description,
      categoryId: process.categoryId,
      department: process.department,
      owner: process.owner,
      type: process.type,
      criticality: process.criticality,
      automationLevel: process.automationLevel,
      frequency: process.frequency,
      inputs: process.inputs.join(", "),
      outputs: process.outputs.join(", "),
      systems: process.systems.join(", "),
      kpis: process.kpis.join(", "),
    });
    setShowProcessDialog(true);
  };

  const handleSaveProcess = async () => {
    if (!processForm.name || !processForm.categoryId || !processForm.owner) {
      toast.error("Please fill in all required fields");
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const category = categories.find(c => c.id === processForm.categoryId);

      if (editingProcess) {
        setProcesses(processes.map(p => p.id === editingProcess.id ? {
          ...p,
          ...processForm,
          categoryName: category?.name || p.categoryName,
          inputs: processForm.inputs.split(",").map(s => s.trim()).filter(Boolean),
          outputs: processForm.outputs.split(",").map(s => s.trim()).filter(Boolean),
          systems: processForm.systems.split(",").map(s => s.trim()).filter(Boolean),
          kpis: processForm.kpis.split(",").map(s => s.trim()).filter(Boolean),
        } : p));
        // Add change log
        const newLog: ProcessChangeLog = {
          id: `log_${Date.now()}`,
          processId: editingProcess.id,
          changeType: "updated",
          description: `Updated process: ${processForm.name}`,
          changedBy: "Current User",
          changedAt: new Date().toISOString().split('T')[0],
          previousVersion: editingProcess.version,
          newVersion: String(parseFloat(editingProcess.version) + 0.1),
        };
        setChangeLogs([newLog, ...changeLogs]);
        toast.success("Process updated successfully");
      } else {
        const newProcess: BusinessProcess = {
          id: `proc_${Date.now()}`,
          processId: `PRO${String(processes.length + 1).padStart(2, '0')}`,
          name: processForm.name,
          description: processForm.description,
          categoryId: processForm.categoryId,
          categoryName: category?.name || "",
          department: processForm.department,
          owner: processForm.owner,
          ownerId: `user_${Date.now()}`,
          status: "draft",
          criticality: processForm.criticality,
          type: processForm.type,
          automationLevel: processForm.automationLevel,
          version: "1.0",
          effectiveDate: new Date().toISOString().split('T')[0],
          reviewDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          lastReviewedBy: null,
          frequency: processForm.frequency,
          inputs: processForm.inputs.split(",").map(s => s.trim()).filter(Boolean),
          outputs: processForm.outputs.split(",").map(s => s.trim()).filter(Boolean),
          systems: processForm.systems.split(",").map(s => s.trim()).filter(Boolean),
          relatedControls: [],
          relatedRisks: [],
          kpis: processForm.kpis.split(",").map(s => s.trim()).filter(Boolean),
          documentUrl: null,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setProcesses([newProcess, ...processes]);
        // Add change log
        const newLog: ProcessChangeLog = {
          id: `log_${Date.now()}`,
          processId: newProcess.id,
          changeType: "created",
          description: `Created new process: ${processForm.name}`,
          changedBy: "Current User",
          changedAt: new Date().toISOString().split('T')[0],
          previousVersion: null,
          newVersion: "1.0",
        };
        setChangeLogs([newLog, ...changeLogs]);
        toast.success("Process created successfully");
      }
      setShowProcessDialog(false);
      setEditingProcess(null);
    } catch (error) {
      toast.error("Failed to save process");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleArchiveProcess = async () => {
    if (!processToArchive) return;
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setProcesses(processes.map(p => p.id === processToArchive.id ? { ...p, status: "archived" as const } : p));
      const newLog: ProcessChangeLog = {
        id: `log_${Date.now()}`,
        processId: processToArchive.id,
        changeType: "archived",
        description: `Archived process: ${processToArchive.name}`,
        changedBy: "Current User",
        changedAt: new Date().toISOString().split('T')[0],
        previousVersion: processToArchive.version,
        newVersion: processToArchive.version,
      };
      setChangeLogs([newLog, ...changeLogs]);
      setProcessToArchive(null);
      toast.success(`Process "${processToArchive.name}" archived`);
    } catch (error) {
      toast.error("Failed to archive process");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStartReview = async (process: BusinessProcess) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setProcesses(processes.map(p => p.id === process.id ? { ...p, status: "under_review" as const } : p));
      const newLog: ProcessChangeLog = {
        id: `log_${Date.now()}`,
        processId: process.id,
        changeType: "reviewed",
        description: `Started review for process: ${process.name}`,
        changedBy: "Current User",
        changedAt: new Date().toISOString().split('T')[0],
        previousVersion: process.version,
        newVersion: process.version,
      };
      setChangeLogs([newLog, ...changeLogs]);
      toast.success(`Review started for "${process.name}"`);
    } catch (error) {
      toast.error("Failed to start review");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApproveProcess = async (process: BusinessProcess) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setProcesses(processes.map(p => p.id === process.id ? {
        ...p,
        status: "active" as const,
        lastReviewedBy: "Current User",
        reviewDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      } : p));
      const newLog: ProcessChangeLog = {
        id: `log_${Date.now()}`,
        processId: process.id,
        changeType: "approved",
        description: `Approved process: ${process.name}`,
        changedBy: "Current User",
        changedAt: new Date().toISOString().split('T')[0],
        previousVersion: process.version,
        newVersion: process.version,
      };
      setChangeLogs([newLog, ...changeLogs]);
      toast.success(`Process "${process.name}" approved`);
    } catch (error) {
      toast.error("Failed to approve process");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== CATEGORY HANDLERS =====
  const handleCreateCategory = () => {
    setEditingCategory(null);
    setCategoryForm({ name: "", description: "", color: "blue" });
    setShowCategoryDialog(true);
  };

  const handleEditCategory = (category: ProcessCategory) => {
    setEditingCategory(category);
    setCategoryForm({
      name: category.name,
      description: category.description,
      color: category.color,
    });
    setShowCategoryDialog(true);
  };

  const handleSaveCategory = async () => {
    if (!categoryForm.name) {
      toast.error("Please enter a category name");
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      if (editingCategory) {
        setCategories(categories.map(c => c.id === editingCategory.id ? {
          ...c,
          name: categoryForm.name,
          description: categoryForm.description,
          color: categoryForm.color,
        } : c));
        toast.success("Category updated successfully");
      } else {
        const newCategory: ProcessCategory = {
          id: `cat_${Date.now()}`,
          name: categoryForm.name,
          description: categoryForm.description,
          color: categoryForm.color,
          processCount: 0,
        };
        setCategories([...categories, newCategory]);
        toast.success("Category created successfully");
      }
      setShowCategoryDialog(false);
      setEditingCategory(null);
    } catch (error) {
      toast.error("Failed to save category");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCategory = async () => {
    if (!categoryToDelete) return;
    const processCount = processes.filter(p => p.categoryId === categoryToDelete.id).length;
    if (processCount > 0) {
      toast.error(`Cannot delete category with ${processCount} processes`);
      setCategoryToDelete(null);
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setCategories(categories.filter(c => c.id !== categoryToDelete.id));
      setCategoryToDelete(null);
      toast.success(`Category "${categoryToDelete.name}" deleted`);
    } catch (error) {
      toast.error("Failed to delete category");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Process Management"
        description="Define, document, and manage organizational business processes"
      >
        <Button onClick={handleCreateProcess}>
          <Plus className="mr-2 h-4 w-4" />
          New Process
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Processes</CardTitle>
            <GitBranch className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalProcesses}</div>
            <p className="text-xs text-muted-foreground">{stats.activeProcesses} active</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
            <Layers className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCategories}</div>
            <p className="text-xs text-muted-foreground">Process categories</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.criticalProcesses}</div>
            <p className="text-xs text-muted-foreground">Critical processes</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Due Review</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.processesDueForReview}</div>
            <p className="text-xs text-muted-foreground">Within 30 days</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Automated</CardTitle>
            <Zap className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.fullyAutomatedProcesses}</div>
            <p className="text-xs text-muted-foreground">Fully automated</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-teal-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Documents</CardTitle>
            <FileText className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{processDocuments.length}</div>
            <p className="text-xs text-muted-foreground">Process documents</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="processes" className="space-y-4">
        <TabsList>
          <TabsTrigger value="processes"><GitBranch className="mr-2 h-4 w-4" />Processes</TabsTrigger>
          <TabsTrigger value="categories"><Layers className="mr-2 h-4 w-4" />Categories</TabsTrigger>
          <TabsTrigger value="documents"><FileText className="mr-2 h-4 w-4" />Documents</TabsTrigger>
          <TabsTrigger value="metrics"><BarChart3 className="mr-2 h-4 w-4" />Metrics</TabsTrigger>
          <TabsTrigger value="changelog"><History className="mr-2 h-4 w-4" />Change Log</TabsTrigger>
        </TabsList>

        {/* Processes Tab */}
        <TabsContent value="processes" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input placeholder="Search processes..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9" />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[150px]"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="under_review">Under Review</SelectItem>
                    <SelectItem value="deprecated">Deprecated</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[180px]"><SelectValue placeholder="Category" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((cat) => (<SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>))}
                  </SelectContent>
                </Select>
                <Select value={criticalityFilter} onValueChange={setCriticalityFilter}>
                  <SelectTrigger className="w-[150px]"><SelectValue placeholder="Criticality" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Process ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Criticality</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Automation</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProcesses.map((process) => (
                    <TableRow key={process.id}>
                      <TableCell className="font-mono text-sm">{process.processId}</TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{process.name}</div>
                          <div className="text-xs text-muted-foreground truncate max-w-[300px]">{process.description}</div>
                        </div>
                      </TableCell>
                      <TableCell><Badge variant="outline">{process.categoryName}</Badge></TableCell>
                      <TableCell>{process.owner}</TableCell>
                      <TableCell><StatusBadge status={process.status} /></TableCell>
                      <TableCell><CriticalityBadge criticality={process.criticality} /></TableCell>
                      <TableCell><TypeBadge type={process.type} /></TableCell>
                      <TableCell><AutomationBadge level={process.automationLevel} /></TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedProcess(process)}>
                              <Eye className="mr-2 h-4 w-4" />View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditProcess(process)}>
                              <Edit className="mr-2 h-4 w-4" />Edit Process
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {process.status === "draft" && (
                              <DropdownMenuItem onClick={() => handleStartReview(process)}>
                                <RefreshCw className="mr-2 h-4 w-4" />Start Review
                              </DropdownMenuItem>
                            )}
                            {process.status === "under_review" && (
                              <DropdownMenuItem onClick={() => handleApproveProcess(process)} className="text-green-600">
                                <CheckCircle2 className="mr-2 h-4 w-4" />Approve
                              </DropdownMenuItem>
                            )}
                            {process.status !== "archived" && (
                              <DropdownMenuItem className="text-destructive" onClick={() => setProcessToArchive(process)}>
                                <Archive className="mr-2 h-4 w-4" />Archive
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={handleCreateCategory}><Plus className="mr-2 h-4 w-4" />New Category</Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const categoryCount = processes.filter((p) => p.categoryId === category.id).length;
              return (
                <Card key={category.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setSelectedCategory(category)}>
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`h-3 w-3 rounded-full ${getCategoryColor(category.color)}`} />
                        <CardTitle className="text-base">{category.name}</CardTitle>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                          <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleEditCategory(category); }}>
                            <Edit className="mr-2 h-4 w-4" />Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive" onClick={(e) => { e.stopPropagation(); setCategoryToDelete(category); }}>
                            <Trash2 className="mr-2 h-4 w-4" />Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                    <CardDescription className="text-sm">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold">{categoryCount}</span>
                      <span className="text-sm text-muted-foreground">processes</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Documents Tab */}
        <TabsContent value="documents" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Document Name</TableHead>
                    <TableHead>Process</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Version</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Uploaded By</TableHead>
                    <TableHead>Uploaded</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {processDocuments.map((doc) => {
                    const process = processes.find((p) => p.id === doc.processId);
                    return (
                      <TableRow key={doc.id}>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <FileText className="h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{doc.name}</span>
                          </div>
                        </TableCell>
                        <TableCell><span className="text-sm">{process?.name || "Unknown"}</span></TableCell>
                        <TableCell><DocTypeBadge type={doc.type} /></TableCell>
                        <TableCell className="font-mono text-sm">v{doc.version}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={doc.status === "approved" ? "bg-green-100 text-green-800" : doc.status === "draft" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"}>
                            {doc.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{doc.uploadedBy}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{doc.uploadedAt}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" onClick={() => toast.success("Document downloaded")}><Download className="h-4 w-4" /></Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Metrics Tab */}
        <TabsContent value="metrics" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Metric</TableHead>
                    <TableHead>Process</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Actual</TableHead>
                    <TableHead>Trend</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Last Measured</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {processMetrics.map((metric) => {
                    const process = processes.find((p) => p.id === metric.processId);
                    return (
                      <TableRow key={metric.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{metric.name}</div>
                            <div className="text-xs text-muted-foreground">{metric.description}</div>
                          </div>
                        </TableCell>
                        <TableCell><span className="text-sm">{process?.name || "Unknown"}</span></TableCell>
                        <TableCell className="font-mono">{metric.target} {metric.unit}</TableCell>
                        <TableCell className="font-mono font-medium">{metric.actual} {metric.unit}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <TrendIcon trend={metric.trend} />
                            <span className="text-sm capitalize">{metric.trend}</span>
                          </div>
                        </TableCell>
                        <TableCell><MetricStatusBadge status={metric.status} /></TableCell>
                        <TableCell className="capitalize text-sm">{metric.measurementFrequency}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{metric.lastMeasured}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Change Log Tab */}
        <TabsContent value="changelog" className="space-y-4">
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {changeLogs.map((change, index) => {
                  const process = processes.find((p) => p.id === change.processId);
                  return (
                    <div key={change.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted"><Activity className="h-4 w-4" /></div>
                        {index < changeLogs.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
                      </div>
                      <div className="flex-1 pb-4">
                        <div className="flex items-center gap-2 mb-1">
                          <ChangeTypeBadge changeType={change.changeType} />
                          <span className="text-sm font-medium">{process?.name || "Unknown Process"}</span>
                          <span className="text-xs text-muted-foreground">({process?.processId})</span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">{change.description}</p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>By {change.changedBy}</span>
                          <span>{change.changedAt}</span>
                          {change.previousVersion && change.newVersion && (
                            <span className="font-mono">v{change.previousVersion} → v{change.newVersion}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Process Detail Dialog */}
      <Dialog open={!!selectedProcess} onOpenChange={() => setSelectedProcess(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProcess && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-muted-foreground">{selectedProcess.processId}</span>
                  <StatusBadge status={selectedProcess.status} />
                </div>
                <DialogTitle className="text-xl">{selectedProcess.name}</DialogTitle>
                <DialogDescription>{selectedProcess.description}</DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="overview" className="mt-4">
                <TabsList className="grid w-full grid-cols-5">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="steps">Steps</TabsTrigger>
                  <TabsTrigger value="risks">Risks</TabsTrigger>
                  <TabsTrigger value="controls">Controls</TabsTrigger>
                  <TabsTrigger value="docs">Documents</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">Process Details</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Category</span><Badge variant="outline">{selectedProcess.categoryName}</Badge></div>
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Department</span><span className="text-sm">{selectedProcess.department}</span></div>
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Owner</span><span className="text-sm">{selectedProcess.owner}</span></div>
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Criticality</span><CriticalityBadge criticality={selectedProcess.criticality} /></div>
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Type</span><TypeBadge type={selectedProcess.type} /></div>
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Automation</span><AutomationBadge level={selectedProcess.automationLevel} /></div>
                        </div>
                      </div>
                      <Separator />
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-2">Version & Review</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Version</span><span className="text-sm font-mono">v{selectedProcess.version}</span></div>
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Effective Date</span><span className="text-sm">{selectedProcess.effectiveDate}</span></div>
                          <div className="flex justify-between"><span className="text-sm text-muted-foreground">Review Date</span><span className="text-sm">{selectedProcess.reviewDate}</span></div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div><h4 className="text-sm font-medium text-muted-foreground mb-2">Inputs</h4><div className="flex flex-wrap gap-1">{selectedProcess.inputs.map((input, i) => (<Badge key={i} variant="secondary" className="text-xs">{input}</Badge>))}</div></div>
                      <div><h4 className="text-sm font-medium text-muted-foreground mb-2">Outputs</h4><div className="flex flex-wrap gap-1">{selectedProcess.outputs.map((output, i) => (<Badge key={i} variant="secondary" className="text-xs">{output}</Badge>))}</div></div>
                      <div><h4 className="text-sm font-medium text-muted-foreground mb-2">Systems</h4><div className="flex flex-wrap gap-1">{selectedProcess.systems.map((system, i) => (<Badge key={i} variant="outline" className="text-xs"><Server className="mr-1 h-3 w-3" />{system}</Badge>))}</div></div>
                      <div><h4 className="text-sm font-medium text-muted-foreground mb-2">KPIs</h4><div className="flex flex-wrap gap-1">{selectedProcess.kpis.map((kpi, i) => (<Badge key={i} variant="outline" className="text-xs"><BarChart3 className="mr-1 h-3 w-3" />{kpi}</Badge>))}</div></div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="steps" className="mt-4">
                  {selectedProcessSteps.length > 0 ? (
                    <div className="space-y-4">
                      {selectedProcessSteps.map((step) => (
                        <Card key={step.id}>
                          <CardContent className="pt-4">
                            <div className="flex items-start gap-4">
                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">{step.stepNumber}</div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-medium">{step.name}</h4>
                                  {step.isDecisionPoint && <Badge variant="outline" className="bg-yellow-100 text-yellow-800">Decision Point</Badge>}
                                </div>
                                <p className="text-sm text-muted-foreground mb-3">{step.description}</p>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div><span className="text-muted-foreground">Responsible:</span> <span>{step.responsible}</span></div>
                                  <div><span className="text-muted-foreground">Duration:</span> <span>{step.duration}</span></div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  ) : (<div className="text-center py-8 text-muted-foreground">No process steps defined</div>)}
                </TabsContent>

                <TabsContent value="risks" className="mt-4">
                  {selectedProcessRisks.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow><TableHead>Risk ID</TableHead><TableHead>Risk Name</TableHead><TableHead>Category</TableHead><TableHead>Score</TableHead><TableHead>Level</TableHead><TableHead>Mitigation</TableHead></TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedProcessRisks.map((risk) => (
                          <TableRow key={risk.id}>
                            <TableCell className="font-mono text-sm">{risk.riskId}</TableCell>
                            <TableCell>{risk.riskName}</TableCell>
                            <TableCell>{risk.riskCategory}</TableCell>
                            <TableCell className="font-mono">{risk.riskScore}</TableCell>
                            <TableCell><CriticalityBadge criticality={risk.riskLevel} /></TableCell>
                            <TableCell><Badge variant="outline" className={risk.mitigationStatus === "completed" ? "bg-green-100 text-green-800" : risk.mitigationStatus === "in_progress" ? "bg-blue-100 text-blue-800" : "bg-gray-100 text-gray-800"}>{risk.mitigationStatus.replace("_", " ")}</Badge></TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (<div className="text-center py-8 text-muted-foreground">No risks associated with this process</div>)}
                </TabsContent>

                <TabsContent value="controls" className="mt-4">
                  {selectedProcessControls.length > 0 ? (
                    <Table>
                      <TableHeader>
                        <TableRow><TableHead>Control ID</TableHead><TableHead>Control Name</TableHead><TableHead>Type</TableHead><TableHead>Frequency</TableHead><TableHead>Effectiveness</TableHead><TableHead>Owner</TableHead></TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedProcessControls.map((control) => (
                          <TableRow key={control.id}>
                            <TableCell className="font-mono text-sm">{control.controlId}</TableCell>
                            <TableCell>{control.controlName}</TableCell>
                            <TableCell><Badge variant="outline" className="capitalize">{control.controlType}</Badge></TableCell>
                            <TableCell className="capitalize text-sm">{control.frequency}</TableCell>
                            <TableCell><Badge variant="outline" className={control.effectiveness === "effective" ? "bg-green-100 text-green-800" : control.effectiveness === "partially_effective" ? "bg-yellow-100 text-yellow-800" : "bg-red-100 text-red-800"}>{control.effectiveness.replace("_", " ")}</Badge></TableCell>
                            <TableCell>{control.owner}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  ) : (<div className="text-center py-8 text-muted-foreground">No controls associated with this process</div>)}
                </TabsContent>

                <TabsContent value="docs" className="mt-4">
                  {selectedProcessDocs.length > 0 ? (
                    <div className="space-y-2">
                      {selectedProcessDocs.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{doc.name}</div>
                              <div className="text-xs text-muted-foreground">v{doc.version} • Uploaded by {doc.uploadedBy} on {doc.uploadedAt}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <DocTypeBadge type={doc.type} />
                            <Button variant="ghost" size="icon" onClick={() => toast.success("Document downloaded")}><Download className="h-4 w-4" /></Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (<div className="text-center py-8 text-muted-foreground">No documents attached to this process</div>)}
                </TabsContent>
              </Tabs>

              <DialogFooter className="mt-4">
                <Button variant="outline" onClick={() => { setSelectedProcess(null); handleEditProcess(selectedProcess); }}><Edit className="mr-2 h-4 w-4" />Edit Process</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Category Detail Dialog */}
      <Dialog open={!!selectedCategory} onOpenChange={() => setSelectedCategory(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          {selectedCategory && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <div className={`h-4 w-4 rounded-full ${getCategoryColor(selectedCategory.color)}`} />
                  <DialogTitle>{selectedCategory.name}</DialogTitle>
                </div>
                <DialogDescription>{selectedCategory.description}</DialogDescription>
              </DialogHeader>
              <div className="mt-4">
                <h4 className="text-sm font-medium mb-3">Processes in this category ({categoryProcesses.length})</h4>
                <Table>
                  <TableHeader>
                    <TableRow><TableHead>Process ID</TableHead><TableHead>Name</TableHead><TableHead>Status</TableHead><TableHead>Criticality</TableHead><TableHead>Owner</TableHead></TableRow>
                  </TableHeader>
                  <TableBody>
                    {categoryProcesses.map((process) => (
                      <TableRow key={process.id} className="cursor-pointer" onClick={() => { setSelectedCategory(null); setSelectedProcess(process); }}>
                        <TableCell className="font-mono text-sm">{process.processId}</TableCell>
                        <TableCell>{process.name}</TableCell>
                        <TableCell><StatusBadge status={process.status} /></TableCell>
                        <TableCell><CriticalityBadge criticality={process.criticality} /></TableCell>
                        <TableCell>{process.owner}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Process Form Dialog */}
      <Dialog open={showProcessDialog} onOpenChange={setShowProcessDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingProcess ? "Edit Process" : "New Process"}</DialogTitle>
            <DialogDescription>Define process details and configuration</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="proc-name">Process Name *</Label>
              <Input id="proc-name" value={processForm.name} onChange={(e) => setProcessForm({ ...processForm, name: e.target.value })} placeholder="e.g., Order Processing" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proc-owner">Owner *</Label>
              <Input id="proc-owner" value={processForm.owner} onChange={(e) => setProcessForm({ ...processForm, owner: e.target.value })} placeholder="e.g., John Smith" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="proc-desc">Description</Label>
              <Textarea id="proc-desc" value={processForm.description} onChange={(e) => setProcessForm({ ...processForm, description: e.target.value })} placeholder="Describe the process..." />
            </div>
            <div className="space-y-2">
              <Label>Category *</Label>
              <Select value={processForm.categoryId} onValueChange={(v) => setProcessForm({ ...processForm, categoryId: v })}>
                <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                <SelectContent>{categories.map((cat) => (<SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Department</Label>
              <Select value={processForm.department} onValueChange={(v) => setProcessForm({ ...processForm, department: v })}>
                <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>{departments.map((dept) => (<SelectItem key={dept} value={dept}>{dept}</SelectItem>))}</SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Type</Label>
              <Select value={processForm.type} onValueChange={(v) => setProcessForm({ ...processForm, type: v as BusinessProcess["type"] })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="core">Core</SelectItem>
                  <SelectItem value="support">Support</SelectItem>
                  <SelectItem value="management">Management</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Criticality</Label>
              <Select value={processForm.criticality} onValueChange={(v) => setProcessForm({ ...processForm, criticality: v as BusinessProcess["criticality"] })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Automation Level</Label>
              <Select value={processForm.automationLevel} onValueChange={(v) => setProcessForm({ ...processForm, automationLevel: v as BusinessProcess["automationLevel"] })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="manual">Manual</SelectItem>
                  <SelectItem value="semi_automated">Semi-Automated</SelectItem>
                  <SelectItem value="fully_automated">Fully Automated</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Frequency</Label>
              <Select value={processForm.frequency} onValueChange={(v) => setProcessForm({ ...processForm, frequency: v as BusinessProcess["frequency"] })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="daily">Daily</SelectItem>
                  <SelectItem value="weekly">Weekly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annually">Annually</SelectItem>
                  <SelectItem value="on_demand">On Demand</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="proc-inputs">Inputs (comma-separated)</Label>
              <Input id="proc-inputs" value={processForm.inputs} onChange={(e) => setProcessForm({ ...processForm, inputs: e.target.value })} placeholder="e.g., Customer Order, Payment Info" />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="proc-outputs">Outputs (comma-separated)</Label>
              <Input id="proc-outputs" value={processForm.outputs} onChange={(e) => setProcessForm({ ...processForm, outputs: e.target.value })} placeholder="e.g., Processed Order, Invoice" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proc-systems">Systems (comma-separated)</Label>
              <Input id="proc-systems" value={processForm.systems} onChange={(e) => setProcessForm({ ...processForm, systems: e.target.value })} placeholder="e.g., ERP, CRM" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proc-kpis">KPIs (comma-separated)</Label>
              <Input id="proc-kpis" value={processForm.kpis} onChange={(e) => setProcessForm({ ...processForm, kpis: e.target.value })} placeholder="e.g., SLA Compliance, Error Rate" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowProcessDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveProcess} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editingProcess ? "Save Changes" : "Create Process"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Category Form Dialog */}
      <Dialog open={showCategoryDialog} onOpenChange={setShowCategoryDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingCategory ? "Edit Category" : "New Category"}</DialogTitle>
            <DialogDescription>Define category details</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cat-name">Category Name *</Label>
              <Input id="cat-name" value={categoryForm.name} onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })} placeholder="e.g., Operations" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cat-desc">Description</Label>
              <Textarea id="cat-desc" value={categoryForm.description} onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })} placeholder="Describe the category..." />
            </div>
            <div className="space-y-2">
              <Label>Color</Label>
              <Select value={categoryForm.color} onValueChange={(v) => setCategoryForm({ ...categoryForm, color: v })}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="blue">Blue</SelectItem>
                  <SelectItem value="green">Green</SelectItem>
                  <SelectItem value="purple">Purple</SelectItem>
                  <SelectItem value="orange">Orange</SelectItem>
                  <SelectItem value="red">Red</SelectItem>
                  <SelectItem value="yellow">Yellow</SelectItem>
                  <SelectItem value="teal">Teal</SelectItem>
                  <SelectItem value="slate">Slate</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCategoryDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveCategory} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editingCategory ? "Save Changes" : "Create Category"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Archive Process Confirmation */}
      <AlertDialog open={!!processToArchive} onOpenChange={() => setProcessToArchive(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Archive Process</AlertDialogTitle>
            <AlertDialogDescription>Are you sure you want to archive &quot;{processToArchive?.name}&quot;? This will make it inactive.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleArchiveProcess}>{isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Archive</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Category Confirmation */}
      <AlertDialog open={!!categoryToDelete} onOpenChange={() => setCategoryToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Category</AlertDialogTitle>
            <AlertDialogDescription>Are you sure you want to delete &quot;{categoryToDelete?.name}&quot;? This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteCategory} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">{isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

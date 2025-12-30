"use client";

import { useState, useMemo } from "react";
import { Metadata } from "next";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  ChevronUp,
  ChevronDown,
  Shield,
  ArrowRightLeft,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Target,
  DollarSign,
  TrendingDown,
  Clock,
  User,
  Calendar,
  FileText,
  ListChecks,
  ChevronLeft,
  ChevronRight,
  Activity,
  CircleDot,
  Hourglass,
  Ban,
  ArrowDownRight,
  Wallet,
  Loader2,
} from "lucide-react";
import {
  riskResponses as initialRiskResponses,
  getResponseStats,
  getAllActions,
  getOverdueActions,
  RiskResponse,
  RiskAction,
  ResponseStrategy,
  ActionStatus,
  ActionPriority,
  RiskSeverity,
} from "@/lib/dummy-data";
import { toast } from "sonner";

type SortField = "responseId" | "riskName" | "strategy" | "status" | "currentRiskScore" | "targetDate" | "owner";
type SortDirection = "asc" | "desc";

type ActionSortField = "actionId" | "title" | "type" | "status" | "priority" | "dueDate" | "progress" | "owner";

export default function RiskResponsePage() {
  // Data state
  const [riskResponses, setRiskResponses] = useState<RiskResponse[]>(initialRiskResponses);

  // UI state
  const [searchQuery, setSearchQuery] = useState("");
  const [strategyFilter, setStrategyFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] = useState<SortField>("responseId");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedResponse, setSelectedResponse] = useState<RiskResponse | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("responses");

  // CRUD dialog states
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [responseToDelete, setResponseToDelete] = useState<RiskResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    riskId: "",
    riskName: "",
    riskSeverity: "Medium" as RiskSeverity,
    strategy: "Mitigate" as ResponseStrategy,
    status: "Draft" as RiskResponse["status"],
    rationale: "",
    targetRiskScore: 0,
    currentRiskScore: 0,
    originalRiskScore: 0,
    owner: "",
    ownerEmail: "",
    targetDate: "",
    budget: "",
  });

  // Action table state
  const [actionSearchQuery, setActionSearchQuery] = useState("");
  const [actionStatusFilter, setActionStatusFilter] = useState<string>("all");
  const [actionPriorityFilter, setActionPriorityFilter] = useState<string>("all");
  const [actionSortField, setActionSortField] = useState<ActionSortField>("dueDate");
  const [actionSortDirection, setActionSortDirection] = useState<SortDirection>("asc");
  const [actionCurrentPage, setActionCurrentPage] = useState(1);

  const itemsPerPage = 10;
  const stats = getResponseStats();
  const allActions = getAllActions();
  const overdueActions = getOverdueActions();

  // CRUD Handlers
  const resetForm = () => {
    setFormData({
      riskId: "",
      riskName: "",
      riskSeverity: "Medium",
      strategy: "Mitigate",
      status: "Draft",
      rationale: "",
      targetRiskScore: 0,
      currentRiskScore: 0,
      originalRiskScore: 0,
      owner: "",
      ownerEmail: "",
      targetDate: "",
      budget: "",
    });
  };

  const handleCreateResponse = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const newResponse: RiskResponse = {
        id: `resp-${Date.now()}`,
        responseId: `RSP-${String(riskResponses.length + 1).padStart(3, "0")}`,
        riskId: formData.riskId,
        riskName: formData.riskName,
        riskSeverity: formData.riskSeverity,
        strategy: formData.strategy,
        status: formData.status,
        rationale: formData.rationale,
        targetRiskScore: formData.targetRiskScore,
        currentRiskScore: formData.currentRiskScore,
        originalRiskScore: formData.originalRiskScore,
        owner: formData.owner,
        ownerEmail: formData.ownerEmail,
        approver: null,
        approvedDate: null,
        actions: [],
        targetDate: formData.targetDate,
        implementedDate: null,
        reviewDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        budget: formData.budget ? parseFloat(formData.budget) : null,
        actualCost: 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };

      setRiskResponses([...riskResponses, newResponse]);
      setCreateDialogOpen(false);
      resetForm();
      toast.success("Risk response created successfully");
    } catch (error) {
      toast.error("Failed to create risk response");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditResponse = async () => {
    if (!selectedResponse) return;
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedResponse: RiskResponse = {
        ...selectedResponse,
        riskId: formData.riskId,
        riskName: formData.riskName,
        riskSeverity: formData.riskSeverity,
        strategy: formData.strategy,
        status: formData.status,
        rationale: formData.rationale,
        targetRiskScore: formData.targetRiskScore,
        currentRiskScore: formData.currentRiskScore,
        originalRiskScore: formData.originalRiskScore,
        owner: formData.owner,
        ownerEmail: formData.ownerEmail,
        targetDate: formData.targetDate,
        budget: formData.budget ? parseFloat(formData.budget) : null,
        updatedAt: new Date().toISOString().split('T')[0],
      };

      setRiskResponses(riskResponses.map(r => r.id === selectedResponse.id ? updatedResponse : r));
      setEditDialogOpen(false);
      setSelectedResponse(null);
      resetForm();
      toast.success("Risk response updated successfully");
    } catch (error) {
      toast.error("Failed to update risk response");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteResponse = async () => {
    if (!responseToDelete) return;
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setRiskResponses(riskResponses.filter(r => r.id !== responseToDelete.id));
      setDeleteDialogOpen(false);
      setResponseToDelete(null);
      toast.success("Risk response deleted successfully");
    } catch (error) {
      toast.error("Failed to delete risk response");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStatusUpdate = async (response: RiskResponse, newStatus: RiskResponse["status"]) => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedResponse = {
        ...response,
        status: newStatus,
        updatedAt: new Date().toISOString().split('T')[0],
      };

      setRiskResponses(riskResponses.map(r => r.id === response.id ? updatedResponse : r));
      toast.success(`Status updated to ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update status");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openCreateDialog = () => {
    resetForm();
    setCreateDialogOpen(true);
  };

  const openEditDialog = (response: RiskResponse) => {
    setSelectedResponse(response);
    setFormData({
      riskId: response.riskId,
      riskName: response.riskName,
      riskSeverity: response.riskSeverity,
      strategy: response.strategy,
      status: response.status,
      rationale: response.rationale,
      targetRiskScore: response.targetRiskScore,
      currentRiskScore: response.currentRiskScore,
      originalRiskScore: response.originalRiskScore,
      owner: response.owner,
      ownerEmail: response.ownerEmail,
      targetDate: response.targetDate,
      budget: response.budget?.toString() || "",
    });
    setEditDialogOpen(true);
  };

  const openDeleteDialog = (response: RiskResponse) => {
    setResponseToDelete(response);
    setDeleteDialogOpen(true);
  };

  // Filter and sort responses
  const filteredResponses = useMemo(() => {
    return riskResponses
      .filter((response) => {
        const matchesSearch =
          searchQuery === "" ||
          response.responseId.toLowerCase().includes(searchQuery.toLowerCase()) ||
          response.riskName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          response.owner.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStrategy = strategyFilter === "all" || response.strategy === strategyFilter;
        const matchesStatus = statusFilter === "all" || response.status === statusFilter;

        return matchesSearch && matchesStrategy && matchesStatus;
      })
      .sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];
        const modifier = sortDirection === "asc" ? 1 : -1;

        if (typeof aValue === "string" && typeof bValue === "string") {
          return aValue.localeCompare(bValue) * modifier;
        }
        if (typeof aValue === "number" && typeof bValue === "number") {
          return (aValue - bValue) * modifier;
        }
        return 0;
      });
  }, [searchQuery, strategyFilter, statusFilter, sortField, sortDirection]);

  // Filter and sort actions
  const filteredActions = useMemo(() => {
    return allActions
      .filter((action) => {
        const matchesSearch =
          actionSearchQuery === "" ||
          action.actionId.toLowerCase().includes(actionSearchQuery.toLowerCase()) ||
          action.title.toLowerCase().includes(actionSearchQuery.toLowerCase()) ||
          action.riskName.toLowerCase().includes(actionSearchQuery.toLowerCase()) ||
          action.owner.toLowerCase().includes(actionSearchQuery.toLowerCase());

        const matchesStatus = actionStatusFilter === "all" || action.status === actionStatusFilter;
        const matchesPriority = actionPriorityFilter === "all" || action.priority === actionPriorityFilter;

        return matchesSearch && matchesStatus && matchesPriority;
      })
      .sort((a, b) => {
        const aValue = a[actionSortField];
        const bValue = b[actionSortField];
        const modifier = actionSortDirection === "asc" ? 1 : -1;

        if (typeof aValue === "string" && typeof bValue === "string") {
          return aValue.localeCompare(bValue) * modifier;
        }
        if (typeof aValue === "number" && typeof bValue === "number") {
          return (aValue - bValue) * modifier;
        }
        return 0;
      });
  }, [actionSearchQuery, actionStatusFilter, actionPriorityFilter, actionSortField, actionSortDirection, allActions]);

  // Pagination for responses
  const totalPages = Math.ceil(filteredResponses.length / itemsPerPage);
  const paginatedResponses = filteredResponses.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Pagination for actions
  const actionTotalPages = Math.ceil(filteredActions.length / itemsPerPage);
  const paginatedActions = filteredActions.slice(
    (actionCurrentPage - 1) * itemsPerPage,
    actionCurrentPage * itemsPerPage
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleActionSort = (field: ActionSortField) => {
    if (actionSortField === field) {
      setActionSortDirection(actionSortDirection === "asc" ? "desc" : "asc");
    } else {
      setActionSortField(field);
      setActionSortDirection("asc");
    }
  };

  const getStrategyBadge = (strategy: ResponseStrategy) => {
    const styles: Record<ResponseStrategy, { class: string; icon: React.ReactNode }> = {
      Mitigate: { class: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: <Shield className="h-3 w-3" /> },
      Transfer: { class: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400", icon: <ArrowRightLeft className="h-3 w-3" /> },
      Accept: { class: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400", icon: <CheckCircle className="h-3 w-3" /> },
      Avoid: { class: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: <XCircle className="h-3 w-3" /> },
    };
    const style = styles[strategy];
    return (
      <Badge variant="outline" className={`${style.class} flex items-center gap-1`}>
        {style.icon}
        {strategy}
      </Badge>
    );
  };

  const getStatusBadge = (status: RiskResponse["status"]) => {
    const styles: Record<RiskResponse["status"], { class: string; icon: React.ReactNode }> = {
      Draft: { class: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400", icon: <FileText className="h-3 w-3" /> },
      Active: { class: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: <Activity className="h-3 w-3" /> },
      Implemented: { class: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: <CheckCircle className="h-3 w-3" /> },
      "Under Review": { class: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400", icon: <Hourglass className="h-3 w-3" /> },
      Closed: { class: "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400", icon: <Ban className="h-3 w-3" /> },
    };
    const style = styles[status];
    return (
      <Badge variant="outline" className={`${style.class} flex items-center gap-1`}>
        {style.icon}
        {status}
      </Badge>
    );
  };

  const getActionStatusBadge = (status: ActionStatus) => {
    const styles: Record<ActionStatus, { class: string; icon: React.ReactNode }> = {
      "Not Started": { class: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400", icon: <CircleDot className="h-3 w-3" /> },
      "In Progress": { class: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: <Activity className="h-3 w-3" /> },
      Completed: { class: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: <CheckCircle className="h-3 w-3" /> },
      Overdue: { class: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: <AlertTriangle className="h-3 w-3" /> },
      Cancelled: { class: "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400", icon: <XCircle className="h-3 w-3" /> },
    };
    const style = styles[status];
    return (
      <Badge variant="outline" className={`${style.class} flex items-center gap-1`}>
        {style.icon}
        {status}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: ActionPriority) => {
    const styles: Record<ActionPriority, string> = {
      Critical: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
      High: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
      Medium: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
      Low: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    };
    return (
      <Badge variant="outline" className={styles[priority]}>
        {priority}
      </Badge>
    );
  };

  const getSeverityBadge = (severity: RiskSeverity) => {
    const styles: Record<RiskSeverity, string> = {
      Critical: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
      High: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
      Medium: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
      Low: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    };
    return (
      <Badge variant="outline" className={styles[severity]}>
        {severity}
      </Badge>
    );
  };

  const getRiskScoreColor = (score: number) => {
    if (score >= 15) return "text-red-600 dark:text-red-400";
    if (score >= 10) return "text-orange-600 dark:text-orange-400";
    if (score >= 5) return "text-amber-600 dark:text-amber-400";
    return "text-green-600 dark:text-green-400";
  };

  const formatCurrency = (amount: number | null) => {
    if (amount === null) return "—";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "—";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const SortIcon = ({ field, currentField, direction }: { field: string; currentField: string; direction: SortDirection }) => {
    if (field !== currentField) return null;
    return direction === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />;
  };

  const openResponseDialog = (response: RiskResponse) => {
    setSelectedResponse(response);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Risk Response Strategy" description="Define and track risk response actions and treatment plans">
        <Button onClick={openCreateDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Response
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Responses</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.byStatus.active} active, {stats.byStatus.implemented} implemented
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Action Items</CardTitle>
            <ListChecks className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalActions}</div>
            <p className="text-xs text-muted-foreground">
              {stats.completedActions} completed, {stats.inProgressActions} in progress
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.actionCompletionRate}%</div>
            <Progress value={stats.actionCompletionRate} className="h-1 mt-2" />
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overdue Actions</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueActions.length}</div>
            <p className="text-xs text-muted-foreground">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-amber-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Reduction</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.avgRiskReduction}%</div>
            <p className="text-xs text-muted-foreground">
              Average score reduction
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30">
                  <Shield className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-sm font-medium">Mitigate</span>
              </div>
              <span className="text-2xl font-bold">{stats.byStrategy.mitigate}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900/30">
                  <ArrowRightLeft className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-sm font-medium">Transfer</span>
              </div>
              <span className="text-2xl font-bold">{stats.byStrategy.transfer}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-amber-100 dark:bg-amber-900/30">
                  <CheckCircle className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                </div>
                <span className="text-sm font-medium">Accept</span>
              </div>
              <span className="text-2xl font-bold">{stats.byStrategy.accept}</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-full bg-red-100 dark:bg-red-900/30">
                  <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                </div>
                <span className="text-sm font-medium">Avoid</span>
              </div>
              <span className="text-2xl font-bold">{stats.byStrategy.avoid}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="responses">Response Plans</TabsTrigger>
          <TabsTrigger value="actions">Action Items</TabsTrigger>
          <TabsTrigger value="budget">Budget Overview</TabsTrigger>
        </TabsList>

        {/* Responses Tab */}
        <TabsContent value="responses" className="space-y-4">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search responses..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="pl-8"
                  />
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                >
                  <Filter className="mr-2 h-4 w-4" />
                  Filters
                  {(strategyFilter !== "all" || statusFilter !== "all") && (
                    <Badge variant="secondary" className="ml-2">
                      {[strategyFilter !== "all", statusFilter !== "all"].filter(Boolean).length}
                    </Badge>
                  )}
                </Button>
              </div>

              {showFilters && (
                <div className="grid gap-4 pt-4 md:grid-cols-2 lg:grid-cols-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Strategy</label>
                    <Select value={strategyFilter} onValueChange={(value) => { setStrategyFilter(value); setCurrentPage(1); }}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Strategies</SelectItem>
                        <SelectItem value="Mitigate">Mitigate</SelectItem>
                        <SelectItem value="Transfer">Transfer</SelectItem>
                        <SelectItem value="Accept">Accept</SelectItem>
                        <SelectItem value="Avoid">Avoid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Status</label>
                    <Select value={statusFilter} onValueChange={(value) => { setStatusFilter(value); setCurrentPage(1); }}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="Draft">Draft</SelectItem>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Implemented">Implemented</SelectItem>
                        <SelectItem value="Under Review">Under Review</SelectItem>
                        <SelectItem value="Closed">Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("responseId")}>
                        <div className="flex items-center gap-1">
                          ID
                          <SortIcon field="responseId" currentField={sortField} direction={sortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("riskName")}>
                        <div className="flex items-center gap-1">
                          Risk
                          <SortIcon field="riskName" currentField={sortField} direction={sortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("strategy")}>
                        <div className="flex items-center gap-1">
                          Strategy
                          <SortIcon field="strategy" currentField={sortField} direction={sortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("status")}>
                        <div className="flex items-center gap-1">
                          Status
                          <SortIcon field="status" currentField={sortField} direction={sortDirection} />
                        </div>
                      </TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("currentRiskScore")}>
                        <div className="flex items-center gap-1">
                          Risk Score
                          <SortIcon field="currentRiskScore" currentField={sortField} direction={sortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("owner")}>
                        <div className="flex items-center gap-1">
                          Owner
                          <SortIcon field="owner" currentField={sortField} direction={sortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleSort("targetDate")}>
                        <div className="flex items-center gap-1">
                          Target Date
                          <SortIcon field="targetDate" currentField={sortField} direction={sortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="w-[50px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedResponses.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="h-24 text-center">
                          No responses found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedResponses.map((response) => {
                        const completedActions = response.actions.filter(a => a.status === "Completed").length;
                        const actionProgress = Math.round((completedActions / response.actions.length) * 100);
                        return (
                          <TableRow key={response.id} className="cursor-pointer hover:bg-muted/50" onClick={() => openResponseDialog(response)}>
                            <TableCell className="font-mono text-sm">{response.responseId}</TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="font-medium">{response.riskName}</span>
                                <span className="text-xs text-muted-foreground">{response.riskId}</span>
                              </div>
                            </TableCell>
                            <TableCell>{getStrategyBadge(response.strategy)}</TableCell>
                            <TableCell>{getStatusBadge(response.status)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 min-w-[100px]">
                                <Progress value={actionProgress} className="h-2 flex-1" />
                                <span className="text-xs text-muted-foreground whitespace-nowrap">{completedActions}/{response.actions.length}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <span className={`font-medium ${getRiskScoreColor(response.currentRiskScore)}`}>
                                  {response.currentRiskScore}
                                </span>
                                <ArrowDownRight className="h-3 w-3 text-muted-foreground" />
                                <span className={`${getRiskScoreColor(response.targetRiskScore)}`}>
                                  {response.targetRiskScore}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                {response.owner}
                              </div>
                            </TableCell>
                            <TableCell>{formatDate(response.targetDate)}</TableCell>
                            <TableCell onClick={(e) => e.stopPropagation()}>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreHorizontal className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem onClick={() => openResponseDialog(response)}>
                                    <Eye className="mr-2 h-4 w-4" />
                                    View Details
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => openEditDialog(response)}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit Response
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                                  <DropdownMenuItem onClick={() => handleStatusUpdate(response, "Draft")}>
                                    <FileText className="mr-2 h-4 w-4" />
                                    Draft
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleStatusUpdate(response, "Active")}>
                                    <Activity className="mr-2 h-4 w-4" />
                                    Active
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleStatusUpdate(response, "Under Review")}>
                                    <Hourglass className="mr-2 h-4 w-4" />
                                    Under Review
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleStatusUpdate(response, "Implemented")}>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    Implemented
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleStatusUpdate(response, "Closed")}>
                                    <Ban className="mr-2 h-4 w-4" />
                                    Closed
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem className="text-red-600" onClick={() => openDeleteDialog(response)}>
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between px-2 py-4">
                  <p className="text-sm text-muted-foreground">
                    Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                    {Math.min(currentPage * itemsPerPage, filteredResponses.length)} of{" "}
                    {filteredResponses.length} responses
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      let pageNum: number;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }
                      return (
                        <Button
                          key={pageNum}
                          variant={currentPage === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => setCurrentPage(pageNum)}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Actions Tab */}
        <TabsContent value="actions" className="space-y-4">
          <Card>
            <CardHeader className="pb-4">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search actions..."
                    value={actionSearchQuery}
                    onChange={(e) => {
                      setActionSearchQuery(e.target.value);
                      setActionCurrentPage(1);
                    }}
                    className="pl-8"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Select value={actionStatusFilter} onValueChange={(value) => { setActionStatusFilter(value); setActionCurrentPage(1); }}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="Not Started">Not Started</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Completed">Completed</SelectItem>
                      <SelectItem value="Overdue">Overdue</SelectItem>
                      <SelectItem value="Cancelled">Cancelled</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={actionPriorityFilter} onValueChange={(value) => { setActionPriorityFilter(value); setActionCurrentPage(1); }}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Priority</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="cursor-pointer" onClick={() => handleActionSort("actionId")}>
                        <div className="flex items-center gap-1">
                          ID
                          <SortIcon field="actionId" currentField={actionSortField} direction={actionSortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleActionSort("title")}>
                        <div className="flex items-center gap-1">
                          Action
                          <SortIcon field="title" currentField={actionSortField} direction={actionSortDirection} />
                        </div>
                      </TableHead>
                      <TableHead>Risk</TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleActionSort("type")}>
                        <div className="flex items-center gap-1">
                          Type
                          <SortIcon field="type" currentField={actionSortField} direction={actionSortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleActionSort("status")}>
                        <div className="flex items-center gap-1">
                          Status
                          <SortIcon field="status" currentField={actionSortField} direction={actionSortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleActionSort("priority")}>
                        <div className="flex items-center gap-1">
                          Priority
                          <SortIcon field="priority" currentField={actionSortField} direction={actionSortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleActionSort("progress")}>
                        <div className="flex items-center gap-1">
                          Progress
                          <SortIcon field="progress" currentField={actionSortField} direction={actionSortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleActionSort("owner")}>
                        <div className="flex items-center gap-1">
                          Owner
                          <SortIcon field="owner" currentField={actionSortField} direction={actionSortDirection} />
                        </div>
                      </TableHead>
                      <TableHead className="cursor-pointer" onClick={() => handleActionSort("dueDate")}>
                        <div className="flex items-center gap-1">
                          Due Date
                          <SortIcon field="dueDate" currentField={actionSortField} direction={actionSortDirection} />
                        </div>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedActions.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={9} className="h-24 text-center">
                          No actions found.
                        </TableCell>
                      </TableRow>
                    ) : (
                      paginatedActions.map((action) => {
                        const isOverdue = action.status !== "Completed" && action.status !== "Cancelled" && new Date(action.dueDate) < new Date();
                        return (
                          <TableRow key={action.id}>
                            <TableCell className="font-mono text-sm">{action.actionId}</TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="font-medium">{action.title}</span>
                                <span className="text-xs text-muted-foreground line-clamp-1">{action.description}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="text-sm">{action.riskName}</span>
                                <span className="text-xs text-muted-foreground">{action.responseId}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">{action.type}</Badge>
                            </TableCell>
                            <TableCell>
                              {isOverdue ? getActionStatusBadge("Overdue") : getActionStatusBadge(action.status)}
                            </TableCell>
                            <TableCell>{getPriorityBadge(action.priority)}</TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2 min-w-[80px]">
                                <Progress value={action.progress} className="h-2 flex-1" />
                                <span className="text-xs text-muted-foreground">{action.progress}%</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="text-sm">{action.owner}</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className={isOverdue ? "text-red-600 dark:text-red-400 font-medium" : ""}>
                                {formatDate(action.dueDate)}
                              </span>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    )}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {actionTotalPages > 1 && (
                <div className="flex items-center justify-between px-2 py-4">
                  <p className="text-sm text-muted-foreground">
                    Showing {(actionCurrentPage - 1) * itemsPerPage + 1} to{" "}
                    {Math.min(actionCurrentPage * itemsPerPage, filteredActions.length)} of{" "}
                    {filteredActions.length} actions
                  </p>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActionCurrentPage(actionCurrentPage - 1)}
                      disabled={actionCurrentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    {Array.from({ length: Math.min(5, actionTotalPages) }, (_, i) => {
                      let pageNum: number;
                      if (actionTotalPages <= 5) {
                        pageNum = i + 1;
                      } else if (actionCurrentPage <= 3) {
                        pageNum = i + 1;
                      } else if (actionCurrentPage >= actionTotalPages - 2) {
                        pageNum = actionTotalPages - 4 + i;
                      } else {
                        pageNum = actionCurrentPage - 2 + i;
                      }
                      return (
                        <Button
                          key={pageNum}
                          variant={actionCurrentPage === pageNum ? "default" : "outline"}
                          size="sm"
                          onClick={() => setActionCurrentPage(pageNum)}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActionCurrentPage(actionCurrentPage + 1)}
                      disabled={actionCurrentPage === actionTotalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Budget Tab */}
        <TabsContent value="budget" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.totalBudget)}</div>
                <p className="text-xs text-muted-foreground">Across all response plans</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Actual Spend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{formatCurrency(stats.totalActualCost)}</div>
                <p className="text-xs text-muted-foreground">
                  {stats.budgetUtilization}% of budget utilized
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Remaining</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">
                  {formatCurrency(stats.totalBudget - stats.totalActualCost)}
                </div>
                <p className="text-xs text-muted-foreground">Available budget</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Budget by Response Plan</CardTitle>
              <CardDescription>Budget allocation and spending per response</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {riskResponses.filter(r => r.budget).map((response) => {
                  const budget = response.budget || 0;
                  const actual = response.actualCost || 0;
                  const utilization = Math.round((actual / budget) * 100);
                  const isOverBudget = actual > budget;
                  return (
                    <div key={response.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-sm text-muted-foreground">{response.responseId}</span>
                          <span className="font-medium">{response.riskName}</span>
                          {getStatusBadge(response.status)}
                        </div>
                        <div className="text-right">
                          <span className={`font-medium ${isOverBudget ? "text-red-600" : ""}`}>
                            {formatCurrency(actual)}
                          </span>
                          <span className="text-muted-foreground"> / {formatCurrency(budget)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={Math.min(utilization, 100)}
                          className={`h-2 flex-1 ${isOverBudget ? "[&>div]:bg-red-500" : ""}`}
                        />
                        <span className={`text-sm min-w-[45px] text-right ${isOverBudget ? "text-red-600 font-medium" : "text-muted-foreground"}`}>
                          {utilization}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Response Detail Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedResponse && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-muted-foreground">{selectedResponse.responseId}</span>
                  {getStrategyBadge(selectedResponse.strategy)}
                  {getStatusBadge(selectedResponse.status)}
                </div>
                <DialogTitle className="text-xl">{selectedResponse.riskName}</DialogTitle>
                <DialogDescription>{selectedResponse.rationale}</DialogDescription>
              </DialogHeader>

              <Tabs defaultValue="overview" className="mt-4">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="actions">Actions ({selectedResponse.actions.length})</TabsTrigger>
                  <TabsTrigger value="budget">Budget</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-4 mt-4">
                  {/* Risk Score Progress */}
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Risk Score Progress</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between mb-4">
                        <div className="text-center">
                          <div className={`text-2xl font-bold ${getRiskScoreColor(selectedResponse.originalRiskScore)}`}>
                            {selectedResponse.originalRiskScore}
                          </div>
                          <div className="text-xs text-muted-foreground">Original</div>
                        </div>
                        <div className="flex-1 px-4">
                          <div className="relative h-2 bg-muted rounded-full">
                            <div
                              className="absolute left-0 top-0 h-full bg-gradient-to-r from-red-500 via-amber-500 to-green-500 rounded-full"
                              style={{ width: `${((selectedResponse.originalRiskScore - selectedResponse.currentRiskScore) / selectedResponse.originalRiskScore) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div className="text-center">
                          <div className={`text-2xl font-bold ${getRiskScoreColor(selectedResponse.currentRiskScore)}`}>
                            {selectedResponse.currentRiskScore}
                          </div>
                          <div className="text-xs text-muted-foreground">Current</div>
                        </div>
                        <div className="flex-1 px-4">
                          <div className="relative h-2 bg-muted rounded-full">
                            <div
                              className="absolute left-0 top-0 h-full bg-green-500/30 rounded-full"
                              style={{ width: `${((selectedResponse.currentRiskScore - selectedResponse.targetRiskScore) / selectedResponse.currentRiskScore) * 100}%` }}
                            />
                          </div>
                        </div>
                        <div className="text-center">
                          <div className={`text-2xl font-bold ${getRiskScoreColor(selectedResponse.targetRiskScore)}`}>
                            {selectedResponse.targetRiskScore}
                          </div>
                          <div className="text-xs text-muted-foreground">Target</div>
                        </div>
                      </div>
                      <p className="text-sm text-center text-muted-foreground">
                        {Math.round(((selectedResponse.originalRiskScore - selectedResponse.currentRiskScore) / selectedResponse.originalRiskScore) * 100)}% reduction achieved
                      </p>
                    </CardContent>
                  </Card>

                  <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Response Details</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Risk ID</span>
                          <span className="font-mono">{selectedResponse.riskId}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Risk Severity</span>
                          {getSeverityBadge(selectedResponse.riskSeverity)}
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Strategy</span>
                          {getStrategyBadge(selectedResponse.strategy)}
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Status</span>
                          {getStatusBadge(selectedResponse.status)}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Ownership</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Owner</span>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{selectedResponse.owner}</span>
                          </div>
                        </div>
                        <Separator />
                        <div className="flex justify-between items-center">
                          <span className="text-muted-foreground">Approver</span>
                          <span>{selectedResponse.approver || "—"}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Approved Date</span>
                          <span>{formatDate(selectedResponse.approvedDate)}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>

                <TabsContent value="actions" className="space-y-4 mt-4">
                  <div className="space-y-4">
                    {selectedResponse.actions.map((action) => {
                      const isOverdue = action.status !== "Completed" && action.status !== "Cancelled" && new Date(action.dueDate) < new Date();
                      return (
                        <Card key={action.id}>
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-mono text-xs text-muted-foreground">{action.actionId}</span>
                                  <Badge variant="outline">{action.type}</Badge>
                                  {getPriorityBadge(action.priority)}
                                </div>
                                <h4 className="font-medium">{action.title}</h4>
                                <p className="text-sm text-muted-foreground mt-1">{action.description}</p>
                              </div>
                              <div className="ml-4">
                                {isOverdue ? getActionStatusBadge("Overdue") : getActionStatusBadge(action.status)}
                              </div>
                            </div>

                            <div className="flex items-center gap-4 text-sm">
                              <div className="flex items-center gap-1">
                                <User className="h-3 w-3 text-muted-foreground" />
                                <span>{action.owner}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-3 w-3 text-muted-foreground" />
                                <span className={isOverdue ? "text-red-600 font-medium" : ""}>
                                  Due: {formatDate(action.dueDate)}
                                </span>
                              </div>
                              {action.cost && (
                                <div className="flex items-center gap-1">
                                  <DollarSign className="h-3 w-3 text-muted-foreground" />
                                  <span>{formatCurrency(action.cost)}</span>
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-2 mt-3">
                              <Progress value={action.progress} className="h-2 flex-1" />
                              <span className="text-sm text-muted-foreground">{action.progress}%</span>
                            </div>

                            {action.notes && (
                              <p className="text-xs text-muted-foreground mt-2 italic">
                                Note: {action.notes}
                              </p>
                            )}
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </TabsContent>

                <TabsContent value="budget" className="space-y-4 mt-4">
                  <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Total Budget</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold">{formatCurrency(selectedResponse.budget)}</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Actual Cost</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className={`text-2xl font-bold ${(selectedResponse.actualCost || 0) > (selectedResponse.budget || 0) ? "text-red-600" : ""}`}>
                          {formatCurrency(selectedResponse.actualCost)}
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Remaining</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-2xl font-bold text-green-600">
                          {formatCurrency((selectedResponse.budget || 0) - (selectedResponse.actualCost || 0))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {selectedResponse.budget && (
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Budget Utilization</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <Progress
                            value={Math.min(((selectedResponse.actualCost || 0) / selectedResponse.budget) * 100, 100)}
                            className="h-3"
                          />
                          <p className="text-sm text-muted-foreground text-center">
                            {Math.round(((selectedResponse.actualCost || 0) / selectedResponse.budget) * 100)}% utilized
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-sm">Cost by Action</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {selectedResponse.actions.filter(a => a.cost).map((action) => (
                          <div key={action.id} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs text-muted-foreground">{action.actionId}</span>
                              <span className="text-sm">{action.title}</span>
                            </div>
                            <span className="font-medium">{formatCurrency(action.cost)}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="timeline" className="space-y-4 mt-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Key Dates</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Created</span>
                          <span>{formatDate(selectedResponse.createdAt)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Approved</span>
                          <span>{formatDate(selectedResponse.approvedDate)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Target Date</span>
                          <span className="font-medium">{formatDate(selectedResponse.targetDate)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Implemented</span>
                          <span>{formatDate(selectedResponse.implementedDate)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Next Review</span>
                          <span>{formatDate(selectedResponse.reviewDate)}</span>
                        </div>
                        <Separator />
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Updated</span>
                          <span>{formatDate(selectedResponse.updatedAt)}</span>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Action Timeline</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {selectedResponse.actions
                            .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                            .map((action, index) => (
                              <div key={action.id} className="flex items-start gap-3">
                                <div className={`w-2 h-2 mt-2 rounded-full ${
                                  action.status === "Completed" ? "bg-green-500" :
                                  action.status === "In Progress" ? "bg-blue-500" :
                                  new Date(action.dueDate) < new Date() ? "bg-red-500" : "bg-gray-300"
                                }`} />
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium">{action.title}</span>
                                    <span className="text-xs text-muted-foreground">{formatDate(action.dueDate)}</span>
                                  </div>
                                  <div className="flex items-center gap-2 mt-1">
                                    {getActionStatusBadge(action.status)}
                                    {action.completedDate && (
                                      <span className="text-xs text-muted-foreground">
                                        Completed: {formatDate(action.completedDate)}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => setDialogOpen(false)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setDialogOpen(false);
                  if (selectedResponse) {
                    openEditDialog(selectedResponse);
                  }
                }}>
                  <Edit className="mr-2 h-4 w-4" />
                  Edit Response
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Create/Edit Response Dialog */}
      <Dialog open={createDialogOpen || editDialogOpen} onOpenChange={(open) => {
        if (!open) {
          setCreateDialogOpen(false);
          setEditDialogOpen(false);
          setSelectedResponse(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editDialogOpen ? "Edit Risk Response" : "Create Risk Response"}</DialogTitle>
            <DialogDescription>
              {editDialogOpen ? "Update the risk response details below." : "Define a new risk response strategy and treatment plan."}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="riskId">Risk ID *</Label>
                <Input
                  id="riskId"
                  placeholder="RSK-001"
                  value={formData.riskId}
                  onChange={(e) => setFormData({ ...formData, riskId: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="riskName">Risk Name *</Label>
                <Input
                  id="riskName"
                  placeholder="Enter risk name"
                  value={formData.riskName}
                  onChange={(e) => setFormData({ ...formData, riskName: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="riskSeverity">Risk Severity *</Label>
                <Select value={formData.riskSeverity} onValueChange={(value: RiskSeverity) => setFormData({ ...formData, riskSeverity: value })}>
                  <SelectTrigger id="riskSeverity">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="strategy">Response Strategy *</Label>
                <Select value={formData.strategy} onValueChange={(value: ResponseStrategy) => setFormData({ ...formData, strategy: value })}>
                  <SelectTrigger id="strategy">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mitigate">Mitigate</SelectItem>
                    <SelectItem value="Transfer">Transfer</SelectItem>
                    <SelectItem value="Accept">Accept</SelectItem>
                    <SelectItem value="Avoid">Avoid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Select value={formData.status} onValueChange={(value: RiskResponse["status"]) => setFormData({ ...formData, status: value })}>
                <SelectTrigger id="status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Implemented">Implemented</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="rationale">Rationale *</Label>
              <Textarea
                id="rationale"
                placeholder="Explain the reasoning behind this response strategy..."
                value={formData.rationale}
                onChange={(e) => setFormData({ ...formData, rationale: e.target.value })}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="originalRiskScore">Original Risk Score *</Label>
                <Input
                  id="originalRiskScore"
                  type="number"
                  min="0"
                  max="25"
                  placeholder="0"
                  value={formData.originalRiskScore || ""}
                  onChange={(e) => setFormData({ ...formData, originalRiskScore: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentRiskScore">Current Risk Score *</Label>
                <Input
                  id="currentRiskScore"
                  type="number"
                  min="0"
                  max="25"
                  placeholder="0"
                  value={formData.currentRiskScore || ""}
                  onChange={(e) => setFormData({ ...formData, currentRiskScore: parseInt(e.target.value) || 0 })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="targetRiskScore">Target Risk Score *</Label>
                <Input
                  id="targetRiskScore"
                  type="number"
                  min="0"
                  max="25"
                  placeholder="0"
                  value={formData.targetRiskScore || ""}
                  onChange={(e) => setFormData({ ...formData, targetRiskScore: parseInt(e.target.value) || 0 })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="owner">Owner *</Label>
                <Input
                  id="owner"
                  placeholder="John Doe"
                  value={formData.owner}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ownerEmail">Owner Email *</Label>
                <Input
                  id="ownerEmail"
                  type="email"
                  placeholder="john.doe@example.com"
                  value={formData.ownerEmail}
                  onChange={(e) => setFormData({ ...formData, ownerEmail: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="targetDate">Target Date *</Label>
                <Input
                  id="targetDate"
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="budget">Budget (USD)</Label>
                <Input
                  id="budget"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setCreateDialogOpen(false);
                setEditDialogOpen(false);
                setSelectedResponse(null);
                resetForm();
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={editDialogOpen ? handleEditResponse : handleCreateResponse}
              disabled={isSubmitting}
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editDialogOpen ? "Update Response" : "Create Response"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the risk response "{responseToDelete?.riskName}" ({responseToDelete?.responseId}).
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteResponse}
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

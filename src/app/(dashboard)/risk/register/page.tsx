"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import {
  Plus,
  Download,
  Upload,
  Search,
  Filter,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Copy,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  X,
  Calendar,
  User,
  Building2,
  Shield,
  AlertTriangle,
  Target,
  FileText,
  Link2,
  CheckCircle2,
  XCircle,
  RefreshCw,
  AlertCircle,
  Minus,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Loader2,
} from "lucide-react";
import {
  risks as initialRisks,
  riskCategories,
  departments,
  type Risk,
  type RiskSeverity,
  type RiskStatus,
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

// Severity badge component
function SeverityBadge({ severity }: { severity: RiskSeverity }) {
  const config: Record<RiskSeverity, { className: string; icon: React.ElementType }> = {
    Critical: { className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: ShieldX },
    High: { className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400", icon: ShieldAlert },
    Medium: { className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400", icon: Shield },
    Low: { className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: ShieldCheck },
  };
  const { className, icon: Icon } = config[severity];
  return (
    <Badge variant="secondary" className={className}>
      <Icon className="h-3 w-3 mr-1" />
      {severity}
    </Badge>
  );
}

// Status badge component
function StatusBadge({ status }: { status: RiskStatus }) {
  const config: Record<RiskStatus, { className: string; icon: React.ElementType }> = {
    Open: { className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: AlertCircle },
    "In Progress": { className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400", icon: RefreshCw },
    Mitigated: { className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle2 },
    Accepted: { className: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400", icon: Minus },
    Closed: { className: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400", icon: XCircle },
  };
  const { className, icon: Icon } = config[status];
  return (
    <Badge variant="secondary" className={className}>
      <Icon className="h-3 w-3 mr-1" />
      {status}
    </Badge>
  );
}

// Response type badge
function ResponseBadge({ type }: { type: Risk["responseType"] }) {
  const config: Record<Risk["responseType"], { className: string }> = {
    Mitigate: { className: "bg-blue-100 text-blue-800" },
    Transfer: { className: "bg-purple-100 text-purple-800" },
    Accept: { className: "bg-yellow-100 text-yellow-800" },
    Avoid: { className: "bg-red-100 text-red-800" },
  };
  const { className } = config[type];
  return <Badge variant="secondary" className={className}>{type}</Badge>;
}

// Risk score indicator
function RiskScoreIndicator({ score, max = 25 }: { score: number; max?: number }) {
  const percentage = (score / max) * 100;
  let colorClass = "bg-green-500";
  if (percentage >= 80) colorClass = "bg-red-500";
  else if (percentage >= 60) colorClass = "bg-orange-500";
  else if (percentage >= 40) colorClass = "bg-yellow-500";

  return (
    <div className="flex items-center gap-2">
      <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${colorClass}`} style={{ width: `${percentage}%` }} />
      </div>
      <span className="text-sm font-medium w-6">{score}</span>
    </div>
  );
}

type SortField = "riskId" | "name" | "severity" | "status" | "inherentRiskScore" | "residualRiskScore" | "department" | "updatedAt";
type SortDirection = "asc" | "desc";

export default function RiskRegisterPage() {
  // State for data management
  const [risks, setRisks] = useState<Risk[]>(initialRisks);

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<SortField>("riskId");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  const itemsPerPage = 10;

  // Dialog states
  const [selectedRisk, setSelectedRisk] = useState<Risk | null>(null);
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingRisk, setEditingRisk] = useState<Risk | null>(null);
  const [riskToDelete, setRiskToDelete] = useState<Risk | null>(null);

  // Form state
  const [riskForm, setRiskForm] = useState({
    name: "",
    description: "",
    category: "",
    severity: "Medium" as RiskSeverity,
    status: "Open" as RiskStatus,
    owner: "",
    department: "",
  });

  // Get unique categories from risks
  const uniqueCategories = useMemo(() => {
    const categories = new Set(risks.map((r) => r.category));
    return Array.from(categories).sort();
  }, []);

  // Get unique departments from risks
  const uniqueDepartments = useMemo(() => {
    const depts = new Set(risks.map((r) => r.department));
    return Array.from(depts).sort();
  }, []);

  // Filter and sort risks
  const filteredRisks = useMemo(() => {
    let result = [...risks];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (risk) =>
          risk.riskId.toLowerCase().includes(query) ||
          risk.name.toLowerCase().includes(query) ||
          risk.description.toLowerCase().includes(query) ||
          risk.owner.toLowerCase().includes(query)
      );
    }

    // Severity filter
    if (severityFilter !== "all") {
      result = result.filter((risk) => risk.severity === severityFilter);
    }

    // Status filter
    if (statusFilter !== "all") {
      result = result.filter((risk) => risk.status === statusFilter);
    }

    // Category filter
    if (categoryFilter !== "all") {
      result = result.filter((risk) => risk.category === categoryFilter);
    }

    // Department filter
    if (departmentFilter !== "all") {
      result = result.filter((risk) => risk.department === departmentFilter);
    }

    // Sort
    result.sort((a, b) => {
      let aVal: string | number;
      let bVal: string | number;

      switch (sortField) {
        case "riskId":
          aVal = a.riskId;
          bVal = b.riskId;
          break;
        case "name":
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
          break;
        case "severity":
          const severityOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 };
          aVal = severityOrder[a.severity];
          bVal = severityOrder[b.severity];
          break;
        case "status":
          aVal = a.status;
          bVal = b.status;
          break;
        case "inherentRiskScore":
          aVal = a.inherentRiskScore;
          bVal = b.inherentRiskScore;
          break;
        case "residualRiskScore":
          aVal = a.residualRiskScore;
          bVal = b.residualRiskScore;
          break;
        case "department":
          aVal = a.department.toLowerCase();
          bVal = b.department.toLowerCase();
          break;
        case "updatedAt":
          aVal = new Date(a.updatedAt).getTime();
          bVal = new Date(b.updatedAt).getTime();
          break;
        default:
          aVal = a.riskId;
          bVal = b.riskId;
      }

      if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [searchQuery, severityFilter, statusFilter, categoryFilter, departmentFilter, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredRisks.length / itemsPerPage);
  const paginatedRisks = filteredRisks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Handle sort
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Sort icon
  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="h-4 w-4 ml-1 opacity-50" />;
    return sortDirection === "asc" ? (
      <ArrowUp className="h-4 w-4 ml-1" />
    ) : (
      <ArrowDown className="h-4 w-4 ml-1" />
    );
  };

  // Clear filters
  const clearFilters = () => {
    setSearchQuery("");
    setSeverityFilter("all");
    setStatusFilter("all");
    setCategoryFilter("all");
    setDepartmentFilter("all");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchQuery || severityFilter !== "all" || statusFilter !== "all" || categoryFilter !== "all" || departmentFilter !== "all";

  // ===== CRUD HANDLERS =====
  const handleCreateRisk = () => {
    setRiskForm({
      name: "",
      description: "",
      category: "",
      severity: "Medium",
      status: "Open",
      owner: "",
      department: "",
    });
    setShowCreateDialog(true);
  };

  const handleSaveNewRisk = async () => {
    if (!riskForm.name || !riskForm.description || !riskForm.category || !riskForm.owner || !riskForm.department) {
      toast.error("Please fill in all required fields");
      return;
    }
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const newRisk: Risk = {
        id: `risk-${Date.now()}`,
        riskId: `RSK-${String(risks.length + 1).padStart(3, "0")}`,
        name: riskForm.name,
        description: riskForm.description,
        category: riskForm.category,
        categoryCode: riskForm.category.substring(0, 3).toUpperCase(),
        type: "Operational",
        severity: riskForm.severity,
        likelihood: 3,
        impact: 3,
        inherentRiskScore: 9,
        residualRiskScore: 6,
        status: riskForm.status,
        responseType: "Mitigate",
        owner: riskForm.owner,
        ownerEmail: `${riskForm.owner.toLowerCase().replace(" ", ".")}@company.com`,
        department: riskForm.department,
        relatedProcesses: [],
        relatedAssets: [],
        threats: [],
        vulnerabilities: [],
        controls: [],
        dueDate: null,
        lastAssessment: new Date().toISOString().split("T")[0],
        nextAssessment: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setRisks([newRisk, ...risks]);
      setShowCreateDialog(false);
      toast.success(`Risk ${newRisk.riskId} created successfully`);
    } catch (error) {
      toast.error("Failed to create risk");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditRisk = (risk: Risk) => {
    setEditingRisk(risk);
    setRiskForm({
      name: risk.name,
      description: risk.description,
      category: risk.category,
      severity: risk.severity,
      status: risk.status,
      owner: risk.owner,
      department: risk.department,
    });
    setShowEditDialog(true);
  };

  const handleSaveEditRisk = async () => {
    if (!editingRisk) return;
    if (!riskForm.name || !riskForm.description || !riskForm.category || !riskForm.owner || !riskForm.department) {
      toast.error("Please fill in all required fields");
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setRisks(risks.map(r => r.id === editingRisk.id ? {
        ...r,
        name: riskForm.name,
        description: riskForm.description,
        category: riskForm.category,
        categoryCode: riskForm.category.substring(0, 3).toUpperCase(),
        severity: riskForm.severity,
        status: riskForm.status,
        owner: riskForm.owner,
        ownerEmail: `${riskForm.owner.toLowerCase().replace(" ", ".")}@company.com`,
        department: riskForm.department,
        updatedAt: new Date().toISOString(),
      } : r));

      setShowEditDialog(false);
      setEditingRisk(null);
      toast.success(`Risk ${editingRisk.riskId} updated successfully`);
    } catch (error) {
      toast.error("Failed to update risk");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRisk = async () => {
    if (!riskToDelete) return;
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setRisks(risks.filter(r => r.id !== riskToDelete.id));
      setRiskToDelete(null);
      toast.success(`Risk ${riskToDelete.riskId} deleted successfully`);
    } catch (error) {
      toast.error("Failed to delete risk");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Stats
  const stats = {
    total: risks.length,
    critical: risks.filter((r) => r.severity === "Critical").length,
    high: risks.filter((r) => r.severity === "High").length,
    open: risks.filter((r) => r.status === "Open" || r.status === "In Progress").length,
    mitigated: risks.filter((r) => r.status === "Mitigated").length,
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Risk Register" description="Manage and track organizational risks">
        <Button variant="outline">
          <Upload className="mr-2 h-4 w-4" />
          Import
        </Button>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
        <Button onClick={handleCreateRisk}>
          <Plus className="mr-2 h-4 w-4" />
          New Risk
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Risks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card className="border-red-200 dark:border-red-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Critical</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.critical}</div>
          </CardContent>
        </Card>
        <Card className="border-orange-200 dark:border-orange-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">High</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.high}</div>
          </CardContent>
        </Card>
        <Card className="border-blue-200 dark:border-blue-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open/In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{stats.open}</div>
          </CardContent>
        </Card>
        <Card className="border-green-200 dark:border-green-900">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Mitigated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.mitigated}</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by ID, name, description, or owner..."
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
                      {[severityFilter !== "all", statusFilter !== "all", categoryFilter !== "all", departmentFilter !== "all"].filter(Boolean).length}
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
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4 pt-4 border-t">
                <div className="space-y-2">
                  <Label>Severity</Label>
                  <Select value={severityFilter} onValueChange={(v) => { setSeverityFilter(v); setCurrentPage(1); }}>
                    <SelectTrigger>
                      <SelectValue placeholder="All severities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severities</SelectItem>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Status</Label>
                  <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setCurrentPage(1); }}>
                    <SelectTrigger>
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="Open">Open</SelectItem>
                      <SelectItem value="In Progress">In Progress</SelectItem>
                      <SelectItem value="Mitigated">Mitigated</SelectItem>
                      <SelectItem value="Accepted">Accepted</SelectItem>
                      <SelectItem value="Closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={categoryFilter} onValueChange={(v) => { setCategoryFilter(v); setCurrentPage(1); }}>
                    <SelectTrigger>
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      {uniqueCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select value={departmentFilter} onValueChange={(v) => { setDepartmentFilter(v); setCurrentPage(1); }}>
                    <SelectTrigger>
                      <SelectValue placeholder="All departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      {uniqueDepartments.map((dept) => (
                        <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                      ))}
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
          Showing {paginatedRisks.length} of {filteredRisks.length} risks
          {hasActiveFilters && ` (filtered from ${risks.length} total)`}
        </p>
      </div>

      {/* Risk Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">
                    <Button variant="ghost" size="sm" className="h-8 -ml-3" onClick={() => handleSort("riskId")}>
                      Risk ID
                      <SortIcon field="riskId" />
                    </Button>
                  </TableHead>
                  <TableHead className="min-w-[250px]">
                    <Button variant="ghost" size="sm" className="h-8 -ml-3" onClick={() => handleSort("name")}>
                      Name
                      <SortIcon field="name" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" className="h-8 -ml-3" onClick={() => handleSort("severity")}>
                      Severity
                      <SortIcon field="severity" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" className="h-8 -ml-3" onClick={() => handleSort("status")}>
                      Status
                      <SortIcon field="status" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" className="h-8 -ml-3" onClick={() => handleSort("inherentRiskScore")}>
                      Inherent
                      <SortIcon field="inherentRiskScore" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" className="h-8 -ml-3" onClick={() => handleSort("residualRiskScore")}>
                      Residual
                      <SortIcon field="residualRiskScore" />
                    </Button>
                  </TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" className="h-8 -ml-3" onClick={() => handleSort("department")}>
                      Department
                      <SortIcon field="department" />
                    </Button>
                  </TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>
                    <Button variant="ghost" size="sm" className="h-8 -ml-3" onClick={() => handleSort("updatedAt")}>
                      Updated
                      <SortIcon field="updatedAt" />
                    </Button>
                  </TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedRisks.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="h-32 text-center text-muted-foreground">
                      {hasActiveFilters ? "No risks match your filters" : "No risks found"}
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedRisks.map((risk) => (
                    <TableRow key={risk.id} className="cursor-pointer hover:bg-muted/50" onClick={() => setSelectedRisk(risk)}>
                      <TableCell className="font-mono text-sm">{risk.riskId}</TableCell>
                      <TableCell>
                        <div className="font-medium">{risk.name}</div>
                        <div className="text-xs text-muted-foreground truncate max-w-[300px]">
                          {risk.category}
                        </div>
                      </TableCell>
                      <TableCell>
                        <SeverityBadge severity={risk.severity} />
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={risk.status} />
                      </TableCell>
                      <TableCell>
                        <RiskScoreIndicator score={risk.inherentRiskScore} />
                      </TableCell>
                      <TableCell>
                        <RiskScoreIndicator score={risk.residualRiskScore} />
                      </TableCell>
                      <TableCell className="text-sm">{risk.department}</TableCell>
                      <TableCell className="text-sm">{risk.owner}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(risk.updatedAt)}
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
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedRisk(risk); }}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); handleEditRisk(risk); }}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Risk
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                              <Copy className="h-4 w-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600" onClick={(e) => { e.stopPropagation(); setRiskToDelete(risk); }}>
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
                <div className="flex items-center gap-1">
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
                        className="w-8"
                        onClick={() => setCurrentPage(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                </div>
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

      {/* Risk Detail Dialog */}
      <Dialog open={!!selectedRisk} onOpenChange={(open) => !open && setSelectedRisk(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedRisk && (
            <>
              <DialogHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <DialogTitle className="text-xl">{selectedRisk.name}</DialogTitle>
                    <DialogDescription className="flex items-center gap-2 mt-1">
                      <span className="font-mono">{selectedRisk.riskId}</span>
                      <span>|</span>
                      <span>{selectedRisk.category}</span>
                    </DialogDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <SeverityBadge severity={selectedRisk.severity} />
                    <StatusBadge status={selectedRisk.status} />
                  </div>
                </div>
              </DialogHeader>

              <Tabs defaultValue="details" className="mt-4">
                <TabsList>
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="assessment">Assessment</TabsTrigger>
                  <TabsTrigger value="response">Response</TabsTrigger>
                  <TabsTrigger value="related">Related Items</TabsTrigger>
                </TabsList>

                <TabsContent value="details" className="space-y-6 mt-4">
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Description</h4>
                    <p className="text-sm">{selectedRisk.description}</p>
                  </div>

                  <Separator />

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Department</p>
                          <p className="text-sm font-medium">{selectedRisk.department}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Owner</p>
                          <p className="text-sm font-medium">{selectedRisk.owner}</p>
                          <p className="text-xs text-muted-foreground">{selectedRisk.ownerEmail}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Target className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Risk Type</p>
                          <p className="text-sm font-medium">{selectedRisk.type}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Created</p>
                          <p className="text-sm font-medium">{formatDate(selectedRisk.createdAt)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-xs text-muted-foreground">Last Updated</p>
                          <p className="text-sm font-medium">{formatDate(selectedRisk.updatedAt)}</p>
                        </div>
                      </div>
                      {selectedRisk.dueDate && (
                        <div className="flex items-center gap-3">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-xs text-muted-foreground">Due Date</p>
                            <p className="text-sm font-medium">{formatDate(selectedRisk.dueDate)}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="assessment" className="space-y-6 mt-4">
                  <div className="grid gap-6 md:grid-cols-2">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Inherent Risk</CardTitle>
                        <CardDescription>Before controls</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Likelihood</span>
                            <Badge variant="outline">{selectedRisk.likelihood} / 5</Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Impact</span>
                            <Badge variant="outline">{selectedRisk.impact} / 5</Badge>
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Risk Score</span>
                            <div className="text-2xl font-bold">{selectedRisk.inherentRiskScore}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Residual Risk</CardTitle>
                        <CardDescription>After controls</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-muted-foreground">Risk Reduction</span>
                            <Badge variant="secondary" className="bg-green-100 text-green-800">
                              {Math.round(((selectedRisk.inherentRiskScore - selectedRisk.residualRiskScore) / selectedRisk.inherentRiskScore) * 100)}%
                            </Badge>
                          </div>
                          <Separator />
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Risk Score</span>
                            <div className="text-2xl font-bold text-green-600">{selectedRisk.residualRiskScore}</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Last Assessment</p>
                        <p className="text-sm font-medium">{formatDate(selectedRisk.lastAssessment)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-xs text-muted-foreground">Next Assessment</p>
                        <p className="text-sm font-medium">{formatDate(selectedRisk.nextAssessment)}</p>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="response" className="space-y-6 mt-4">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Response Type</p>
                      <ResponseBadge type={selectedRisk.responseType} />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Status</p>
                      <StatusBadge status={selectedRisk.status} />
                    </div>
                  </div>

                  {selectedRisk.controls.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-3">Controls ({selectedRisk.controls.length})</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedRisk.controls.map((control, index) => (
                          <Badge key={index} variant="outline">
                            <Shield className="h-3 w-3 mr-1" />
                            {control}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="related" className="space-y-6 mt-4">
                  {selectedRisk.relatedProcesses.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-3">Related Processes ({selectedRisk.relatedProcesses.length})</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedRisk.relatedProcesses.map((process, index) => (
                          <Badge key={index} variant="secondary">
                            <Link2 className="h-3 w-3 mr-1" />
                            {process}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedRisk.relatedAssets.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-3">Related Assets ({selectedRisk.relatedAssets.length})</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedRisk.relatedAssets.map((asset, index) => (
                          <Badge key={index} variant="secondary">
                            <FileText className="h-3 w-3 mr-1" />
                            {asset}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedRisk.threats.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-3">Threats ({selectedRisk.threats.length})</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedRisk.threats.map((threat, index) => (
                          <Badge key={index} variant="secondary" className="bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-400">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            {threat}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedRisk.vulnerabilities.length > 0 && (
                    <div>
                      <h4 className="text-sm font-medium mb-3">Vulnerabilities ({selectedRisk.vulnerabilities.length})</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedRisk.vulnerabilities.map((vuln, index) => (
                          <Badge key={index} variant="secondary" className="bg-orange-50 text-orange-800 dark:bg-orange-900/20 dark:text-orange-400">
                            <ShieldAlert className="h-3 w-3 mr-1" />
                            {vuln}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedRisk.relatedProcesses.length === 0 &&
                    selectedRisk.relatedAssets.length === 0 &&
                    selectedRisk.threats.length === 0 &&
                    selectedRisk.vulnerabilities.length === 0 && (
                      <p className="text-sm text-muted-foreground text-center py-8">
                        No related items found
                      </p>
                    )}
                </TabsContent>
              </Tabs>

              <Separator className="my-4" />

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setSelectedRisk(null)}>
                  Close
                </Button>
                <Button onClick={() => { const risk = selectedRisk; setSelectedRisk(null); if (risk) handleEditRisk(risk); }}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Risk
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Risk Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create New Risk</DialogTitle>
            <DialogDescription>Add a new risk to the risk register</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="create-name">Risk Name *</Label>
              <Input
                id="create-name"
                placeholder="Enter risk name"
                value={riskForm.name}
                onChange={(e) => setRiskForm({ ...riskForm, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="create-description">Description *</Label>
              <Textarea
                id="create-description"
                placeholder="Describe the risk in detail"
                value={riskForm.description}
                onChange={(e) => setRiskForm({ ...riskForm, description: e.target.value })}
                rows={4}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="create-category">Category *</Label>
                <Select value={riskForm.category} onValueChange={(v) => setRiskForm({ ...riskForm, category: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {uniqueCategories.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="create-severity">Severity *</Label>
                <Select value={riskForm.severity} onValueChange={(v) => setRiskForm({ ...riskForm, severity: v as RiskSeverity })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="create-status">Status *</Label>
                <Select value={riskForm.status} onValueChange={(v) => setRiskForm({ ...riskForm, status: v as RiskStatus })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Mitigated">Mitigated</SelectItem>
                    <SelectItem value="Accepted">Accepted</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="create-owner">Owner *</Label>
                <Input
                  id="create-owner"
                  placeholder="Risk owner name"
                  value={riskForm.owner}
                  onChange={(e) => setRiskForm({ ...riskForm, owner: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="create-department">Department *</Label>
              <Select value={riskForm.department} onValueChange={(v) => setRiskForm({ ...riskForm, department: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {uniqueDepartments.map((dept) => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowCreateDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveNewRisk} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Risk
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Risk Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Risk</DialogTitle>
            <DialogDescription>Update risk information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Risk Name *</Label>
              <Input
                id="edit-name"
                placeholder="Enter risk name"
                value={riskForm.name}
                onChange={(e) => setRiskForm({ ...riskForm, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">Description *</Label>
              <Textarea
                id="edit-description"
                placeholder="Describe the risk in detail"
                value={riskForm.description}
                onChange={(e) => setRiskForm({ ...riskForm, description: e.target.value })}
                rows={4}
              />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category *</Label>
                <Select value={riskForm.category} onValueChange={(v) => setRiskForm({ ...riskForm, category: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {uniqueCategories.map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-severity">Severity *</Label>
                <Select value={riskForm.severity} onValueChange={(v) => setRiskForm({ ...riskForm, severity: v as RiskSeverity })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select severity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">Status *</Label>
                <Select value={riskForm.status} onValueChange={(v) => setRiskForm({ ...riskForm, status: v as RiskStatus })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Open">Open</SelectItem>
                    <SelectItem value="In Progress">In Progress</SelectItem>
                    <SelectItem value="Mitigated">Mitigated</SelectItem>
                    <SelectItem value="Accepted">Accepted</SelectItem>
                    <SelectItem value="Closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-owner">Owner *</Label>
                <Input
                  id="edit-owner"
                  placeholder="Risk owner name"
                  value={riskForm.owner}
                  onChange={(e) => setRiskForm({ ...riskForm, owner: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-department">Department *</Label>
              <Select value={riskForm.department} onValueChange={(v) => setRiskForm({ ...riskForm, department: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {uniqueDepartments.map((dept) => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveEditRisk} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Risk Confirmation */}
      <AlertDialog open={!!riskToDelete} onOpenChange={() => setRiskToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Risk</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete risk &quot;{riskToDelete?.name}&quot; ({riskToDelete?.riskId})? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteRisk} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import {
  Plus,
  Search,
  TrendingUp,
  TrendingDown,
  Minus,
  Target,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Activity,
  BarChart3,
  Calendar,
  Clock,
  User,
  Database,
  Calculator,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  RefreshCw,
  Filter,
  Loader2,
  Pencil,
  Trash2,
} from "lucide-react";
import {
  kpis as initialKpis,
  kpiCategories,
  getKPIStats,
  getKPIsByCategory,
  type KPI,
  type KPICategory,
} from "@/lib/dummy-data";

// Status badge component
function KPIStatusBadge({ status }: { status: KPI["status"] }) {
  const styles = {
    "On Track": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
    "At Risk": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    "Off Track": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    "Not Measured": "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  };

  const icons = {
    "On Track": <CheckCircle2 className="h-3 w-3 mr-1" />,
    "At Risk": <AlertTriangle className="h-3 w-3 mr-1" />,
    "Off Track": <XCircle className="h-3 w-3 mr-1" />,
    "Not Measured": <Minus className="h-3 w-3 mr-1" />,
  };

  return (
    <Badge variant="outline" className={styles[status]}>
      {icons[status]}
      {status}
    </Badge>
  );
}

// Trend badge component
function TrendBadge({ trend, isPositive }: { trend: KPI["trend"]; isPositive: boolean }) {
  if (trend === "stable") {
    return (
      <Badge variant="outline" className="bg-gray-100 text-gray-800">
        <Minus className="h-3 w-3 mr-1" />
        Stable
      </Badge>
    );
  }

  const isGoodTrend = (trend === "up" && isPositive) || (trend === "down" && isPositive);

  return (
    <Badge
      variant="outline"
      className={
        isGoodTrend
          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
          : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      }
    >
      {trend === "up" ? (
        <TrendingUp className="h-3 w-3 mr-1" />
      ) : (
        <TrendingDown className="h-3 w-3 mr-1" />
      )}
      {trend === "up" ? "Improving" : "Declining"}
    </Badge>
  );
}

// Category badge component
function CategoryBadge({ category }: { category: KPICategory }) {
  const styles: Record<KPICategory, string> = {
    Compliance: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    Risk: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    Security: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300",
    Audit: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    Policy: "bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-300",
    Incident: "bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300",
    Training: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300",
    Vendor: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-300",
  };

  return (
    <Badge variant="outline" className={styles[category]}>
      {category}
    </Badge>
  );
}

// KPI Card component
function KPICard({
  kpi,
  onClick,
}: {
  kpi: KPI;
  onClick: () => void;
}) {
  const progressPercent = Math.min((kpi.currentValue / kpi.targetValue) * 100, 100);
  const changePercent = ((kpi.currentValue - kpi.previousValue) / kpi.previousValue) * 100;
  const isImproving = kpi.trendIsPositive;

  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-sm font-medium">{kpi.name}</CardTitle>
            <CardDescription className="text-xs">{kpi.kpiId}</CardDescription>
          </div>
          <KPIStatusBadge status={kpi.status} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Current Value */}
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">
              {kpi.type === "Percentage" || kpi.type === "Days"
                ? kpi.currentValue.toFixed(kpi.type === "Days" ? 1 : 0)
                : kpi.currentValue}
            </span>
            <span className="text-sm text-muted-foreground">{kpi.unit}</span>
            <div
              className={`flex items-center text-xs ${
                isImproving ? "text-green-600" : "text-red-600"
              }`}
            >
              {changePercent >= 0 ? (
                <ArrowUpRight className="h-3 w-3" />
              ) : (
                <ArrowDownRight className="h-3 w-3" />
              )}
              {Math.abs(changePercent).toFixed(1)}%
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Progress to target</span>
              <span>
                {kpi.currentValue} / {kpi.targetValue} {kpi.unit}
              </span>
            </div>
            <Progress
              value={progressPercent}
              className={`h-2 ${
                kpi.status === "On Track"
                  ? "[&>div]:bg-green-500"
                  : kpi.status === "At Risk"
                  ? "[&>div]:bg-yellow-500"
                  : "[&>div]:bg-red-500"
              }`}
            />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t">
            <CategoryBadge category={kpi.category} />
            <span className="text-xs text-muted-foreground">
              Updated {new Date(kpi.lastUpdated).toLocaleDateString()}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Mini Sparkline component (simplified)
function MiniSparkline({ data, trend }: { data: { value: number }[]; trend: "up" | "down" | "stable" }) {
  const max = Math.max(...data.map((d) => d.value));
  const min = Math.min(...data.map((d) => d.value));
  const range = max - min || 1;
  const height = 24;
  const width = 80;
  const points = data.map((d, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((d.value - min) / range) * height;
    return `${x},${y}`;
  }).join(" ");

  return (
    <svg width={width} height={height} className="inline-block">
      <polyline
        points={points}
        fill="none"
        stroke={trend === "up" ? "#22c55e" : trend === "down" ? "#ef4444" : "#6b7280"}
        strokeWidth="2"
      />
    </svg>
  );
}

// KPI Detail Dialog Content
function KPIDetailContent({ kpi }: { kpi: KPI }) {
  return (
    <div className="space-y-6">
      {/* Header Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">
              {kpi.type === "Days" ? kpi.currentValue.toFixed(1) : kpi.currentValue}
            </p>
            <p className="text-xs text-muted-foreground">Current</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">{kpi.targetValue}</p>
            <p className="text-xs text-muted-foreground">Target</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">
              {kpi.type === "Days" ? kpi.previousValue.toFixed(1) : kpi.previousValue}
            </p>
            <p className="text-xs text-muted-foreground">Previous</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold">
              {(((kpi.currentValue - kpi.previousValue) / kpi.previousValue) * 100).toFixed(1)}%
            </p>
            <p className="text-xs text-muted-foreground">Change</p>
          </CardContent>
        </Card>
      </div>

      {/* Status and Trend */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Status:</span>
          <KPIStatusBadge status={kpi.status} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Trend:</span>
          <TrendBadge trend={kpi.trend} isPositive={kpi.trendIsPositive} />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Category:</span>
          <CategoryBadge category={kpi.category} />
        </div>
      </div>

      {/* Description */}
      <div>
        <h4 className="text-sm font-medium mb-2">Description</h4>
        <p className="text-sm text-muted-foreground">{kpi.description}</p>
      </div>

      {/* Thresholds */}
      <div>
        <h4 className="text-sm font-medium mb-3">Thresholds</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-sm">Target: {kpi.thresholds.target} {kpi.unit}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-sm">Warning: {kpi.thresholds.warning} {kpi.unit}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-sm">Critical: {kpi.thresholds.critical} {kpi.unit}</span>
          </div>
        </div>
      </div>

      {/* Historical Data */}
      <div>
        <h4 className="text-sm font-medium mb-3">Historical Trend</h4>
        <div className="border rounded-lg p-4">
          <div className="flex items-end justify-between h-32 gap-2">
            {kpi.history.map((point, index) => {
              const max = Math.max(...kpi.history.map((h) => h.value));
              const heightPercent = (point.value / max) * 100;
              return (
                <div key={index} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-xs text-muted-foreground">
                    {point.value}
                  </span>
                  <div
                    className={`w-full rounded-t ${
                      kpi.status === "On Track"
                        ? "bg-green-500"
                        : kpi.status === "At Risk"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                    style={{ height: `${heightPercent}%`, minHeight: "4px" }}
                  />
                  <span className="text-xs text-muted-foreground">
                    {new Date(point.date).toLocaleDateString("en-US", { month: "short" })}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Owner:</span>
            <span>{kpi.owner}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Frequency:</span>
            <span>{kpi.frequency}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Database className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Data Source:</span>
            <span>{kpi.dataSource}</span>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Last Updated:</span>
            <span>{new Date(kpi.lastUpdated).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <RefreshCw className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Next Update:</span>
            <span>{new Date(kpi.nextUpdate).toLocaleDateString()}</span>
          </div>
          {kpi.frameworkName && (
            <div className="flex items-center gap-2 text-sm">
              <Target className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Framework:</span>
              <span>{kpi.frameworkName}</span>
            </div>
          )}
        </div>
      </div>

      {/* Formula */}
      {kpi.formula && (
        <div>
          <h4 className="text-sm font-medium mb-2">Calculation Formula</h4>
          <div className="bg-muted p-3 rounded-lg flex items-center gap-2">
            <Calculator className="h-4 w-4 text-muted-foreground" />
            <code className="text-sm">{kpi.formula}</code>
          </div>
        </div>
      )}
    </div>
  );
}

// Form data interface
interface KPIFormData {
  kpiId: string;
  name: string;
  description: string;
  category: KPICategory;
  type: "Percentage" | "Count" | "Score" | "Ratio" | "Currency" | "Days";
  targetValue: string;
  warningThreshold: string;
  criticalThreshold: string;
  frequency: "Daily" | "Weekly" | "Monthly" | "Quarterly" | "Annual";
  owner: string;
  dataSource: string;
  formula: string;
}

export default function KPIPage() {
  // State for KPI data
  const [kpis, setKpis] = useState<KPI[]>(initialKpis);

  // UI state
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedKPI, setSelectedKPI] = useState<KPI | null>(null);

  // Dialog state
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [editingKPI, setEditingKPI] = useState<KPI | null>(null);
  const [deletingKPI, setDeletingKPI] = useState<KPI | null>(null);

  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form data state
  const [formData, setFormData] = useState<KPIFormData>({
    kpiId: "",
    name: "",
    description: "",
    category: "Compliance",
    type: "Percentage",
    targetValue: "",
    warningThreshold: "",
    criticalThreshold: "",
    frequency: "Monthly",
    owner: "",
    dataSource: "",
    formula: "",
  });

  // Calculate stats from current KPI data
  const stats = {
    total: kpis.length,
    onTrack: kpis.filter(k => k.status === "On Track").length,
    atRisk: kpis.filter(k => k.status === "At Risk").length,
    offTrack: kpis.filter(k => k.status === "Off Track").length,
    improving: kpis.filter(k => k.trend === "up" && k.trendIsPositive).length,
  };

  // Filter KPIs
  const filteredKPIs = kpis.filter((kpi) => {
    const matchesSearch =
      search === "" ||
      kpi.name.toLowerCase().includes(search.toLowerCase()) ||
      kpi.kpiId.toLowerCase().includes(search.toLowerCase()) ||
      kpi.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "all" || kpi.category === categoryFilter;

    const matchesStatus = statusFilter === "all" || kpi.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Group KPIs by category
  const kpisByCategory = kpiCategories.reduce((acc, category) => {
    acc[category] = kpis.filter((k) => k.category === category);
    return acc;
  }, {} as Record<KPICategory, KPI[]>);

  // Reset form
  const resetForm = () => {
    setFormData({
      kpiId: "",
      name: "",
      description: "",
      category: "Compliance",
      type: "Percentage",
      targetValue: "",
      warningThreshold: "",
      criticalThreshold: "",
      frequency: "Monthly",
      owner: "",
      dataSource: "",
      formula: "",
    });
  };

  // Populate form for editing
  const populateFormForEdit = (kpi: KPI) => {
    setFormData({
      kpiId: kpi.kpiId,
      name: kpi.name,
      description: kpi.description,
      category: kpi.category,
      type: kpi.type,
      targetValue: kpi.targetValue.toString(),
      warningThreshold: kpi.thresholds.warning.toString(),
      criticalThreshold: kpi.thresholds.critical.toString(),
      frequency: kpi.frequency,
      owner: kpi.owner,
      dataSource: kpi.dataSource,
      formula: kpi.formula || "",
    });
  };

  // Handle create KPI
  const handleCreate = async () => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      const targetValue = parseFloat(formData.targetValue);
      const warningValue = parseFloat(formData.warningThreshold);
      const criticalValue = parseFloat(formData.criticalThreshold);

      // Determine unit based on type
      const unitMap = {
        Percentage: "%",
        Count: "items",
        Score: "pts",
        Ratio: "",
        Currency: "$",
        Days: "days",
      };

      const newKPI: KPI = {
        id: `kpi-${Date.now()}`,
        kpiId: formData.kpiId,
        name: formData.name,
        description: formData.description,
        category: formData.category,
        type: formData.type,
        currentValue: 0,
        targetValue: targetValue,
        previousValue: 0,
        unit: unitMap[formData.type],
        trend: "stable",
        trendIsPositive: true,
        status: "Not Measured",
        owner: formData.owner,
        frequency: formData.frequency,
        lastUpdated: new Date().toISOString().split('T')[0],
        nextUpdate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        frameworkId: null,
        frameworkName: null,
        dataSource: formData.dataSource,
        formula: formData.formula || null,
        history: [
          { date: new Date().toISOString().split('T')[0], value: 0 }
        ],
        thresholds: {
          target: targetValue,
          warning: warningValue,
          critical: criticalValue,
        },
        createdAt: new Date().toISOString(),
      };

      setKpis([...kpis, newKPI]);
      toast.success("KPI created successfully", {
        description: `${formData.name} has been added to the system.`,
      });
      setIsAddDialogOpen(false);
      resetForm();
    } catch (error) {
      toast.error("Failed to create KPI", {
        description: "An error occurred while creating the KPI. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle update KPI
  const handleUpdate = async () => {
    if (!editingKPI) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      const targetValue = parseFloat(formData.targetValue);
      const warningValue = parseFloat(formData.warningThreshold);
      const criticalValue = parseFloat(formData.criticalThreshold);

      const updatedKPI: KPI = {
        ...editingKPI,
        kpiId: formData.kpiId,
        name: formData.name,
        description: formData.description,
        category: formData.category,
        type: formData.type,
        targetValue: targetValue,
        owner: formData.owner,
        frequency: formData.frequency,
        dataSource: formData.dataSource,
        formula: formData.formula || null,
        thresholds: {
          target: targetValue,
          warning: warningValue,
          critical: criticalValue,
        },
      };

      setKpis(kpis.map(kpi => kpi.id === editingKPI.id ? updatedKPI : kpi));
      toast.success("KPI updated successfully", {
        description: `${formData.name} has been updated.`,
      });
      setIsEditDialogOpen(false);
      setEditingKPI(null);
      resetForm();
    } catch (error) {
      toast.error("Failed to update KPI", {
        description: "An error occurred while updating the KPI. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete KPI
  const handleDelete = async () => {
    if (!deletingKPI) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      setKpis(kpis.filter(kpi => kpi.id !== deletingKPI.id));
      toast.success("KPI deleted successfully", {
        description: `${deletingKPI.name} has been removed from the system.`,
      });
      setIsDeleteDialogOpen(false);
      setDeletingKPI(null);
    } catch (error) {
      toast.error("Failed to delete KPI", {
        description: "An error occurred while deleting the KPI. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open edit dialog
  const openEditDialog = (kpi: KPI) => {
    setEditingKPI(kpi);
    populateFormForEdit(kpi);
    setIsEditDialogOpen(true);
  };

  // Open delete dialog
  const openDeleteDialog = (kpi: KPI) => {
    setDeletingKPI(kpi);
    setIsDeleteDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Key Performance Indicators"
        description="Track and monitor compliance and security KPIs"
      >
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add KPI
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total KPIs</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">Across all categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Track</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.onTrack}</div>
            <p className="text-xs text-muted-foreground">Meeting targets</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">At Risk</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.atRisk}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Off Track</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.offTrack}</div>
            <p className="text-xs text-muted-foreground">Below threshold</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Improving</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.improving}</div>
            <p className="text-xs text-muted-foreground">Positive trend</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="by-category">By Category</TabsTrigger>
          <TabsTrigger value="all">All KPIs</TabsTrigger>
        </TabsList>

        {/* Dashboard Tab */}
        <TabsContent value="dashboard" className="space-y-4">
          {/* Filters */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search KPIs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {kpiCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="On Track">On Track</SelectItem>
                <SelectItem value="At Risk">At Risk</SelectItem>
                <SelectItem value="Off Track">Off Track</SelectItem>
                <SelectItem value="Not Measured">Not Measured</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* KPI Cards Grid */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredKPIs.map((kpi) => (
              <KPICard
                key={kpi.id}
                kpi={kpi}
                onClick={() => setSelectedKPI(kpi)}
              />
            ))}
          </div>

          {filteredKPIs.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No KPIs found matching your filters.
            </div>
          )}
        </TabsContent>

        {/* By Category Tab */}
        <TabsContent value="by-category" className="space-y-6">
          {kpiCategories.map((category) => {
            const categoryKpis = kpisByCategory[category];
            if (categoryKpis.length === 0) return null;

            const onTrack = categoryKpis.filter((k) => k.status === "On Track").length;
            const atRisk = categoryKpis.filter((k) => k.status === "At Risk").length;
            const offTrack = categoryKpis.filter((k) => k.status === "Off Track").length;

            return (
              <Card key={category}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CategoryBadge category={category} />
                      <CardTitle className="text-lg">{category} KPIs</CardTitle>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span className="text-green-600">{onTrack} On Track</span>
                      <span className="text-yellow-600">{atRisk} At Risk</span>
                      <span className="text-red-600">{offTrack} Off Track</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>KPI</TableHead>
                        <TableHead>Current</TableHead>
                        <TableHead>Target</TableHead>
                        <TableHead>Progress</TableHead>
                        <TableHead>Trend</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[80px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {categoryKpis.map((kpi) => {
                        const progressPercent = Math.min(
                          (kpi.currentValue / kpi.targetValue) * 100,
                          100
                        );
                        return (
                          <TableRow key={kpi.id}>
                            <TableCell>
                              <div>
                                <p className="font-medium">{kpi.name}</p>
                                <p className="text-xs text-muted-foreground">
                                  {kpi.kpiId}
                                </p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <span className="font-medium">
                                {kpi.type === "Days"
                                  ? kpi.currentValue.toFixed(1)
                                  : kpi.currentValue}
                              </span>
                              <span className="text-muted-foreground ml-1">
                                {kpi.unit}
                              </span>
                            </TableCell>
                            <TableCell>
                              {kpi.targetValue} {kpi.unit}
                            </TableCell>
                            <TableCell className="w-[150px]">
                              <div className="space-y-1">
                                <Progress
                                  value={progressPercent}
                                  className={`h-2 ${
                                    kpi.status === "On Track"
                                      ? "[&>div]:bg-green-500"
                                      : kpi.status === "At Risk"
                                      ? "[&>div]:bg-yellow-500"
                                      : "[&>div]:bg-red-500"
                                  }`}
                                />
                                <p className="text-xs text-muted-foreground">
                                  {progressPercent.toFixed(0)}%
                                </p>
                              </div>
                            </TableCell>
                            <TableCell>
                              <MiniSparkline
                                data={kpi.history}
                                trend={kpi.trend}
                              />
                            </TableCell>
                            <TableCell>
                              <KPIStatusBadge status={kpi.status} />
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setSelectedKPI(kpi)}
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => openEditDialog(kpi)}
                                >
                                  <Pencil className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => openDeleteDialog(kpi)}
                                >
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
            );
          })}
        </TabsContent>

        {/* All KPIs Tab */}
        <TabsContent value="all" className="space-y-4">
          {/* Filters */}
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search KPIs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {kpiCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="On Track">On Track</SelectItem>
                <SelectItem value="At Risk">At Risk</SelectItem>
                <SelectItem value="Off Track">Off Track</SelectItem>
                <SelectItem value="Not Measured">Not Measured</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Table View */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>KPI ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Current</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead>Trend</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Last Updated</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredKPIs.map((kpi) => (
                    <TableRow key={kpi.id}>
                      <TableCell className="font-mono text-sm">
                        {kpi.kpiId}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{kpi.name}</p>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            {kpi.description}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <CategoryBadge category={kpi.category} />
                      </TableCell>
                      <TableCell>
                        <span className="font-medium">
                          {kpi.type === "Days"
                            ? kpi.currentValue.toFixed(1)
                            : kpi.currentValue}
                        </span>
                        <span className="text-muted-foreground ml-1">{kpi.unit}</span>
                      </TableCell>
                      <TableCell>
                        {kpi.targetValue} {kpi.unit}
                      </TableCell>
                      <TableCell>
                        <TrendBadge trend={kpi.trend} isPositive={kpi.trendIsPositive} />
                      </TableCell>
                      <TableCell>
                        <KPIStatusBadge status={kpi.status} />
                      </TableCell>
                      <TableCell className="text-sm">
                        {kpi.owner.split(" - ")[0]}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(kpi.lastUpdated).toLocaleDateString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedKPI(kpi)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(kpi)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(kpi)}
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

          {filteredKPIs.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No KPIs found matching your filters.
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* KPI Detail Dialog */}
      <Dialog open={!!selectedKPI} onOpenChange={() => setSelectedKPI(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              {selectedKPI?.name}
            </DialogTitle>
            <DialogDescription>{selectedKPI?.kpiId}</DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[calc(90vh-120px)]">
            {selectedKPI && <KPIDetailContent kpi={selectedKPI} />}
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Add KPI Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={(open) => {
        setIsAddDialogOpen(open);
        if (!open) resetForm();
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Add New KPI</DialogTitle>
            <DialogDescription>
              Define a new key performance indicator to track
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[calc(90vh-180px)] pr-4">
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-name">KPI Name</Label>
                  <Input
                    id="add-kpi-name"
                    placeholder="Enter KPI name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-id">KPI ID</Label>
                  <Input
                    id="add-kpi-id"
                    placeholder="KPI-XXX-001"
                    value={formData.kpiId}
                    onChange={(e) => setFormData({ ...formData, kpiId: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="add-kpi-description">Description</Label>
                <Textarea
                  id="add-kpi-description"
                  placeholder="Describe what this KPI measures"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value as KPICategory })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {kpiCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-type">Type</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Percentage">Percentage</SelectItem>
                      <SelectItem value="Count">Count</SelectItem>
                      <SelectItem value="Score">Score</SelectItem>
                      <SelectItem value="Ratio">Ratio</SelectItem>
                      <SelectItem value="Days">Days</SelectItem>
                      <SelectItem value="Currency">Currency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-target">Target Value</Label>
                  <Input
                    id="add-kpi-target"
                    type="number"
                    placeholder="0"
                    value={formData.targetValue}
                    onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-warning">Warning Threshold</Label>
                  <Input
                    id="add-kpi-warning"
                    type="number"
                    placeholder="0"
                    value={formData.warningThreshold}
                    onChange={(e) => setFormData({ ...formData, warningThreshold: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-critical">Critical Threshold</Label>
                  <Input
                    id="add-kpi-critical"
                    type="number"
                    placeholder="0"
                    value={formData.criticalThreshold}
                    onChange={(e) => setFormData({ ...formData, criticalThreshold: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-frequency">Measurement Frequency</Label>
                  <Select
                    value={formData.frequency}
                    onValueChange={(value) => setFormData({ ...formData, frequency: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Daily">Daily</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                      <SelectItem value="Annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-kpi-owner">Owner</Label>
                  <Input
                    id="add-kpi-owner"
                    placeholder="Enter owner name"
                    value={formData.owner}
                    onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="add-kpi-datasource">Data Source</Label>
                <Input
                  id="add-kpi-datasource"
                  placeholder="Where is the data collected from?"
                  value={formData.dataSource}
                  onChange={(e) => setFormData({ ...formData, dataSource: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="add-kpi-formula">Calculation Formula (Optional)</Label>
                <Input
                  id="add-kpi-formula"
                  placeholder="e.g., (A / B) × 100"
                  value={formData.formula}
                  onChange={(e) => setFormData({ ...formData, formula: e.target.value })}
                />
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsAddDialogOpen(false);
                resetForm();
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create KPI
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit KPI Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={(open) => {
        setIsEditDialogOpen(open);
        if (!open) {
          setEditingKPI(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Edit KPI</DialogTitle>
            <DialogDescription>
              Update the key performance indicator details
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[calc(90vh-180px)] pr-4">
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-name">KPI Name</Label>
                  <Input
                    id="edit-kpi-name"
                    placeholder="Enter KPI name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-id">KPI ID</Label>
                  <Input
                    id="edit-kpi-id"
                    placeholder="KPI-XXX-001"
                    value={formData.kpiId}
                    onChange={(e) => setFormData({ ...formData, kpiId: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-kpi-description">Description</Label>
                <Textarea
                  id="edit-kpi-description"
                  placeholder="Describe what this KPI measures"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value as KPICategory })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {kpiCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-type">Type</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) => setFormData({ ...formData, type: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Percentage">Percentage</SelectItem>
                      <SelectItem value="Count">Count</SelectItem>
                      <SelectItem value="Score">Score</SelectItem>
                      <SelectItem value="Ratio">Ratio</SelectItem>
                      <SelectItem value="Days">Days</SelectItem>
                      <SelectItem value="Currency">Currency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-target">Target Value</Label>
                  <Input
                    id="edit-kpi-target"
                    type="number"
                    placeholder="0"
                    value={formData.targetValue}
                    onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-warning">Warning Threshold</Label>
                  <Input
                    id="edit-kpi-warning"
                    type="number"
                    placeholder="0"
                    value={formData.warningThreshold}
                    onChange={(e) => setFormData({ ...formData, warningThreshold: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-critical">Critical Threshold</Label>
                  <Input
                    id="edit-kpi-critical"
                    type="number"
                    placeholder="0"
                    value={formData.criticalThreshold}
                    onChange={(e) => setFormData({ ...formData, criticalThreshold: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-frequency">Measurement Frequency</Label>
                  <Select
                    value={formData.frequency}
                    onValueChange={(value) => setFormData({ ...formData, frequency: value as any })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Daily">Daily</SelectItem>
                      <SelectItem value="Weekly">Weekly</SelectItem>
                      <SelectItem value="Monthly">Monthly</SelectItem>
                      <SelectItem value="Quarterly">Quarterly</SelectItem>
                      <SelectItem value="Annual">Annual</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-kpi-owner">Owner</Label>
                  <Input
                    id="edit-kpi-owner"
                    placeholder="Enter owner name"
                    value={formData.owner}
                    onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-kpi-datasource">Data Source</Label>
                <Input
                  id="edit-kpi-datasource"
                  placeholder="Where is the data collected from?"
                  value={formData.dataSource}
                  onChange={(e) => setFormData({ ...formData, dataSource: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-kpi-formula">Calculation Formula (Optional)</Label>
                <Input
                  id="edit-kpi-formula"
                  placeholder="e.g., (A / B) × 100"
                  value={formData.formula}
                  onChange={(e) => setFormData({ ...formData, formula: e.target.value })}
                />
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsEditDialogOpen(false);
                setEditingKPI(null);
                resetForm();
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update KPI
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete KPI Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the KPI "{deletingKPI?.name}". This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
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

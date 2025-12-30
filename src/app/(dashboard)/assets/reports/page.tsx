"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import {
  Download,
  FileText,
  Calendar,
  Clock,
  Play,
  Pause,
  Eye,
  Edit,
  Trash2,
  Plus,
  LayoutDashboard,
  Shield,
  DollarSign,
  RefreshCw,
  Lock,
  TrendingUp,
  Key,
  GitCompare,
  Star,
  FileSpreadsheet,
  File,
  Loader2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  assetReportTemplates,
  assetScheduledReports,
  assetGeneratedReports,
  assetTrendData,
  assetCostData,
  getAssetReportsStats,
  getAssetStats,
  type AssetReportTemplate,
  type AssetScheduledReport,
  type AssetGeneratedReport,
} from "@/lib/dummy-data";

// Format currency
function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

// Format date
function formatDate(dateString: string | null) {
  if (!dateString) return "Never";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Format short date
function formatShortDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

// Get icon component
function getReportIcon(iconName: string) {
  const icons: Record<string, React.ElementType> = {
    LayoutDashboard: LayoutDashboard,
    Shield: Shield,
    DollarSign: DollarSign,
    RefreshCw: RefreshCw,
    Lock: Lock,
    TrendingUp: TrendingUp,
    Calendar: Calendar,
    GitCompare: GitCompare,
    FileText: FileText,
    Key: Key,
  };
  const Icon = icons[iconName] || FileText;
  return <Icon className="h-5 w-5" />;
}

// Category badge
function CategoryBadge({ category }: { category: AssetReportTemplate["category"] }) {
  const config: Record<string, { label: string; className: string }> = {
    inventory: { label: "Inventory", className: "bg-blue-100 text-blue-800" },
    compliance: { label: "Compliance", className: "bg-purple-100 text-purple-800" },
    financial: { label: "Financial", className: "bg-green-100 text-green-800" },
    lifecycle: { label: "Lifecycle", className: "bg-orange-100 text-orange-800" },
    security: { label: "Security", className: "bg-red-100 text-red-800" },
    custom: { label: "Custom", className: "bg-gray-100 text-gray-800" },
  };
  const { label, className } = config[category];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Type badge
function TypeBadge({ type }: { type: AssetReportTemplate["type"] }) {
  const config: Record<string, { label: string; className: string }> = {
    summary: { label: "Summary", className: "bg-blue-100 text-blue-800" },
    detailed: { label: "Detailed", className: "bg-purple-100 text-purple-800" },
    trend: { label: "Trend", className: "bg-cyan-100 text-cyan-800" },
    comparison: { label: "Comparison", className: "bg-orange-100 text-orange-800" },
    audit: { label: "Audit", className: "bg-gray-100 text-gray-800" },
  };
  const { label, className } = config[type];
  return <Badge variant="outline" className={className}>{label}</Badge>;
}

// Frequency badge
function FrequencyBadge({ frequency }: { frequency: AssetScheduledReport["frequency"] }) {
  const config: Record<string, { label: string; className: string }> = {
    daily: { label: "Daily", className: "bg-red-100 text-red-800" },
    weekly: { label: "Weekly", className: "bg-blue-100 text-blue-800" },
    monthly: { label: "Monthly", className: "bg-green-100 text-green-800" },
    quarterly: { label: "Quarterly", className: "bg-purple-100 text-purple-800" },
  };
  const { label, className } = config[frequency];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Format badge
function FormatBadge({ format }: { format: "pdf" | "excel" | "csv" }) {
  const config: Record<string, { label: string; className: string; icon: React.ElementType }> = {
    pdf: { label: "PDF", className: "bg-red-100 text-red-800", icon: File },
    excel: { label: "Excel", className: "bg-green-100 text-green-800", icon: FileSpreadsheet },
    csv: { label: "CSV", className: "bg-blue-100 text-blue-800", icon: FileText },
  };
  const { label, className, icon: Icon } = config[format];
  return (
    <Badge variant="secondary" className={className}>
      <Icon className="h-3 w-3 mr-1" />
      {label}
    </Badge>
  );
}

// Status badge for generated reports
function StatusBadge({ status }: { status: AssetGeneratedReport["status"] }) {
  const config = {
    completed: { label: "Completed", className: "bg-green-100 text-green-800", icon: CheckCircle2 },
    processing: { label: "Processing", className: "bg-blue-100 text-blue-800", icon: Loader2 },
    failed: { label: "Failed", className: "bg-red-100 text-red-800", icon: XCircle },
  };
  const { label, className, icon: Icon } = config[status];
  return (
    <Badge variant="secondary" className={className}>
      <Icon className={`h-3 w-3 mr-1 ${status === "processing" ? "animate-spin" : ""}`} />
      {label}
    </Badge>
  );
}

export default function AssetReportsPage() {
  const stats = getAssetReportsStats();
  const assetStats = getAssetStats();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTemplate, setSelectedTemplate] = useState<AssetReportTemplate | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportingReportId, setExportingReportId] = useState<string | null>(null);
  const [togglingScheduleId, setTogglingScheduleId] = useState<string | null>(null);
  const [deletingItemId, setDeletingItemId] = useState<string | null>(null);

  // Generate report handler
  const handleGenerateReport = async (template: AssetReportTemplate, format: "pdf" | "excel" | "csv" = "pdf") => {
    setIsGenerating(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Report "${template.name}" generated successfully`, {
        description: `Your ${format.toUpperCase()} report is ready to download`,
      });

      setSelectedTemplate(null);
    } catch (error) {
      toast.error("Failed to generate report", {
        description: "Please try again later",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Export report handler
  const handleExportReport = async (report: AssetGeneratedReport) => {
    setExportingReportId(report.id);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Downloading ${report.name}`, {
        description: `${report.format.toUpperCase()} file (${report.size})`,
      });
    } catch (error) {
      toast.error("Failed to download report", {
        description: "Please try again later",
      });
    } finally {
      setExportingReportId(null);
    }
  };

  // Toggle schedule handler
  const handleToggleSchedule = async (schedule: AssetScheduledReport) => {
    setTogglingScheduleId(schedule.id);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const newStatus = !schedule.enabled;
      toast.success(`Schedule ${newStatus ? "enabled" : "paused"}`, {
        description: `${schedule.name} is now ${newStatus ? "active" : "paused"}`,
      });
    } catch (error) {
      toast.error("Failed to update schedule", {
        description: "Please try again later",
      });
    } finally {
      setTogglingScheduleId(null);
    }
  };

  // Delete schedule handler
  const handleDeleteSchedule = async (schedule: AssetScheduledReport) => {
    setDeletingItemId(schedule.id);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Schedule deleted", {
        description: `${schedule.name} has been removed`,
      });
    } catch (error) {
      toast.error("Failed to delete schedule", {
        description: "Please try again later",
      });
    } finally {
      setDeletingItemId(null);
    }
  };

  // Delete report handler
  const handleDeleteReport = async (report: AssetGeneratedReport) => {
    setDeletingItemId(report.id);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Report deleted", {
        description: `${report.name} has been removed`,
      });
    } catch (error) {
      toast.error("Failed to delete report", {
        description: "Please try again later",
      });
    } finally {
      setDeletingItemId(null);
    }
  };

  // Run schedule now handler
  const handleRunScheduleNow = async (schedule: AssetScheduledReport) => {
    setIsGenerating(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Report generation started", {
        description: `${schedule.name} is being generated`,
      });
    } catch (error) {
      toast.error("Failed to run schedule", {
        description: "Please try again later",
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Filter templates by category
  const filteredTemplates =
    categoryFilter === "all"
      ? assetReportTemplates
      : assetReportTemplates.filter((t) => t.category === categoryFilter);

  // Calculate trend metrics
  const currentMonth = assetTrendData[assetTrendData.length - 1];
  const previousMonth = assetTrendData[assetTrendData.length - 2];
  const assetGrowth = ((currentMonth.totalAssets - previousMonth.totalAssets) / previousMonth.totalAssets) * 100;
  const valueGrowth = ((currentMonth.totalValue - previousMonth.totalValue) / previousMonth.totalValue) * 100;

  // Total costs
  const totalCosts = assetCostData.reduce((sum, c) => sum + c.totalCost, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Asset Reports"
        description="Generate, schedule, and manage asset reports and analytics"
      >
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Report
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Report Templates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTemplates}</div>
            <p className="text-xs text-muted-foreground">
              {stats.popularTemplates} popular templates
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Reports</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeSchedules}</div>
            <p className="text-xs text-muted-foreground">
              {stats.scheduledReports} total schedules
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Generated Reports</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedReports}</div>
            <p className="text-xs text-muted-foreground">
              {stats.processingReports} processing
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Generations</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalGenerations}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Quick Metrics */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Assets</p>
                    <p className="text-2xl font-bold">{currentMonth.totalAssets}</p>
                  </div>
                  <div className={`flex items-center ${assetGrowth >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {assetGrowth >= 0 ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    <span className="text-sm font-medium">{Math.abs(assetGrowth).toFixed(1)}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Portfolio Value</p>
                    <p className="text-2xl font-bold">{formatCurrency(currentMonth.totalValue)}</p>
                  </div>
                  <div className={`flex items-center ${valueGrowth >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {valueGrowth >= 0 ? (
                      <ArrowUpRight className="h-4 w-4" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4" />
                    )}
                    <span className="text-sm font-medium">{Math.abs(valueGrowth).toFixed(1)}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div>
                  <p className="text-sm text-muted-foreground">Active Assets</p>
                  <p className="text-2xl font-bold">{currentMonth.activeAssets}</p>
                </div>
                <Progress
                  value={(currentMonth.activeAssets / currentMonth.totalAssets) * 100}
                  className="mt-2 h-2"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {((currentMonth.activeAssets / currentMonth.totalAssets) * 100).toFixed(0)}% utilization
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div>
                  <p className="text-sm text-muted-foreground">New This Month</p>
                  <p className="text-2xl font-bold">{currentMonth.newAssets}</p>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  {currentMonth.retiredAssets} retired
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid gap-6 md:grid-cols-2">
            {/* Asset Trend Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Asset Inventory Trend</CardTitle>
                <CardDescription>12-month asset count history</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[250px] flex items-end gap-2">
                  {assetTrendData.map((d, i) => (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-primary/80 rounded-t transition-all hover:bg-primary"
                        style={{
                          height: `${(d.totalAssets / 260) * 200}px`,
                        }}
                        title={`${d.month}: ${d.totalAssets} assets`}
                      />
                      <span className="text-[10px] text-muted-foreground">
                        {d.month.split(" ")[0].slice(0, 3)}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Cost Distribution Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Cost Distribution by Category</CardTitle>
                <CardDescription>Total: {formatCurrency(totalCosts)}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {assetCostData
                    .sort((a, b) => b.totalCost - a.totalCost)
                    .slice(0, 6)
                    .map((item) => (
                      <div key={item.category}>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span>{item.category}</span>
                          <span className="font-medium">{formatCurrency(item.totalCost)}</span>
                        </div>
                        <Progress
                          value={(item.totalCost / totalCosts) * 100}
                          className="h-2"
                        />
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Distribution Charts */}
          <div className="grid gap-6 md:grid-cols-3">
            {/* By Status */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">By Status</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(assetStats.byStatus).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{status}</span>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={(count / assetStats.totalAssets) * 100}
                          className="w-20 h-2"
                        />
                        <span className="w-8 text-right font-medium">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* By Criticality */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">By Criticality</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(assetStats.byCriticality).map(([level, count]) => (
                    <div key={level} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{level}</span>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={(count / assetStats.totalAssets) * 100}
                          className="w-20 h-2"
                        />
                        <span className="w-8 text-right font-medium">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* By Classification */}
            <Card>
              <CardHeader>
                <CardTitle className="text-sm font-medium">By Classification</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {Object.entries(assetStats.byClassification).map(([level, count]) => (
                    <div key={level} className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{level}</span>
                      <div className="flex items-center gap-2">
                        <Progress
                          value={(count / assetStats.totalAssets) * 100}
                          className="w-20 h-2"
                        />
                        <span className="w-8 text-right font-medium">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Popular Reports */}
          <Card>
            <CardHeader>
              <CardTitle>Popular Report Templates</CardTitle>
              <CardDescription>Most frequently generated reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {assetReportTemplates
                  .filter((t) => t.popular)
                  .slice(0, 6)
                  .map((template) => (
                    <Card
                      key={template.id}
                      className="cursor-pointer hover:border-primary transition-colors"
                      onClick={() => setSelectedTemplate(template)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-muted rounded-lg">
                            {getReportIcon(template.icon)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm truncate">{template.name}</h4>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                              {template.description}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <CategoryBadge category={template.category} />
                              <span className="text-xs text-muted-foreground">
                                {template.generationCount} generated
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

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Report Templates</CardTitle>
                  <CardDescription>
                    Pre-configured report templates for common use cases
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="inventory">Inventory</SelectItem>
                      <SelectItem value="compliance">Compliance</SelectItem>
                      <SelectItem value="financial">Financial</SelectItem>
                      <SelectItem value="lifecycle">Lifecycle</SelectItem>
                      <SelectItem value="security">Security</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    Create Template
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {filteredTemplates.map((template) => (
                  <Card key={template.id} className="hover:border-primary/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-muted rounded-lg">
                          {getReportIcon(template.icon)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <h4 className="font-semibold">{template.name}</h4>
                            {template.popular && (
                              <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {template.description}
                          </p>
                          <div className="flex items-center gap-2 mt-3">
                            <CategoryBadge category={template.category} />
                            <TypeBadge type={template.type} />
                          </div>
                          <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                            <span>
                              Last generated: {template.lastGenerated ? formatShortDate(template.lastGenerated) : "Never"}
                            </span>
                            <span>{template.generationCount} times</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() => setSelectedTemplate(template)}
                          disabled={isGenerating}
                        >
                          {isGenerating ? (
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                          ) : (
                            <Play className="h-4 w-4 mr-2" />
                          )}
                          Generate
                        </Button>
                        <Button variant="outline" size="sm">
                          <Calendar className="h-4 w-4 mr-2" />
                          Schedule
                        </Button>
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Scheduled Tab */}
        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Scheduled Reports</CardTitle>
                  <CardDescription>
                    Automated report generation schedules
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Schedule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Template</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Next Run</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assetScheduledReports.map((schedule) => (
                    <TableRow key={schedule.id}>
                      <TableCell className="font-medium">{schedule.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {schedule.templateName}
                      </TableCell>
                      <TableCell>
                        <FrequencyBadge frequency={schedule.frequency} />
                      </TableCell>
                      <TableCell>
                        <FormatBadge format={schedule.format} />
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(schedule.nextRun)}
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-muted-foreground">
                          {schedule.recipients.length} recipients
                        </div>
                      </TableCell>
                      <TableCell>
                        {schedule.enabled ? (
                          <Badge className="bg-green-100 text-green-800">Active</Badge>
                        ) : (
                          <Badge variant="outline">Paused</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRunScheduleNow(schedule)}
                            disabled={isGenerating}
                          >
                            {isGenerating ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleSchedule(schedule)}
                            disabled={togglingScheduleId === schedule.id}
                          >
                            {togglingScheduleId === schedule.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : schedule.enabled ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteSchedule(schedule)}
                            disabled={deletingItemId === schedule.id}
                          >
                            {deletingItemId === schedule.id ? (
                              <Loader2 className="h-4 w-4 animate-spin text-red-500" />
                            ) : (
                              <Trash2 className="h-4 w-4 text-red-500" />
                            )}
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

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Report History</CardTitle>
                  <CardDescription>
                    Previously generated reports available for download
                  </CardDescription>
                </div>
                <Button variant="outline">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Template</TableHead>
                    <TableHead>Generated</TableHead>
                    <TableHead>By</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {assetGeneratedReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.name}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {report.templateName}
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(report.generatedAt)}
                      </TableCell>
                      <TableCell className="text-sm">{report.generatedBy}</TableCell>
                      <TableCell>
                        <FormatBadge format={report.format} />
                      </TableCell>
                      <TableCell className="text-sm">{report.size}</TableCell>
                      <TableCell>
                        <StatusBadge status={report.status} />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          {report.status === "completed" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleExportReport(report)}
                              disabled={exportingReportId === report.id}
                            >
                              {exportingReportId === report.id ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Download className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                          <Button variant="ghost" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteReport(report)}
                            disabled={deletingItemId === report.id}
                          >
                            {deletingItemId === report.id ? (
                              <Loader2 className="h-4 w-4 animate-spin text-red-500" />
                            ) : (
                              <Trash2 className="h-4 w-4 text-red-500" />
                            )}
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
      </Tabs>

      {/* Template Detail Dialog */}
      <Dialog open={!!selectedTemplate} onOpenChange={() => setSelectedTemplate(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {selectedTemplate && getReportIcon(selectedTemplate.icon)}
              {selectedTemplate?.name}
            </DialogTitle>
            <DialogDescription>{selectedTemplate?.description}</DialogDescription>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CategoryBadge category={selectedTemplate.category} />
                <TypeBadge type={selectedTemplate.type} />
                {selectedTemplate.popular && (
                  <Badge variant="outline" className="gap-1">
                    <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                    Popular
                  </Badge>
                )}
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-sm mb-2">Included Fields</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedTemplate.fields.map((field) => (
                      <Badge key={field} variant="secondary" className="text-xs">
                        {field}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-sm mb-2">Available Filters</h4>
                  <div className="flex flex-wrap gap-1">
                    {selectedTemplate.filters.map((filter) => (
                      <Badge key={filter} variant="outline" className="text-xs">
                        {filter}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Chart Types:</span>
                  <span className="ml-2">{selectedTemplate.chartTypes.join(", ")}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Generated:</span>
                  <span className="ml-2">{selectedTemplate.generationCount} times</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Last Generated:</span>
                  <span className="ml-2">
                    {selectedTemplate.lastGenerated
                      ? formatDate(selectedTemplate.lastGenerated)
                      : "Never"}
                  </span>
                </div>
              </div>
              <Separator />
              <div className="space-y-3">
                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    onClick={() => handleGenerateReport(selectedTemplate, "pdf")}
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <File className="h-4 w-4 mr-2" />
                    )}
                    Generate PDF
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleGenerateReport(selectedTemplate, "excel")}
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <FileSpreadsheet className="h-4 w-4 mr-2" />
                    )}
                    Generate Excel
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleGenerateReport(selectedTemplate, "csv")}
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      <FileText className="h-4 w-4 mr-2" />
                    )}
                    Generate CSV
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule
                  </Button>
                  <Button variant="outline" className="flex-1">
                    <Edit className="h-4 w-4 mr-2" />
                    Customize
                  </Button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

"use client";

import { useState } from "react";
import { toast } from "sonner";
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
  TrendingUp,
  TrendingDown,
  Target,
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
  Star,
  Grid3X3,
  ClipboardCheck,
  Users,
  Link,
  Settings,
  History,
  Presentation,
} from "lucide-react";
import {
  riskReportTemplates,
  riskScheduledReports,
  riskGeneratedReports,
  riskTrendSummaryData,
  riskExecutiveSummary,
  getRiskReportsStats,
  type RiskReportTemplate,
  type RiskScheduledReport,
  type RiskGeneratedReport,
} from "@/lib/dummy-data";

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
    FileText: FileText,
    Grid3X3: Grid3X3,
    TrendingUp: TrendingUp,
    Shield: Shield,
    ClipboardCheck: ClipboardCheck,
    Target: Target,
    Users: Users,
    Calendar: Calendar,
    History: History,
    Link: Link,
    Settings: Settings,
  };
  const Icon = icons[iconName] || FileText;
  return <Icon className="h-5 w-5" />;
}

// Category badge
function CategoryBadge({ category }: { category: RiskReportTemplate["category"] }) {
  const config: Record<string, { label: string; className: string }> = {
    executive: { label: "Executive", className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
    operational: { label: "Operational", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
    compliance: { label: "Compliance", className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400" },
    assessment: { label: "Assessment", className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" },
    response: { label: "Response", className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
    custom: { label: "Custom", className: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400" },
  };
  const { label, className } = config[category];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Type badge
function TypeBadge({ type }: { type: RiskReportTemplate["type"] }) {
  const config: Record<string, { label: string; className: string }> = {
    summary: { label: "Summary", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
    detailed: { label: "Detailed", className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
    trend: { label: "Trend", className: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400" },
    comparison: { label: "Comparison", className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400" },
    audit: { label: "Audit", className: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400" },
    heatmap: { label: "Heat Map", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
  };
  const { label, className } = config[type];
  return <Badge variant="outline" className={className}>{label}</Badge>;
}

// Frequency badge
function FrequencyBadge({ frequency }: { frequency: RiskScheduledReport["frequency"] }) {
  const config: Record<string, { label: string; className: string }> = {
    daily: { label: "Daily", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
    weekly: { label: "Weekly", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
    monthly: { label: "Monthly", className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
    quarterly: { label: "Quarterly", className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
  };
  const { label, className } = config[frequency];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Format badge
function FormatBadge({ format }: { format: "pdf" | "excel" | "csv" | "ppt" }) {
  const config: Record<string, { label: string; className: string; icon: React.ElementType }> = {
    pdf: { label: "PDF", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: File },
    excel: { label: "Excel", className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: FileSpreadsheet },
    csv: { label: "CSV", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: FileText },
    ppt: { label: "PPT", className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400", icon: Presentation },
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
function StatusBadge({ status }: { status: RiskGeneratedReport["status"] }) {
  const config = {
    completed: { label: "Completed", className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle2 },
    processing: { label: "Processing", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400", icon: Loader2 },
    failed: { label: "Failed", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: XCircle },
  };
  const { label, className, icon: Icon } = config[status];
  return (
    <Badge variant="secondary" className={className}>
      <Icon className={`h-3 w-3 mr-1 ${status === "processing" ? "animate-spin" : ""}`} />
      {label}
    </Badge>
  );
}

// Severity badge
function SeverityBadge({ severity, count }: { severity: string; count: number }) {
  const config: Record<string, string> = {
    Critical: "bg-red-500",
    High: "bg-orange-500",
    Medium: "bg-amber-500",
    Low: "bg-green-500",
  };
  return (
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded-full ${config[severity]}`} />
      <span className="text-sm">{severity}</span>
      <span className="text-sm font-medium">{count}</span>
    </div>
  );
}

export default function RiskReportsPage() {
  const stats = getRiskReportsStats();
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTemplate, setSelectedTemplate] = useState<RiskReportTemplate | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [isExporting, setIsExporting] = useState(false);
  const [generatingReportId, setGeneratingReportId] = useState<string | null>(null);
  const [downloadingReportId, setDownloadingReportId] = useState<string | null>(null);
  const [deletingReportId, setDeletingReportId] = useState<string | null>(null);
  const [togglingScheduleId, setTogglingScheduleId] = useState<string | null>(null);

  // Filter templates by category
  const filteredTemplates =
    categoryFilter === "all"
      ? riskReportTemplates
      : riskReportTemplates.filter((t) => t.category === categoryFilter);

  // Calculate trend metrics
  const currentMonth = riskTrendSummaryData[riskTrendSummaryData.length - 1];
  const previousMonth = riskTrendSummaryData[riskTrendSummaryData.length - 2];
  const riskGrowth = ((currentMonth.totalRisks - previousMonth.totalRisks) / previousMonth.totalRisks) * 100;
  const scoreChange = currentMonth.avgRiskScore - previousMonth.avgRiskScore;

  // Handler: Export Executive Summary
  const handleExportExecutiveSummary = async () => {
    setIsExporting(true);
    toast.loading("Generating executive summary report...");

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.dismiss();
      toast.success("Executive summary exported successfully!", {
        description: "Downloaded as executive-summary.pdf"
      });
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to export executive summary", {
        description: "Please try again later"
      });
    } finally {
      setIsExporting(false);
    }
  };

  // Handler: Generate Report from Template
  const handleGenerateReport = async (template: RiskReportTemplate) => {
    setGeneratingReportId(template.id);
    toast.loading(`Generating ${template.name}...`);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.dismiss();
      toast.success("Report generated successfully!", {
        description: `${template.name} is ready for download`
      });
      setSelectedTemplate(null);
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to generate report", {
        description: "Please try again later"
      });
    } finally {
      setGeneratingReportId(null);
    }
  };

  // Handler: Download Generated Report
  const handleDownloadReport = async (report: RiskGeneratedReport) => {
    setDownloadingReportId(report.id);
    toast.loading(`Downloading ${report.templateName}...`);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.dismiss();
      toast.success("Report downloaded successfully!", {
        description: `${report.templateName}.${report.format}`
      });
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to download report", {
        description: "Please try again later"
      });
    } finally {
      setDownloadingReportId(null);
    }
  };

  // Handler: Delete Report
  const handleDeleteReport = async (report: RiskGeneratedReport) => {
    setDeletingReportId(report.id);
    toast.loading(`Deleting ${report.templateName}...`);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.dismiss();
      toast.success("Report deleted successfully!");
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to delete report", {
        description: "Please try again later"
      });
    } finally {
      setDeletingReportId(null);
    }
  };

  // Handler: Toggle Schedule Status
  const handleToggleSchedule = async (schedule: RiskScheduledReport) => {
    setTogglingScheduleId(schedule.id);
    const action = schedule.enabled ? "Pausing" : "Activating";
    toast.loading(`${action} scheduled report...`);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.dismiss();
      toast.success(`Schedule ${schedule.enabled ? "paused" : "activated"} successfully!`, {
        description: schedule.templateName
      });
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to update schedule", {
        description: "Please try again later"
      });
    } finally {
      setTogglingScheduleId(null);
    }
  };

  // Handler: Delete Schedule
  const handleDeleteSchedule = async (schedule: RiskScheduledReport) => {
    toast.loading(`Deleting schedule...`);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.dismiss();
      toast.success("Schedule deleted successfully!");
    } catch (error) {
      toast.dismiss();
      toast.error("Failed to delete schedule", {
        description: "Please try again later"
      });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Risk Reports" description="Generate risk reports, analytics, and executive summaries">
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Report
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Templates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTemplates}</div>
            <p className="text-xs text-muted-foreground">{stats.favoriteTemplates} favorites</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Generated</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalGenerationCount}</div>
            <p className="text-xs text-muted-foreground">all time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeScheduled}</div>
            <p className="text-xs text-muted-foreground">{stats.scheduledReports} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Risks</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{riskExecutiveSummary.totalRisks}</div>
            <div className="flex items-center text-xs">
              {riskGrowth >= 0 ? (
                <ArrowUpRight className="h-3 w-3 text-red-500 mr-1" />
              ) : (
                <ArrowDownRight className="h-3 w-3 text-green-500 mr-1" />
              )}
              <span className={riskGrowth >= 0 ? "text-red-500" : "text-green-500"}>
                {Math.abs(riskGrowth).toFixed(1)}%
              </span>
              <span className="text-muted-foreground ml-1">vs last month</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Risk Score</CardTitle>
            <TrendingDown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentMonth.avgRiskScore}</div>
            <div className="flex items-center text-xs">
              {scoreChange <= 0 ? (
                <ArrowDownRight className="h-3 w-3 text-green-500 mr-1" />
              ) : (
                <ArrowUpRight className="h-3 w-3 text-red-500 mr-1" />
              )}
              <span className={scoreChange <= 0 ? "text-green-500" : "text-red-500"}>
                {Math.abs(scoreChange).toFixed(1)}
              </span>
              <span className="text-muted-foreground ml-1">vs last month</span>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Reduction</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{riskExecutiveSummary.riskReductionPercent}%</div>
            <p className="text-xs text-muted-foreground">year to date</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="scheduled">Scheduled</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Executive Summary Card */}
            <Card>
              <CardHeader>
                <CardTitle>Executive Summary</CardTitle>
                <CardDescription>Current risk posture at a glance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Critical Risks</span>
                      <span className="font-bold text-red-600">{riskExecutiveSummary.criticalRisks}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">High Risks</span>
                      <span className="font-bold text-orange-600">{riskExecutiveSummary.highRisks}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Open Risks</span>
                      <span className="font-bold">{riskExecutiveSummary.openRisks}</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">New This Month</span>
                      <span className="font-bold">{riskExecutiveSummary.newThisMonth}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Mitigated</span>
                      <span className="font-bold text-green-600">{riskExecutiveSummary.mitigatedThisMonth}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Avg Residual Score</span>
                      <span className="font-bold">{riskExecutiveSummary.avgResidualScore}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Overdue Assessments</span>
                    <Badge variant="outline" className="bg-amber-100 text-amber-800">
                      {riskExecutiveSummary.overdueAssessments}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Overdue Actions</span>
                    <Badge variant="outline" className="bg-red-100 text-red-800">
                      {riskExecutiveSummary.overdueActions}
                    </Badge>
                  </div>
                </div>

                <Button
                  className="w-full"
                  onClick={handleExportExecutiveSummary}
                  disabled={isExporting}
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Exporting...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Export Executive Summary
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Risk by Category */}
            <Card>
              <CardHeader>
                <CardTitle>Risk by Category</CardTitle>
                <CardDescription>Distribution across risk categories</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {riskExecutiveSummary.topRiskCategories.map((cat) => (
                  <div key={cat.name} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>{cat.name}</span>
                      <span className="text-muted-foreground">{cat.count} ({cat.percentage}%)</span>
                    </div>
                    <Progress value={cat.percentage} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Risk by Department */}
          <Card>
            <CardHeader>
              <CardTitle>Risk by Department</CardTitle>
              <CardDescription>Top departments by risk exposure</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-5">
                {riskExecutiveSummary.topRiskDepartments.map((dept) => (
                  <Card key={dept.name}>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold">{dept.count}</div>
                      <div className="text-sm font-medium">{dept.name}</div>
                      <div className="text-xs text-muted-foreground">
                        Avg Score: <span className={dept.riskScore >= 12 ? "text-red-600 font-medium" : dept.riskScore >= 10 ? "text-orange-600 font-medium" : "text-green-600 font-medium"}>{dept.riskScore}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Reports */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Reports</CardTitle>
                  <CardDescription>Recently generated reports</CardDescription>
                </div>
                <Button variant="outline" size="sm" onClick={() => setActiveTab("history")}>
                  View All
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report</TableHead>
                    <TableHead>Generated</TableHead>
                    <TableHead>By</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskGeneratedReports.slice(0, 5).map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.templateName}</TableCell>
                      <TableCell>{formatDate(report.generatedAt)}</TableCell>
                      <TableCell>{report.generatedBy}</TableCell>
                      <TableCell><FormatBadge format={report.format} /></TableCell>
                      <TableCell><StatusBadge status={report.status} /></TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          disabled={report.status !== "completed" || downloadingReportId === report.id}
                          onClick={() => handleDownloadReport(report)}
                        >
                          {downloadingReportId === report.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <Download className="h-4 w-4" />
                          )}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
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
                  <CardDescription>Available report templates for generation</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-[150px]">
                      <SelectValue placeholder="Filter by category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="executive">Executive</SelectItem>
                      <SelectItem value="operational">Operational</SelectItem>
                      <SelectItem value="compliance">Compliance</SelectItem>
                      <SelectItem value="assessment">Assessment</SelectItem>
                      <SelectItem value="response">Response</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    New Template
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className="cursor-pointer transition-all hover:shadow-md"
                    onClick={() => setSelectedTemplate(template)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="p-2 rounded-lg bg-muted">
                          {getReportIcon(template.icon)}
                        </div>
                        <div className="flex items-center gap-1">
                          {template.isFavorite && (
                            <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                          )}
                          <CategoryBadge category={template.category} />
                        </div>
                      </div>
                      <h4 className="font-semibold mb-1">{template.name}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {template.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {template.lastGenerated ? formatShortDate(template.lastGenerated) : "Never"}
                        </div>
                        <div className="flex gap-1">
                          {template.formats.map((f) => (
                            <Badge key={f} variant="outline" className="text-xs px-1">
                              {f.toUpperCase()}
                            </Badge>
                          ))}
                        </div>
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
                  <CardDescription>Automated report generation schedules</CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Schedule Report
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Next Run</TableHead>
                    <TableHead>Last Run</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskScheduledReports.map((schedule) => (
                    <TableRow key={schedule.id}>
                      <TableCell className="font-medium">{schedule.templateName}</TableCell>
                      <TableCell><FrequencyBadge frequency={schedule.frequency} /></TableCell>
                      <TableCell><FormatBadge format={schedule.format} /></TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {schedule.recipients.length > 2 ? (
                            <span>{schedule.recipients.slice(0, 2).join(", ")} +{schedule.recipients.length - 2}</span>
                          ) : (
                            schedule.recipients.join(", ")
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{formatDate(schedule.nextRun)}</TableCell>
                      <TableCell>{formatDate(schedule.lastRun)}</TableCell>
                      <TableCell>
                        {schedule.enabled ? (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Active</Badge>
                        ) : (
                          <Badge variant="outline">Paused</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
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

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Report History</CardTitle>
                  <CardDescription>Previously generated reports</CardDescription>
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report</TableHead>
                    <TableHead>Generated</TableHead>
                    <TableHead>By</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Parameters</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskGeneratedReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.templateName}</TableCell>
                      <TableCell>{formatDate(report.generatedAt)}</TableCell>
                      <TableCell>{report.generatedBy}</TableCell>
                      <TableCell><FormatBadge format={report.format} /></TableCell>
                      <TableCell>{report.fileSize}</TableCell>
                      <TableCell>
                        <div className="text-xs text-muted-foreground">
                          {report.parameters.dateRange}
                          {report.parameters.severity && (
                            <span className="ml-1">({report.parameters.severity.join(", ")})</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell><StatusBadge status={report.status} /></TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={report.status !== "completed" || downloadingReportId === report.id}
                            onClick={() => handleDownloadReport(report)}
                          >
                            {downloadingReportId === report.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Download className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            disabled={report.status !== "completed"}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteReport(report)}
                            disabled={deletingReportId === report.id}
                          >
                            {deletingReportId === report.id ? (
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

        {/* Trends Tab */}
        <TabsContent value="trends" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Risk Count Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Count Trend</CardTitle>
                <CardDescription>12-month risk inventory trend</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {riskTrendSummaryData.slice(-6).map((month, idx) => (
                    <div key={month.month} className="flex items-center gap-3">
                      <span className="text-sm text-muted-foreground w-20">{month.month.split(" ")[0]}</span>
                      <div className="flex-1">
                        <Progress value={(month.totalRisks / 250) * 100} className="h-2" />
                      </div>
                      <span className="text-sm font-medium w-12 text-right">{month.totalRisks}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Severity Distribution Trend */}
            <Card>
              <CardHeader>
                <CardTitle>Severity Distribution</CardTitle>
                <CardDescription>Risk severity breakdown over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-red-600">{currentMonth.criticalRisks}</div>
                      <div className="text-xs text-muted-foreground">Critical</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-orange-600">{currentMonth.highRisks}</div>
                      <div className="text-xs text-muted-foreground">High</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-amber-600">{currentMonth.mediumRisks}</div>
                      <div className="text-xs text-muted-foreground">Medium</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-green-600">{currentMonth.lowRisks}</div>
                      <div className="text-xs text-muted-foreground">Low</div>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="flex-1 text-sm">Critical</div>
                      <Progress value={(currentMonth.criticalRisks / currentMonth.totalRisks) * 100} className="h-2 w-24 [&>div]:bg-red-500" />
                      <span className="text-sm text-muted-foreground">{((currentMonth.criticalRisks / currentMonth.totalRisks) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-orange-500" />
                      <div className="flex-1 text-sm">High</div>
                      <Progress value={(currentMonth.highRisks / currentMonth.totalRisks) * 100} className="h-2 w-24 [&>div]:bg-orange-500" />
                      <span className="text-sm text-muted-foreground">{((currentMonth.highRisks / currentMonth.totalRisks) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="flex-1 text-sm">Medium</div>
                      <Progress value={(currentMonth.mediumRisks / currentMonth.totalRisks) * 100} className="h-2 w-24 [&>div]:bg-amber-500" />
                      <span className="text-sm text-muted-foreground">{((currentMonth.mediumRisks / currentMonth.totalRisks) * 100).toFixed(1)}%</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                      <div className="flex-1 text-sm">Low</div>
                      <Progress value={(currentMonth.lowRisks / currentMonth.totalRisks) * 100} className="h-2 w-24 [&>div]:bg-green-500" />
                      <span className="text-sm text-muted-foreground">{((currentMonth.lowRisks / currentMonth.totalRisks) * 100).toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Monthly Activity Table */}
          <Card>
            <CardHeader>
              <CardTitle>Monthly Risk Activity</CardTitle>
              <CardDescription>Risk metrics over the past 12 months</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Month</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead className="text-right">New</TableHead>
                    <TableHead className="text-right">Closed</TableHead>
                    <TableHead className="text-right">Mitigated</TableHead>
                    <TableHead className="text-right">Critical</TableHead>
                    <TableHead className="text-right">High</TableHead>
                    <TableHead className="text-right">Avg Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskTrendSummaryData.slice().reverse().map((month) => (
                    <TableRow key={month.month}>
                      <TableCell className="font-medium">{month.month}</TableCell>
                      <TableCell className="text-right">{month.totalRisks}</TableCell>
                      <TableCell className="text-right">
                        <span className="text-blue-600">+{month.newRisks}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="text-green-600">-{month.closedRisks}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className="text-green-600">{month.mitigatedRisks}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={month.criticalRisks >= 8 ? "text-red-600 font-medium" : ""}>{month.criticalRisks}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={month.highRisks >= 30 ? "text-orange-600 font-medium" : ""}>{month.highRisks}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={month.avgRiskScore >= 11 ? "text-red-600 font-medium" : month.avgRiskScore >= 10 ? "text-orange-600" : "text-green-600"}>
                          {month.avgRiskScore}
                        </span>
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
            <div className="flex items-center gap-2">
              {selectedTemplate && getReportIcon(selectedTemplate.icon)}
              <DialogTitle>{selectedTemplate?.name}</DialogTitle>
            </div>
            <DialogDescription>{selectedTemplate?.description}</DialogDescription>
          </DialogHeader>
          {selectedTemplate && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <CategoryBadge category={selectedTemplate.category} />
                <TypeBadge type={selectedTemplate.type} />
                {selectedTemplate.isFavorite && (
                  <Badge variant="outline">
                    <Star className="h-3 w-3 mr-1 text-amber-500 fill-amber-500" />
                    Favorite
                  </Badge>
                )}
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Available Formats</span>
                  <div className="flex gap-1 mt-1">
                    {selectedTemplate.formats.map((f) => (
                      <FormatBadge key={f} format={f} />
                    ))}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Generation Count</span>
                  <p className="font-medium mt-1">{selectedTemplate.generationCount} times</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Last Generated</span>
                  <p className="font-medium mt-1">{formatDate(selectedTemplate.lastGenerated)}</p>
                </div>
                <div>
                  <span className="text-muted-foreground">Created</span>
                  <p className="font-medium mt-1">{formatDate(selectedTemplate.createdAt)}</p>
                </div>
              </div>

              <Separator />

              <div>
                <span className="text-sm text-muted-foreground">Report Sections</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedTemplate.sections.map((section) => (
                    <Badge key={section} variant="outline">{section}</Badge>
                  ))}
                </div>
              </div>

              <Separator />

              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  onClick={() => selectedTemplate && handleGenerateReport(selectedTemplate)}
                  disabled={generatingReportId === selectedTemplate.id}
                >
                  {generatingReportId === selectedTemplate.id ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Generate Report
                    </>
                  )}
                </Button>
                <Button variant="outline">
                  <Calendar className="h-4 w-4 mr-2" />
                  Schedule
                </Button>
                <Button variant="outline" size="icon">
                  <Star className={`h-4 w-4 ${selectedTemplate.isFavorite ? "text-amber-500 fill-amber-500" : ""}`} />
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

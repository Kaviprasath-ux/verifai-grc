"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  FileText,
  Plus,
  Search,
  Download,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Star,
  StarOff,
  Clock,
  Calendar,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Loader2,
  RefreshCw,
  Play,
  Pause,
  Mail,
  Building2,
  Shield,
  ClipboardCheck,
  Server,
  BarChart3,
  FileSpreadsheet,
  File,
  Presentation,
  Copy,
  History,
  Settings,
  TrendingUp,
} from "lucide-react";
import {
  reportTemplates,
  reportCategories,
  generatedReports,
  scheduledReports,
  getReportStats,
  type ReportTemplate,
  type GeneratedReport,
  type ScheduledReport,
} from "@/lib/dummy-data";

// Status Badge Component
function StatusBadge({ status }: { status: GeneratedReport["status"] }) {
  const config = {
    Completed: { label: "Completed", icon: CheckCircle2, className: "bg-green-100 text-green-800" },
    Processing: { label: "Processing", icon: Loader2, className: "bg-blue-100 text-blue-800" },
    Failed: { label: "Failed", icon: XCircle, className: "bg-red-100 text-red-800" },
    Scheduled: { label: "Scheduled", icon: Clock, className: "bg-yellow-100 text-yellow-800" },
  };
  const { label, icon: Icon, className } = config[status];
  return (
    <Badge variant="outline" className={className}>
      <Icon className={`mr-1 h-3 w-3 ${status === "Processing" ? "animate-spin" : ""}`} />
      {label}
    </Badge>
  );
}

// Format Badge Component
function FormatBadge({ format }: { format: string }) {
  const config: Record<string, { icon: React.ElementType; className: string }> = {
    PDF: { icon: FileText, className: "bg-red-100 text-red-800" },
    Excel: { icon: FileSpreadsheet, className: "bg-green-100 text-green-800" },
    CSV: { icon: File, className: "bg-blue-100 text-blue-800" },
    Word: { icon: FileText, className: "bg-blue-100 text-blue-800" },
  };
  const { icon: Icon, className } = config[format] || { icon: File, className: "bg-gray-100 text-gray-800" };
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {format}
    </Badge>
  );
}

// Category Badge Component
function CategoryBadge({ category }: { category: string }) {
  const config: Record<string, { label: string; className: string }> = {
    Compliance: { label: "Compliance", className: "bg-green-100 text-green-800" },
    Risk: { label: "Risk", className: "bg-red-100 text-red-800" },
    Audit: { label: "Audit", className: "bg-purple-100 text-purple-800" },
    Controls: { label: "Controls", className: "bg-blue-100 text-blue-800" },
    Executive: { label: "Executive", className: "bg-teal-100 text-teal-800" },
    Regulatory: { label: "Regulatory", className: "bg-orange-100 text-orange-800" },
  };
  const { label, className } = config[category] || { label: category, className: "bg-gray-100 text-gray-800" };
  return <Badge variant="outline" className={className}>{label}</Badge>;
}

// Frequency Badge Component
function FrequencyBadge({ frequency }: { frequency: ScheduledReport["frequency"] }) {
  const config = {
    Daily: { label: "Daily", className: "bg-blue-100 text-blue-800" },
    Weekly: { label: "Weekly", className: "bg-green-100 text-green-800" },
    Monthly: { label: "Monthly", className: "bg-yellow-100 text-yellow-800" },
    Quarterly: { label: "Quarterly", className: "bg-purple-100 text-purple-800" },
  };
  const { label, className } = config[frequency];
  return <Badge variant="outline" className={className}>{label}</Badge>;
}

// Category Icon Component
function CategoryIcon({ category }: { category: string }) {
  const icons: Record<string, React.ElementType> = {
    Compliance: Shield,
    Risk: AlertTriangle,
    Audit: ClipboardCheck,
    Controls: Server,
    Executive: BarChart3,
    Regulatory: Building2,
  };
  const Icon = icons[category] || FileText;
  return <Icon className="h-5 w-5" />;
}

// Get category color
function getCategoryColor(color: string) {
  const colors: Record<string, string> = {
    blue: "bg-blue-500",
    red: "bg-red-500",
    green: "bg-green-500",
    purple: "bg-purple-500",
    orange: "bg-orange-500",
    teal: "bg-teal-500",
  };
  return colors[color] || "bg-gray-500";
}

// Day of week name
function getDayName(day: number): string {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return days[day];
}

export default function ReportsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate | null>(null);
  const [selectedReport, setSelectedReport] = useState<GeneratedReport | null>(null);
  const [generateDialog, setGenerateDialog] = useState(false);
  const [scheduleDialog, setScheduleDialog] = useState(false);
  const [templateToGenerate, setTemplateToGenerate] = useState<ReportTemplate | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isScheduling, setIsScheduling] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<string>("");
  const [selectedDateRange, setSelectedDateRange] = useState<string>("last30");
  const [includeCharts, setIncludeCharts] = useState(true);
  const [scheduleName, setScheduleName] = useState("");
  const [scheduleFrequency, setScheduleFrequency] = useState("weekly");
  const [scheduleTime, setScheduleTime] = useState("08:00");
  const [scheduleFormat, setScheduleFormat] = useState("pdf");
  const [scheduleRecipients, setScheduleRecipients] = useState("");
  const [selectedScheduleTemplate, setSelectedScheduleTemplate] = useState("");

  const stats = getReportStats();

  // Filter templates
  const filteredTemplates = useMemo(() => {
    return reportTemplates.filter((template) => {
      const matchesSearch =
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === "all" || template.category === categoryFilter;
      const matchesType = typeFilter === "all" || template.type === typeFilter;
      return matchesSearch && matchesCategory && matchesType;
    });
  }, [searchQuery, categoryFilter, typeFilter]);

  // Most used templates (sorted by generate count)
  const popularTemplates = useMemo(() => {
    return [...reportTemplates]
      .sort((a, b) => b.generatedCount - a.generatedCount)
      .slice(0, 6);
  }, []);

  // Recent generated reports
  const recentReports = useMemo(() => {
    return [...generatedReports]
      .sort((a, b) => new Date(b.generatedAt).getTime() - new Date(a.generatedAt).getTime())
      .slice(0, 10);
  }, []);

  const openGenerateDialog = (template: ReportTemplate) => {
    setTemplateToGenerate(template);
    setSelectedFormat(template.format[0]);
    setGenerateDialog(true);
  };

  // Generate report handler
  const handleGenerateReport = async () => {
    if (!templateToGenerate) return;

    setIsGenerating(true);
    toast.loading("Generating report...", { id: "generate-report" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Report "${templateToGenerate.name}" generated successfully!`, {
        id: "generate-report",
        description: `Format: ${selectedFormat.toUpperCase()} | Date Range: ${selectedDateRange}`
      });

      setGenerateDialog(false);
      setTemplateToGenerate(null);
    } catch (error) {
      toast.error("Failed to generate report", { id: "generate-report" });
    } finally {
      setIsGenerating(false);
    }
  };

  // Export report handler
  const handleExportReport = async (report: GeneratedReport, format?: string) => {
    setIsExporting(true);
    const exportFormat = format || report.format;
    toast.loading(`Exporting report as ${exportFormat}...`, { id: "export-report" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Report exported successfully!`, {
        id: "export-report",
        description: `${report.templateName} downloaded as ${exportFormat.toUpperCase()}`
      });
    } catch (error) {
      toast.error("Failed to export report", { id: "export-report" });
    } finally {
      setIsExporting(false);
    }
  };

  // Retry failed report handler
  const handleRetryReport = async (report: GeneratedReport) => {
    toast.loading("Retrying report generation...", { id: "retry-report" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Report generation restarted successfully!", { id: "retry-report" });
    } catch (error) {
      toast.error("Failed to retry report generation", { id: "retry-report" });
    }
  };

  // Schedule report handler
  const handleScheduleReport = async () => {
    if (!selectedScheduleTemplate || !scheduleName || !scheduleRecipients) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsScheduling(true);
    toast.loading("Creating schedule...", { id: "schedule-report" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Report schedule created successfully!", {
        id: "schedule-report",
        description: `${scheduleName} will run ${scheduleFrequency}`
      });

      setScheduleDialog(false);
      // Reset form
      setScheduleName("");
      setScheduleRecipients("");
      setSelectedScheduleTemplate("");
    } catch (error) {
      toast.error("Failed to create schedule", { id: "schedule-report" });
    } finally {
      setIsScheduling(false);
    }
  };

  // Delete template handler
  const handleDeleteTemplate = async (template: ReportTemplate) => {
    setIsDeleting(true);
    toast.loading("Deleting template...", { id: "delete-template" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Template "${template.name}" deleted successfully!`, { id: "delete-template" });
    } catch (error) {
      toast.error("Failed to delete template", { id: "delete-template" });
    } finally {
      setIsDeleting(false);
    }
  };

  // Delete schedule handler
  const handleDeleteSchedule = async (schedule: ScheduledReport) => {
    toast.loading("Deleting schedule...", { id: "delete-schedule" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Schedule "${schedule.templateName}" deleted successfully!`, { id: "delete-schedule" });
    } catch (error) {
      toast.error("Failed to delete schedule", { id: "delete-schedule" });
    }
  };

  // Toggle schedule status handler
  const handleToggleSchedule = async (schedule: ScheduledReport) => {
    const newStatus = schedule.status === "Active" ? "Paused" : "Active";
    toast.loading(`${newStatus === "Active" ? "Activating" : "Pausing"} schedule...`, { id: "toggle-schedule" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Schedule ${newStatus.toLowerCase()} successfully!`, { id: "toggle-schedule" });
    } catch (error) {
      toast.error("Failed to update schedule status", { id: "toggle-schedule" });
    }
  };

  // Run schedule now handler
  const handleRunScheduleNow = async (schedule: ScheduledReport) => {
    toast.loading("Running scheduled report...", { id: "run-schedule" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Report generation started!", {
        id: "run-schedule",
        description: `Generating ${schedule.templateName}`
      });
    } catch (error) {
      toast.error("Failed to run scheduled report", { id: "run-schedule" });
    }
  };

  // Duplicate template handler
  const handleDuplicateTemplate = async (template: ReportTemplate) => {
    toast.loading("Duplicating template...", { id: "duplicate-template" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Template "${template.name}" duplicated successfully!`, { id: "duplicate-template" });
    } catch (error) {
      toast.error("Failed to duplicate template", { id: "duplicate-template" });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organization Reports"
        description="Generate, schedule, and export reports across the GRC platform"
      >
        <Button onClick={() => setScheduleDialog(true)}>
          <Calendar className="mr-2 h-4 w-4" />
          Schedule Report
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Templates</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTemplates}</div>
            <p className="text-xs text-muted-foreground">
              {stats.standardTemplates} standard, {stats.customTemplates} custom
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Generated</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedReports}</div>
            <p className="text-xs text-muted-foreground">
              {stats.processingReports} in progress
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeSchedules}</div>
            <p className="text-xs text-muted-foreground">
              of {stats.scheduledReports} total
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Regulatory</CardTitle>
            <Shield className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.regulatoryTemplates}</div>
            <p className="text-xs text-muted-foreground">
              Compliance reports
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-teal-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Generated</CardTitle>
            <Download className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalGenerated}</div>
            <p className="text-xs text-muted-foreground">
              Reports created
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Failed</CardTitle>
            <XCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.failedReports}</div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="templates" className="space-y-4">
        <TabsList>
          <TabsTrigger value="templates">
            <FileText className="mr-2 h-4 w-4" />
            Templates
          </TabsTrigger>
          <TabsTrigger value="generated">
            <History className="mr-2 h-4 w-4" />
            Generated
          </TabsTrigger>
          <TabsTrigger value="scheduled">
            <Calendar className="mr-2 h-4 w-4" />
            Scheduled
          </TabsTrigger>
          <TabsTrigger value="categories">
            <BarChart3 className="mr-2 h-4 w-4" />
            Categories
          </TabsTrigger>
        </TabsList>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          {/* Popular Templates Section */}
          {popularTemplates.length > 0 && (
            <div>
              <h3 className="text-sm font-medium mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-500" />
                Popular Reports
              </h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {popularTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                  >
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <CategoryIcon category={template.category} />
                          <div>
                            <h4 className="font-medium text-sm">{template.name}</h4>
                            <CategoryBadge category={template.category} />
                          </div>
                        </div>
                        <Badge variant="secondary" className="text-xs">
                          {template.generatedCount} uses
                        </Badge>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex gap-1">
                          {template.format.slice(0, 2).map((f) => (
                            <Badge key={f} variant="secondary" className="text-xs">
                              {f}
                            </Badge>
                          ))}
                        </div>
                        <Button size="sm" onClick={() => openGenerateDialog(template)}>
                          <Play className="h-3 w-3 mr-1" />
                          Generate
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search templates..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="organization">Organization</SelectItem>
                    <SelectItem value="risk">Risk Management</SelectItem>
                    <SelectItem value="compliance">Compliance</SelectItem>
                    <SelectItem value="audit">Audit</SelectItem>
                    <SelectItem value="asset">Asset</SelectItem>
                    <SelectItem value="executive">Executive</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="standard">Standard</SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Create Template
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Templates Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Template Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Formats</TableHead>
                    <TableHead>Last Generated</TableHead>
                    <TableHead>Generated</TableHead>
                    <TableHead className="w-[50px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTemplates.map((template) => (
                    <TableRow key={template.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{template.name}</div>
                          <div className="text-xs text-muted-foreground truncate max-w-[300px]">
                            {template.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <CategoryBadge category={template.category} />
                      </TableCell>
                      <TableCell>
                        <Badge variant={template.type === "Standard" ? "secondary" : "outline"}>
                          {template.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {template.format.map((f) => (
                            <Badge key={f} variant="outline" className="text-xs">
                              {f}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {template.lastGenerated || "Never"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {template.generatedCount} times
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => openGenerateDialog(template)}>
                              <Play className="mr-2 h-4 w-4" />
                              Generate Now
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setSelectedTemplate(template)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => {
                              setSelectedScheduleTemplate(template.id);
                              setScheduleDialog(true);
                            }}>
                              <Calendar className="mr-2 h-4 w-4" />
                              Schedule
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {template.type === "Custom" && (
                              <>
                                <DropdownMenuItem>
                                  <Edit className="mr-2 h-4 w-4" />
                                  Edit Template
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDuplicateTemplate(template)}>
                                  <Copy className="mr-2 h-4 w-4" />
                                  Duplicate
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-destructive"
                                  onClick={() => handleDeleteTemplate(template)}
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Delete
                                </DropdownMenuItem>
                              </>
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

        {/* Generated Tab */}
        <TabsContent value="generated" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
              <CardDescription>
                Recently generated reports available for download
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Generated By</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.templateName}</TableCell>
                      <TableCell>
                        <CategoryBadge category={report.category} />
                      </TableCell>
                      <TableCell>
                        <FormatBadge format={report.format} />
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={report.status} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {report.fileSize || "-"}
                      </TableCell>
                      <TableCell className="text-sm">
                        {report.generatedBy}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {new Date(report.generatedAt).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {report.status === "Completed" && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" disabled={isExporting}>
                                  {isExporting ? (
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                  ) : (
                                    <Download className="h-4 w-4" />
                                  )}
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem onClick={() => handleExportReport(report, "pdf")}>
                                  <FileText className="mr-2 h-4 w-4" />
                                  Export as PDF
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleExportReport(report, "xlsx")}>
                                  <FileSpreadsheet className="mr-2 h-4 w-4" />
                                  Export as Excel
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleExportReport(report, "csv")}>
                                  <File className="mr-2 h-4 w-4" />
                                  Export as CSV
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                          {report.status === "Failed" && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleRetryReport(report)}
                            >
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                          )}
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSelectedReport(report)}
                          >
                            <Eye className="h-4 w-4" />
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

        {/* Scheduled Tab */}
        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Scheduled Reports</CardTitle>
                <CardDescription>
                  Automated report generation schedules
                </CardDescription>
              </div>
              <Button onClick={() => setScheduleDialog(true)}>
                <Plus className="mr-2 h-4 w-4" />
                New Schedule
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Template</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Next Run</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scheduledReports.map((schedule) => (
                    <TableRow key={schedule.id}>
                      <TableCell className="font-medium">{schedule.templateName}</TableCell>
                      <TableCell>
                        <CategoryBadge category={schedule.category} />
                      </TableCell>
                      <TableCell>
                        <div>
                          <FrequencyBadge frequency={schedule.frequency} />
                          <div className="text-xs text-muted-foreground mt-1">
                            Last: {schedule.lastRun ? new Date(schedule.lastRun).toLocaleDateString() : "Never"}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(schedule.nextRun).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <FormatBadge format={schedule.format} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{schedule.recipients.length}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            schedule.status === "Active"
                              ? "bg-green-100 text-green-800"
                              : "bg-gray-100 text-gray-800"
                          }
                        >
                          {schedule.status === "Active" ? (
                            <>
                              <Play className="mr-1 h-3 w-3" />
                              Active
                            </>
                          ) : (
                            <>
                              <Pause className="mr-1 h-3 w-3" />
                              Paused
                            </>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleRunScheduleNow(schedule)}>
                              <Play className="mr-2 h-4 w-4" />
                              Run Now
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Schedule
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleToggleSchedule(schedule)}>
                              {schedule.status === "Active" ? (
                                <>
                                  <Pause className="mr-2 h-4 w-4" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="mr-2 h-4 w-4" />
                                  Resume
                                </>
                              )}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => handleDeleteSchedule(schedule)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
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
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reportCategories.map((category) => {
              const categoryTemplates = reportTemplates.filter(
                (t) => t.category === category
              );
              const categoryColors: Record<string, string> = {
                Compliance: "bg-green-500",
                Risk: "bg-red-500",
                Audit: "bg-purple-500",
                Controls: "bg-blue-500",
                Executive: "bg-teal-500",
                Regulatory: "bg-orange-500",
              };
              return (
                <Card key={category} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-lg ${categoryColors[category] || "bg-gray-500"} flex items-center justify-center text-white`}>
                        <CategoryIcon category={category} />
                      </div>
                      <div>
                        <CardTitle className="text-base">{category}</CardTitle>
                        <CardDescription className="text-xs">
                          {categoryTemplates.length} report templates
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-bold">{categoryTemplates.length}</span>
                      <span className="text-sm text-muted-foreground">templates</span>
                    </div>
                    <div className="space-y-2">
                      {categoryTemplates.slice(0, 3).map((template) => (
                        <div
                          key={template.id}
                          className="flex items-center justify-between text-sm"
                        >
                          <span className="truncate">{template.name}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openGenerateDialog(template)}
                          >
                            <Play className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                      {categoryTemplates.length > 3 && (
                        <Button variant="link" size="sm" className="w-full">
                          View all {categoryTemplates.length} templates
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* Template Details Dialog */}
      <Dialog open={!!selectedTemplate} onOpenChange={() => setSelectedTemplate(null)}>
        <DialogContent className="max-w-2xl">
          {selectedTemplate && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <CategoryBadge category={selectedTemplate.category} />
                  <Badge variant={selectedTemplate.type === "Standard" ? "secondary" : "outline"}>
                    {selectedTemplate.type}
                  </Badge>
                </div>
                <DialogTitle>{selectedTemplate.name}</DialogTitle>
                <DialogDescription>{selectedTemplate.description}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Created By</Label>
                    <p className="font-medium">{selectedTemplate.createdBy}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Created At</Label>
                    <p className="font-medium">{selectedTemplate.createdAt}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Last Generated</Label>
                    <p className="font-medium">{selectedTemplate.lastGenerated || "Never"}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Total Generations</Label>
                    <p className="font-medium">{selectedTemplate.generatedCount} times</p>
                  </div>
                </div>

                <Separator />

                <div>
                  <Label className="text-sm text-muted-foreground">Available Formats</Label>
                  <div className="flex gap-2 mt-2">
                    {selectedTemplate.format.map((f) => (
                      <FormatBadge key={f} format={f} />
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm text-muted-foreground">Report Sections</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedTemplate.sections.map((section, i) => (
                      <Badge key={i} variant="outline">
                        {section}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <DialogFooter className="mt-6">
                <Button variant="outline" onClick={() => setSelectedTemplate(null)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setSelectedTemplate(null);
                  openGenerateDialog(selectedTemplate);
                }}>
                  <Play className="mr-2 h-4 w-4" />
                  Generate Report
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Generated Report Details Dialog */}
      <Dialog open={!!selectedReport} onOpenChange={() => setSelectedReport(null)}>
        <DialogContent className="max-w-lg">
          {selectedReport && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <StatusBadge status={selectedReport.status} />
                  <FormatBadge format={selectedReport.format} />
                </div>
                <DialogTitle>{selectedReport.templateName}</DialogTitle>
                <DialogDescription>
                  <CategoryBadge category={selectedReport.category} />
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 mt-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm text-muted-foreground">Generated By</Label>
                    <p className="font-medium">{selectedReport.generatedBy}</p>
                  </div>
                  <div>
                    <Label className="text-sm text-muted-foreground">Generated At</Label>
                    <p className="font-medium">
                      {new Date(selectedReport.generatedAt).toLocaleString()}
                    </p>
                  </div>
                  {selectedReport.fileSize && selectedReport.fileSize !== "-" && (
                    <div>
                      <Label className="text-sm text-muted-foreground">File Size</Label>
                      <p className="font-medium">{selectedReport.fileSize}</p>
                    </div>
                  )}
                  {selectedReport.expiresAt && (
                    <div>
                      <Label className="text-sm text-muted-foreground">Expires At</Label>
                      <p className="font-medium">
                        {new Date(selectedReport.expiresAt).toLocaleDateString()}
                      </p>
                    </div>
                  )}
                </div>

                {Object.keys(selectedReport.parameters).length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <Label className="text-sm text-muted-foreground">Parameters</Label>
                      <div className="mt-2 space-y-1">
                        {Object.entries(selectedReport.parameters).map(([key, value]) => (
                          <div key={key} className="flex justify-between text-sm">
                            <span className="text-muted-foreground capitalize">
                              {key.replace(/([A-Z])/g, " $1")}
                            </span>
                            <span className="font-medium">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <DialogFooter className="mt-6">
                <Button variant="outline" onClick={() => setSelectedReport(null)}>
                  Close
                </Button>
                {selectedReport.status === "Completed" && (
                  <Button
                    onClick={() => handleExportReport(selectedReport)}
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
                        Download
                      </>
                    )}
                  </Button>
                )}
                {selectedReport.status === "Failed" && (
                  <Button onClick={() => {
                    handleRetryReport(selectedReport);
                    setSelectedReport(null);
                  }}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Retry
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Generate Report Dialog */}
      <Dialog open={generateDialog} onOpenChange={setGenerateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Generate Report</DialogTitle>
            <DialogDescription>
              {templateToGenerate?.name} - Configure report parameters
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Output Format</Label>
              <Select value={selectedFormat} onValueChange={setSelectedFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {templateToGenerate?.format.map((f) => (
                    <SelectItem key={f} value={f}>
                      {f.toUpperCase()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Date Range</Label>
              <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="last7">Last 7 days</SelectItem>
                  <SelectItem value="last30">Last 30 days</SelectItem>
                  <SelectItem value="last90">Last 90 days</SelectItem>
                  <SelectItem value="thisMonth">This month</SelectItem>
                  <SelectItem value="lastMonth">Last month</SelectItem>
                  <SelectItem value="thisQuarter">This quarter</SelectItem>
                  <SelectItem value="thisYear">This year</SelectItem>
                  <SelectItem value="custom">Custom range</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Include Charts</Label>
              <div className="flex items-center gap-2">
                <Switch checked={includeCharts} onCheckedChange={setIncludeCharts} />
                <span className="text-sm text-muted-foreground">
                  Include visualizations and charts
                </span>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setGenerateDialog(false)} disabled={isGenerating}>
              Cancel
            </Button>
            <Button onClick={handleGenerateReport} disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Generate
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Report Dialog */}
      <Dialog open={scheduleDialog} onOpenChange={setScheduleDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule Report</DialogTitle>
            <DialogDescription>
              Set up automated report generation
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Report Template</Label>
              <Select value={selectedScheduleTemplate} onValueChange={setSelectedScheduleTemplate}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a template" />
                </SelectTrigger>
                <SelectContent>
                  {reportTemplates.map((template) => (
                    <SelectItem key={template.id} value={template.id}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Schedule Name</Label>
              <Input
                placeholder="e.g., Weekly Risk Summary"
                value={scheduleName}
                onChange={(e) => setScheduleName(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Frequency</Label>
                <Select value={scheduleFrequency} onValueChange={setScheduleFrequency}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Time</Label>
                <Input
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Output Format</Label>
              <Select value={scheduleFormat} onValueChange={setScheduleFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="xlsx">Excel</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Recipients</Label>
              <Input
                placeholder="email@example.com, another@example.com"
                value={scheduleRecipients}
                onChange={(e) => setScheduleRecipients(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Separate multiple email addresses with commas
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setScheduleDialog(false)} disabled={isScheduling}>
              Cancel
            </Button>
            <Button onClick={handleScheduleReport} disabled={isScheduling}>
              {isScheduling ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Calendar className="mr-2 h-4 w-4" />
                  Create Schedule
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

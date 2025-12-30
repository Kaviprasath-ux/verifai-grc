"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  Download,
  FileText,
  FilePlus,
  Calendar,
  Clock,
  Play,
  Pause,
  Settings,
  Search,
  CheckCircle2,
  XCircle,
  Loader2,
  CalendarClock,
  FileSpreadsheet,
  FileType,
  Mail,
  Plus,
  Eye,
  Trash2,
  RefreshCw,
  Filter,
} from "lucide-react";
import {
  reportTemplates,
  generatedReports,
  scheduledReports,
  reportCategories,
  getReportStats,
  ReportTemplate,
  GeneratedReport,
  ScheduledReport,
  ReportCategory,
} from "@/lib/dummy-data";

// Status badge for reports
function ReportStatusBadge({ status }: { status: GeneratedReport["status"] }) {
  const config = {
    Completed: { variant: "default" as const, className: "bg-green-100 text-green-800", icon: CheckCircle2 },
    Processing: { variant: "default" as const, className: "bg-blue-100 text-blue-800", icon: Loader2 },
    Failed: { variant: "default" as const, className: "bg-red-100 text-red-800", icon: XCircle },
    Scheduled: { variant: "default" as const, className: "bg-purple-100 text-purple-800", icon: CalendarClock },
  };
  const { className, icon: Icon } = config[status];
  return (
    <Badge variant="outline" className={className}>
      <Icon className={`mr-1 h-3 w-3 ${status === "Processing" ? "animate-spin" : ""}`} />
      {status}
    </Badge>
  );
}

// Type badge for templates
function TypeBadge({ type }: { type: ReportTemplate["type"] }) {
  const config = {
    Standard: "bg-blue-100 text-blue-800",
    Custom: "bg-purple-100 text-purple-800",
    Regulatory: "bg-orange-100 text-orange-800",
  };
  return (
    <Badge variant="outline" className={config[type]}>
      {type}
    </Badge>
  );
}

// Category badge
function CategoryBadge({ category }: { category: ReportCategory }) {
  const config: Record<ReportCategory, string> = {
    Compliance: "bg-green-100 text-green-800",
    Risk: "bg-red-100 text-red-800",
    Audit: "bg-yellow-100 text-yellow-800",
    Controls: "bg-blue-100 text-blue-800",
    Executive: "bg-purple-100 text-purple-800",
    Regulatory: "bg-orange-100 text-orange-800",
  };
  return (
    <Badge variant="outline" className={config[category]}>
      {category}
    </Badge>
  );
}

// Format badge
function FormatBadge({ format }: { format: string }) {
  const config: Record<string, { className: string; icon: typeof FileText }> = {
    PDF: { className: "bg-red-100 text-red-700", icon: FileText },
    Excel: { className: "bg-green-100 text-green-700", icon: FileSpreadsheet },
    Word: { className: "bg-blue-100 text-blue-700", icon: FileType },
    CSV: { className: "bg-gray-100 text-gray-700", icon: FileSpreadsheet },
  };
  const { className, icon: Icon } = config[format] || config.PDF;
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {format}
    </Badge>
  );
}

// Schedule status badge
function ScheduleStatusBadge({ status }: { status: ScheduledReport["status"] }) {
  return status === "Active" ? (
    <Badge variant="outline" className="bg-green-100 text-green-800">
      <Play className="mr-1 h-3 w-3" />
      Active
    </Badge>
  ) : (
    <Badge variant="outline" className="bg-gray-100 text-gray-800">
      <Pause className="mr-1 h-3 w-3" />
      Paused
    </Badge>
  );
}

// Frequency badge
function FrequencyBadge({ frequency }: { frequency: string }) {
  const colors: Record<string, string> = {
    "On-Demand": "bg-gray-100 text-gray-700",
    Daily: "bg-blue-100 text-blue-700",
    Weekly: "bg-cyan-100 text-cyan-700",
    Monthly: "bg-green-100 text-green-700",
    Quarterly: "bg-purple-100 text-purple-700",
    Annual: "bg-orange-100 text-orange-700",
  };
  return (
    <Badge variant="outline" className={colors[frequency] || colors["On-Demand"]}>
      {frequency}
    </Badge>
  );
}

// Template Card Component
function TemplateCard({
  template,
  onGenerate,
  onViewDetails,
}: {
  template: ReportTemplate;
  onGenerate: () => void;
  onViewDetails: () => void;
}) {
  return (
    <Card className="flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-base">{template.name}</CardTitle>
            <CardDescription className="text-sm">{template.description}</CardDescription>
          </div>
          <div className="flex flex-col gap-1 items-end">
            <TypeBadge type={template.type} />
            <CategoryBadge category={template.category} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center">
              <Clock className="mr-1.5 h-3.5 w-3.5" />
              Est. time:
            </span>
            <span>{template.estimatedTime}</span>
          </div>
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center">
              <Calendar className="mr-1.5 h-3.5 w-3.5" />
              Last generated:
            </span>
            <span>{template.lastGenerated || "Never"}</span>
          </div>
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="flex items-center">
              <FileText className="mr-1.5 h-3.5 w-3.5" />
              Generated count:
            </span>
            <span>{template.generatedCount} times</span>
          </div>
          <div className="flex flex-wrap gap-1 mt-2">
            {template.format.map((f) => (
              <FormatBadge key={f} format={f} />
            ))}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <FrequencyBadge frequency={template.frequency} />
            {template.isScheduled && (
              <Badge variant="outline" className="bg-purple-50 text-purple-700">
                <CalendarClock className="mr-1 h-3 w-3" />
                Scheduled
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-3 border-t flex gap-2">
        <Button variant="outline" size="sm" className="flex-1" onClick={onViewDetails}>
          <Eye className="mr-1.5 h-4 w-4" />
          Details
        </Button>
        <Button size="sm" className="flex-1" onClick={onGenerate}>
          <Play className="mr-1.5 h-4 w-4" />
          Generate
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function ComplianceReportsPage() {
  const stats = getReportStats();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate | null>(null);
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [showGenerateDialog, setShowGenerateDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState<GeneratedReport | null>(null);
  const [showReportDetailDialog, setShowReportDetailDialog] = useState(false);
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduledReport | null>(null);
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isToggling, setIsToggling] = useState(false);

  // Filter templates
  const filteredTemplates = reportTemplates.filter((t) => {
    const matchesSearch =
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || t.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Filter reports
  const filteredReports = generatedReports.filter((r) => {
    const matchesSearch = r.templateName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || r.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Filter schedules
  const filteredSchedules = scheduledReports.filter((s) => {
    const matchesSearch = s.templateName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || s.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const formatDateTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "Never";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  // Handler for generating report
  const handleGenerateReport = async () => {
    if (!selectedTemplate) return;

    setIsGenerating(true);
    toast.loading("Generating report...", { id: "generate-report" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Report "${selectedTemplate.name}" generated successfully!`, {
        id: "generate-report",
        description: "You can download it from the Report History tab."
      });
      setShowGenerateDialog(false);
    } catch (error) {
      toast.error("Failed to generate report", {
        id: "generate-report",
        description: "Please try again later."
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Handler for exporting/downloading report
  const handleExportReport = async (report: GeneratedReport) => {
    setIsExporting(true);
    toast.loading(`Downloading ${report.templateName}...`, { id: "export-report" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Report downloaded successfully!", {
        id: "export-report",
        description: `${report.templateName} (${report.format})`
      });
    } catch (error) {
      toast.error("Failed to download report", {
        id: "export-report",
        description: "Please try again later."
      });
    } finally {
      setIsExporting(false);
    }
  };

  // Handler for retrying failed report
  const handleRetryReport = async (report: GeneratedReport) => {
    setIsGenerating(true);
    toast.loading("Retrying report generation...", { id: "retry-report" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Report generation started!", {
        id: "retry-report",
        description: "You will be notified when it's ready."
      });
      setShowReportDetailDialog(false);
    } catch (error) {
      toast.error("Failed to retry report generation", {
        id: "retry-report",
        description: "Please try again later."
      });
    } finally {
      setIsGenerating(false);
    }
  };

  // Handler for toggling schedule status
  const handleToggleSchedule = async (schedule: ScheduledReport) => {
    setIsToggling(true);
    const newStatus = schedule.status === "Active" ? "Paused" : "Active";
    toast.loading(`${newStatus === "Active" ? "Activating" : "Pausing"} schedule...`, { id: "toggle-schedule" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success(`Schedule ${newStatus.toLowerCase()} successfully!`, {
        id: "toggle-schedule",
        description: `"${schedule.templateName}" is now ${newStatus.toLowerCase()}.`
      });
    } catch (error) {
      toast.error("Failed to update schedule", {
        id: "toggle-schedule",
        description: "Please try again later."
      });
    } finally {
      setIsToggling(false);
    }
  };

  // Handler for deleting schedule
  const handleDeleteSchedule = async (schedule: ScheduledReport) => {
    setIsDeleting(true);
    toast.loading("Deleting schedule...", { id: "delete-schedule" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Schedule deleted successfully!", {
        id: "delete-schedule",
        description: `"${schedule.templateName}" schedule has been removed.`
      });
    } catch (error) {
      toast.error("Failed to delete schedule", {
        id: "delete-schedule",
        description: "Please try again later."
      });
    } finally {
      setIsDeleting(false);
    }
  };

  // Handler for creating new template
  const handleCreateTemplate = async () => {
    toast.loading("Creating template...", { id: "create-template" });

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      toast.success("Template created successfully!", {
        id: "create-template",
        description: "Your new report template is ready to use."
      });
    } catch (error) {
      toast.error("Failed to create template", {
        id: "create-template",
        description: "Please try again later."
      });
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Compliance Reports"
        description="Generate, schedule, and manage compliance reports"
      >
        <Button onClick={handleCreateTemplate}>
          <FilePlus className="mr-2 h-4 w-4" />
          Create Template
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Templates</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTemplates}</div>
            <p className="text-xs text-muted-foreground">
              {stats.standardTemplates} standard, {stats.customTemplates} custom, {stats.regulatoryTemplates} regulatory
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Generated Reports</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalGenerated}</div>
            <p className="text-xs text-muted-foreground">
              {stats.completedReports} completed, {stats.processingReports} processing
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Reports</CardTitle>
            <CalendarClock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.scheduledReports}</div>
            <p className="text-xs text-muted-foreground">{stats.activeSchedules} active schedules</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.totalGenerated > 0
                ? Math.round((stats.completedReports / stats.totalGenerated) * 100)
                : 0}
              %
            </div>
            <p className="text-xs text-muted-foreground">{stats.failedReports} failed report(s)</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {generatedReports.filter((r) => {
                const date = new Date(r.generatedAt);
                const now = new Date();
                return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
              }).length}
            </div>
            <p className="text-xs text-muted-foreground">Reports generated in December</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search reports..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-[180px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {reportCategories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="templates" className="space-y-4">
        <TabsList>
          <TabsTrigger value="templates">
            Report Templates ({filteredTemplates.length})
          </TabsTrigger>
          <TabsTrigger value="history">
            Report History ({filteredReports.length})
          </TabsTrigger>
          <TabsTrigger value="scheduled">
            Scheduled Reports ({filteredSchedules.length})
          </TabsTrigger>
        </TabsList>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                onViewDetails={() => {
                  setSelectedTemplate(template);
                  setShowTemplateDialog(true);
                }}
                onGenerate={() => {
                  setSelectedTemplate(template);
                  setShowGenerateDialog(true);
                }}
              />
            ))}
          </div>
          {filteredTemplates.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No report templates match your search criteria
            </div>
          )}
        </TabsContent>

        {/* History Tab */}
        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Generated</TableHead>
                    <TableHead>Generated By</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Expires</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.templateName}</TableCell>
                      <TableCell>
                        <CategoryBadge category={report.category} />
                      </TableCell>
                      <TableCell>
                        <ReportStatusBadge status={report.status} />
                      </TableCell>
                      <TableCell>
                        <FormatBadge format={report.format} />
                      </TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {formatDateTime(report.generatedAt)}
                      </TableCell>
                      <TableCell className="text-sm">{report.generatedBy}</TableCell>
                      <TableCell className="text-sm">{report.fileSize}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {formatDate(report.expiresAt)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedReport(report);
                              setShowReportDetailDialog(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {report.status === "Completed" && report.downloadUrl && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleExportReport(report)}
                              disabled={isExporting}
                            >
                              {isExporting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <Download className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                          {report.status === "Failed" && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRetryReport(report)}
                              disabled={isGenerating}
                            >
                              {isGenerating ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                              ) : (
                                <RefreshCw className="h-4 w-4" />
                              )}
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          {filteredReports.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No generated reports match your search criteria
            </div>
          )}
        </TabsContent>

        {/* Scheduled Tab */}
        <TabsContent value="scheduled" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Scheduled Reports</CardTitle>
                  <CardDescription>Manage automated report generation schedules</CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Schedule
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Next Run</TableHead>
                    <TableHead>Last Run</TableHead>
                    <TableHead>Format</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredSchedules.map((schedule) => (
                    <TableRow key={schedule.id}>
                      <TableCell className="font-medium">{schedule.templateName}</TableCell>
                      <TableCell>
                        <CategoryBadge category={schedule.category} />
                      </TableCell>
                      <TableCell>
                        <FrequencyBadge frequency={schedule.frequency} />
                      </TableCell>
                      <TableCell className="text-sm">{formatDateTime(schedule.nextRun)}</TableCell>
                      <TableCell className="text-muted-foreground text-sm">
                        {schedule.lastRun ? formatDateTime(schedule.lastRun) : "Never"}
                      </TableCell>
                      <TableCell>
                        <FormatBadge format={schedule.format} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                          <span className="text-sm">{schedule.recipients.length} recipient(s)</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <ScheduleStatusBadge status={schedule.status} />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedSchedule(schedule);
                              setShowScheduleDialog(true);
                            }}
                          >
                            <Settings className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleToggleSchedule(schedule)}
                            disabled={isToggling}
                          >
                            {isToggling ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : schedule.status === "Active" ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-red-600"
                            onClick={() => handleDeleteSchedule(schedule)}
                            disabled={isDeleting}
                          >
                            {isDeleting ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Trash2 className="h-4 w-4" />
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
          {filteredSchedules.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No scheduled reports match your search criteria
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Template Detail Dialog */}
      <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Report Template Details</DialogTitle>
            <DialogDescription>View template configuration and sections</DialogDescription>
          </DialogHeader>
          {selectedTemplate ? (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">{selectedTemplate.name}</h3>
                <p className="text-muted-foreground">{selectedTemplate.description}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  <TypeBadge type={selectedTemplate.type} />
                  <CategoryBadge category={selectedTemplate.category} />
                  <FrequencyBadge frequency={selectedTemplate.frequency} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Created By</Label>
                  <p>{selectedTemplate.createdBy}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Created On</Label>
                  <p>{formatDate(selectedTemplate.createdAt)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Last Generated</Label>
                  <p>{formatDate(selectedTemplate.lastGenerated)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Total Generated</Label>
                  <p>{selectedTemplate.generatedCount} times</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Estimated Time</Label>
                  <p>{selectedTemplate.estimatedTime}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Available Formats</Label>
                  <div className="flex gap-1 mt-1">
                    {selectedTemplate.format.map((f) => (
                      <FormatBadge key={f} format={f} />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-muted-foreground">Report Sections</Label>
                <div className="mt-2 space-y-1">
                  {selectedTemplate.sections.map((section, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm">
                      <span className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs">
                        {idx + 1}
                      </span>
                      {section}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label className="text-muted-foreground">Parameters</Label>
                <div className="mt-2 space-y-2">
                  {selectedTemplate.parameters.map((param) => (
                    <div key={param.name} className="flex items-center justify-between text-sm p-2 bg-muted rounded">
                      <div>
                        <span className="font-medium">{param.label}</span>
                        <span className="text-muted-foreground ml-2">({param.type})</span>
                      </div>
                      {param.required && (
                        <Badge variant="outline" className="text-xs">
                          Required
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTemplateDialog(false)}>
              Close
            </Button>
            <Button
              onClick={() => {
                setShowTemplateDialog(false);
                setShowGenerateDialog(true);
              }}
            >
              <Play className="mr-2 h-4 w-4" />
              Generate Report
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Generate Report Dialog */}
      <Dialog open={showGenerateDialog} onOpenChange={setShowGenerateDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Generate Report</DialogTitle>
            <DialogDescription>
              {selectedTemplate?.name} - Configure parameters and generate
            </DialogDescription>
          </DialogHeader>
          {selectedTemplate ? (
            <div className="space-y-4">
              {selectedTemplate.parameters.map((param) => (
                <div key={param.name} className="space-y-2">
                  <Label>
                    {param.label}
                    {param.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  {param.type === "date-range" ? (
                    <div className="grid grid-cols-2 gap-2">
                      <Input type="date" placeholder="Start date" />
                      <Input type="date" placeholder="End date" />
                    </div>
                  ) : param.type === "select" ? (
                    <Select defaultValue={param.defaultValue}>
                      <SelectTrigger>
                        <SelectValue placeholder={`Select ${param.label.toLowerCase()}`} />
                      </SelectTrigger>
                      <SelectContent>
                        {param.options?.map((opt) => (
                          <SelectItem key={opt} value={opt}>
                            {opt}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : param.type === "multi-select" ? (
                    <div className="border rounded-md p-3 space-y-2 max-h-32 overflow-y-auto">
                      {param.options?.map((opt) => (
                        <div key={opt} className="flex items-center gap-2">
                          <Checkbox id={`${param.name}-${opt}`} />
                          <label htmlFor={`${param.name}-${opt}`} className="text-sm">
                            {opt}
                          </label>
                        </div>
                      ))}
                    </div>
                  ) : param.type === "checkbox" ? (
                    <div className="flex items-center gap-2">
                      <Checkbox id={param.name} />
                      <label htmlFor={param.name} className="text-sm">
                        {param.label}
                      </label>
                    </div>
                  ) : null}
                </div>
              ))}

              <div className="space-y-2">
                <Label>Output Format</Label>
                <Select defaultValue={selectedTemplate.format[0]}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedTemplate.format.map((f) => (
                      <SelectItem key={f} value={f}>
                        {f}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="p-3 bg-muted rounded-md text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  Estimated generation time: {selectedTemplate.estimatedTime}
                </div>
              </div>
            </div>
          ) : null}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowGenerateDialog(false)}
              disabled={isGenerating}
            >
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
                  Generate Now
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Report Detail Dialog */}
      <Dialog open={showReportDetailDialog} onOpenChange={setShowReportDetailDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Generated Report Details</DialogTitle>
            <DialogDescription>View report information and download</DialogDescription>
          </DialogHeader>
          {selectedReport ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold">{selectedReport.templateName}</h3>
                <div className="flex gap-2">
                  <ReportStatusBadge status={selectedReport.status} />
                  <CategoryBadge category={selectedReport.category} />
                  <FormatBadge format={selectedReport.format} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Generated At</Label>
                  <p>{formatDateTime(selectedReport.generatedAt)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Generated By</Label>
                  <p>{selectedReport.generatedBy}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">File Size</Label>
                  <p>{selectedReport.fileSize}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Expires</Label>
                  <p>{formatDate(selectedReport.expiresAt)}</p>
                </div>
              </div>

              <div>
                <Label className="text-muted-foreground">Parameters Used</Label>
                <div className="mt-2 p-3 bg-muted rounded-md text-sm space-y-1">
                  {Object.entries(selectedReport.parameters).map(([key, value]) => (
                    <div key={key} className="flex justify-between">
                      <span className="text-muted-foreground capitalize">{key}:</span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedReport.status === "Failed" && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md text-sm text-red-700">
                  <p className="font-medium">Generation Failed</p>
                  <p className="text-red-600">An error occurred while generating this report. Please try again.</p>
                </div>
              )}
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowReportDetailDialog(false)}>
              Close
            </Button>
            {selectedReport?.status === "Completed" && selectedReport.downloadUrl && (
              <Button
                onClick={() => selectedReport && handleExportReport(selectedReport)}
                disabled={isExporting}
              >
                {isExporting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </>
                )}
              </Button>
            )}
            {selectedReport?.status === "Failed" && (
              <Button
                onClick={() => selectedReport && handleRetryReport(selectedReport)}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Retrying...
                  </>
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Retry Generation
                  </>
                )}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Schedule Detail Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Schedule Configuration</DialogTitle>
            <DialogDescription>View and edit scheduled report settings</DialogDescription>
          </DialogHeader>
          {selectedSchedule ? (
            <div className="space-y-4">
              <div className="space-y-2">
                <h3 className="font-semibold">{selectedSchedule.templateName}</h3>
                <div className="flex gap-2">
                  <ScheduleStatusBadge status={selectedSchedule.status} />
                  <CategoryBadge category={selectedSchedule.category} />
                  <FrequencyBadge frequency={selectedSchedule.frequency} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Next Run</Label>
                  <p>{formatDateTime(selectedSchedule.nextRun)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Last Run</Label>
                  <p>{selectedSchedule.lastRun ? formatDateTime(selectedSchedule.lastRun) : "Never"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Output Format</Label>
                  <div className="mt-1">
                    <FormatBadge format={selectedSchedule.format} />
                  </div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Created By</Label>
                  <p>{selectedSchedule.createdBy}</p>
                </div>
              </div>

              <div>
                <Label className="text-muted-foreground">Recipients</Label>
                <div className="mt-2 space-y-1">
                  {selectedSchedule.recipients.map((email) => (
                    <div key={email} className="flex items-center gap-2 text-sm p-2 bg-muted rounded">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      {email}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>
              Close
            </Button>
            <Button>
              <Settings className="mr-2 h-4 w-4" />
              Edit Schedule
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

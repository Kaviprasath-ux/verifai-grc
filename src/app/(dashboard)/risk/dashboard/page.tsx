"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Shield,
  Activity,
  Target,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Eye,
  RefreshCw,
  Calendar,
  User,
  Building2,
  FileWarning,
  ShieldCheck,
  ShieldAlert,
  ShieldX,
  Minus,
  Loader2,
  Download,
  Plus,
  FileSpreadsheet,
} from "lucide-react";
import {
  getRiskDashboardStats,
  getTopRisks,
  getRecentRiskActivities,
  riskTrendData,
  riskHeatMapData,
  risksByCategory,
  risksByDepartment,
  type Risk,
  type RiskActivity,
  type RiskSeverity,
  type RiskStatus as RiskStatusType,
} from "@/lib/dummy-data";

// Format date
function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Format relative time
function formatRelativeTime(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 1) return "Just now";
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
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
function StatusBadge({ status }: { status: RiskStatusType }) {
  const config: Record<RiskStatusType, { className: string; icon: React.ElementType }> = {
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

// Activity action badge
function ActionBadge({ action }: { action: RiskActivity["action"] }) {
  const config: Record<RiskActivity["action"], { label: string; className: string }> = {
    created: { label: "Created", className: "bg-blue-100 text-blue-800" },
    updated: { label: "Updated", className: "bg-purple-100 text-purple-800" },
    assessed: { label: "Assessed", className: "bg-cyan-100 text-cyan-800" },
    mitigated: { label: "Mitigated", className: "bg-green-100 text-green-800" },
    escalated: { label: "Escalated", className: "bg-red-100 text-red-800" },
    closed: { label: "Closed", className: "bg-gray-100 text-gray-800" },
    reopened: { label: "Reopened", className: "bg-orange-100 text-orange-800" },
  };
  const { label, className } = config[action];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Heat map cell color
function getHeatMapColor(likelihood: number, impact: number): string {
  const score = likelihood * impact;
  if (score >= 20) return "bg-red-600 text-white";
  if (score >= 15) return "bg-red-500 text-white";
  if (score >= 10) return "bg-orange-500 text-white";
  if (score >= 5) return "bg-yellow-400 text-black";
  return "bg-green-400 text-black";
}

// Get heat map cell data
function getHeatMapCell(likelihood: number, impact: number) {
  return riskHeatMapData.find((cell) => cell.likelihood === likelihood && cell.impact === impact);
}

export default function RiskDashboardPage() {
  // State management
  const [selectedTab, setSelectedTab] = useState("overview");
  const [isLoading, setIsLoading] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  // Dashboard data state
  const [stats, setStats] = useState(getRiskDashboardStats());
  const [topRisks, setTopRisks] = useState(getTopRisks(5));
  const [recentActivities, setRecentActivities] = useState(getRecentRiskActivities(8));

  // Handler for adding new risk
  const handleAddRisk = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("New risk created successfully", {
        description: "Risk has been added to the register",
      });
      // In real app, would navigate to risk creation form or open modal
    } catch (error) {
      toast.error("Failed to create risk", {
        description: "Please try again later",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Handler for refreshing dashboard data
  const handleRefresh = async () => {
    setIsRefreshing(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setStats(getRiskDashboardStats());
      setTopRisks(getTopRisks(5));
      setRecentActivities(getRecentRiskActivities(8));
      toast.success("Dashboard refreshed", {
        description: "All data has been updated",
      });
    } catch (error) {
      toast.error("Failed to refresh dashboard", {
        description: "Please try again later",
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  // Handler for exporting dashboard data
  const handleExport = async () => {
    setIsExporting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Export successful", {
        description: "Risk dashboard data has been exported to CSV",
      });
      // In real app, would trigger actual file download
    } catch (error) {
      toast.error("Export failed", {
        description: "Please try again later",
      });
    } finally {
      setIsExporting(false);
    }
  };

  // Handler for viewing all risks
  const handleViewAllRisks = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.info("Navigating to risk register");
      // In real app, would navigate to risk register page
    } catch (error) {
      toast.error("Navigation failed");
    } finally {
      setIsLoading(false);
    }
  };

  // Handler for viewing all activities
  const handleViewAllActivities = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.info("Navigating to activity log");
      // In real app, would navigate to activity log page
    } catch (error) {
      toast.error("Navigation failed");
    } finally {
      setIsLoading(false);
    }
  };

  // Handler for generating report
  const handleGenerateReport = async () => {
    setIsLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Report generated successfully", {
        description: "Risk analysis report is ready for download",
      });
      // In real app, would trigger report generation
    } catch (error) {
      toast.error("Failed to generate report");
    } finally {
      setIsLoading(false);
    }
  };

  // Calculate max values for charts
  const maxCategoryTotal = Math.max(...risksByCategory.map((c) => c.total));
  const maxDepartmentTotal = Math.max(...risksByDepartment.map((d) => d.total));
  const maxTrendValue = Math.max(...riskTrendData.map((t) => t.totalRisks));

  // Get trend direction
  const currentMonth = riskTrendData[riskTrendData.length - 1];
  const previousMonth = riskTrendData[riskTrendData.length - 2];
  const riskTrend = currentMonth.totalRisks - previousMonth.totalRisks;
  const mitigationTrend = currentMonth.mitigatedRisks - previousMonth.mitigatedRisks;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Risk Dashboard"
        description="Overview of organizational risk posture and key metrics"
      >
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            {isRefreshing ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="h-4 w-4 mr-2" />
            )}
            Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleGenerateReport}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <FileSpreadsheet className="h-4 w-4 mr-2" />
            )}
            Generate Report
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleExport}
            disabled={isExporting}
          >
            {isExporting ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Download className="h-4 w-4 mr-2" />
            )}
            Export
          </Button>
          <Button
            size="sm"
            onClick={handleAddRisk}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
            ) : (
              <Plus className="h-4 w-4 mr-2" />
            )}
            Add Risk
          </Button>
        </div>
      </PageHeader>

      {/* Key Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Risks</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRisks}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              {riskTrend > 0 ? (
                <>
                  <ArrowUpRight className="h-3 w-3 text-red-500 mr-1" />
                  <span className="text-red-500">+{riskTrend}</span>
                </>
              ) : riskTrend < 0 ? (
                <>
                  <ArrowDownRight className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-green-500">{riskTrend}</span>
                </>
              ) : (
                <span>No change</span>
              )}
              <span className="ml-1">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-200 dark:border-red-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Critical Risks</CardTitle>
            <ShieldX className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.criticalRisks}</div>
            <div className="text-xs text-muted-foreground mt-1">
              Requires immediate attention
            </div>
          </CardContent>
        </Card>

        <Card className="border-orange-200 dark:border-orange-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">High Risks</CardTitle>
            <ShieldAlert className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.highRisks}</div>
            <div className="text-xs text-muted-foreground mt-1">
              Priority monitoring required
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 dark:border-green-900">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Mitigated</CardTitle>
            <ShieldCheck className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.mitigatedRisks}</div>
            <div className="flex items-center text-xs text-muted-foreground mt-1">
              {mitigationTrend > 0 ? (
                <>
                  <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                  <span className="text-green-500">+{mitigationTrend}</span>
                </>
              ) : (
                <span>No change</span>
              )}
              <span className="ml-1">this month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Secondary Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Medium Risks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-yellow-600">{stats.mediumRisks}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Low Risks</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-green-600">{stats.lowRisks}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Open</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-blue-600">{stats.openRisks}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-purple-600">{stats.inProgressRisks}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Risk Reduction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-emerald-600">{stats.riskReduction}%</div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={selectedTab} onValueChange={setSelectedTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="heatmap">Heat Map</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Top Risks */}
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  Top Risks
                </CardTitle>
                <CardDescription>Highest priority risks requiring attention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topRisks.map((risk, index) => (
                    <div key={risk.id} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-medium text-sm truncate">{risk.name}</span>
                          <SeverityBadge severity={risk.severity} />
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <span>{risk.riskId}</span>
                          <span>|</span>
                          <span>{risk.department}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex items-center gap-1 text-xs">
                            <span className="text-muted-foreground">Inherent:</span>
                            <span className="font-medium">{risk.inherentRiskScore}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs">
                            <span className="text-muted-foreground">Residual:</span>
                            <span className="font-medium">{risk.residualRiskScore}</span>
                          </div>
                          <StatusBadge status={risk.status} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={handleViewAllRisks}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Eye className="h-4 w-4 mr-2" />
                  )}
                  View All Risks
                </Button>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="md:col-span-1">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-500" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Latest risk management activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                        <User className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium">{activity.user}</span>
                          <ActionBadge action={activity.action} />
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{activity.riskName}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          <Clock className="h-3 w-3 inline mr-1" />
                          {formatRelativeTime(activity.timestamp)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={handleViewAllActivities}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Activity className="h-4 w-4 mr-2" />
                  )}
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Risk Score Summary */}
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Average Inherent Risk Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-bold">{stats.avgInherentScore}</div>
                  <div className="flex-1">
                    <Progress value={(stats.avgInherentScore / 25) * 100} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Max score: 25</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Average Residual Risk Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-bold">{stats.avgResidualScore}</div>
                  <div className="flex-1">
                    <Progress value={(stats.avgResidualScore / 25) * 100} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">After controls</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Assessments Due (30 days)</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4">
                  <div className="text-3xl font-bold">{stats.assessmentsDue}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>Upcoming reviews</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="heatmap" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Risk Heat Map
              </CardTitle>
              <CardDescription>Distribution of risks by likelihood and impact</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="min-w-[600px]">
                  {/* Header */}
                  <div className="flex">
                    <div className="w-32"></div>
                    <div className="flex-1 grid grid-cols-5 gap-1 text-center text-sm font-medium mb-2">
                      <div>Insignificant (1)</div>
                      <div>Minor (2)</div>
                      <div>Moderate (3)</div>
                      <div>Major (4)</div>
                      <div>Catastrophic (5)</div>
                    </div>
                  </div>
                  {/* Heat Map Grid */}
                  <div className="space-y-1">
                    {[5, 4, 3, 2, 1].map((likelihood) => (
                      <div key={likelihood} className="flex items-center">
                        <div className="w-32 text-sm font-medium pr-2 text-right">
                          {likelihood === 5 && "Almost Certain (5)"}
                          {likelihood === 4 && "Likely (4)"}
                          {likelihood === 3 && "Possible (3)"}
                          {likelihood === 2 && "Unlikely (2)"}
                          {likelihood === 1 && "Rare (1)"}
                        </div>
                        <div className="flex-1 grid grid-cols-5 gap-1">
                          {[1, 2, 3, 4, 5].map((impact) => {
                            const cell = getHeatMapCell(likelihood, impact);
                            const count = cell?.count || 0;
                            return (
                              <div
                                key={`${likelihood}-${impact}`}
                                className={`h-16 flex flex-col items-center justify-center rounded ${getHeatMapColor(likelihood, impact)} transition-all hover:scale-105 cursor-pointer`}
                                title={`Likelihood: ${likelihood}, Impact: ${impact}, Risks: ${count}`}
                              >
                                <span className="text-lg font-bold">{count}</span>
                                <span className="text-xs opacity-80">{likelihood * impact}</span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Legend */}
                  <div className="flex items-center justify-center gap-4 mt-6 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-green-400"></div>
                      <span>Low (1-4)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-yellow-400"></div>
                      <span>Medium (5-9)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-orange-500"></div>
                      <span>High (10-14)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-red-500"></div>
                      <span>Very High (15-19)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded bg-red-600"></div>
                      <span>Critical (20-25)</span>
                    </div>
                  </div>
                  <div className="text-center mt-4">
                    <p className="text-sm text-muted-foreground">
                      <strong>Impact</strong> (Horizontal) vs <strong>Likelihood</strong> (Vertical)
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Risk Trends (12 Months)
              </CardTitle>
              <CardDescription>Historical risk counts and mitigation progress</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Total Risks Trend */}
                <div>
                  <h4 className="text-sm font-medium mb-3">Total Risks Over Time</h4>
                  <div className="flex items-end gap-1 h-32">
                    {riskTrendData.map((month, index) => (
                      <div key={month.month} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-blue-500 rounded-t transition-all hover:bg-blue-600"
                          style={{ height: `${(month.totalRisks / maxTrendValue) * 100}%` }}
                          title={`${month.month}: ${month.totalRisks} risks`}
                        ></div>
                        <span className="text-xs text-muted-foreground transform -rotate-45 origin-left whitespace-nowrap">
                          {month.month.slice(0, 3)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Severity Distribution Over Time */}
                <div>
                  <h4 className="text-sm font-medium mb-3">Risk Severity Distribution</h4>
                  <div className="space-y-2">
                    {riskTrendData.slice(-6).map((month) => (
                      <div key={month.month} className="flex items-center gap-2">
                        <span className="text-xs w-16 text-muted-foreground">{month.month.slice(0, 3)}</span>
                        <div className="flex-1 flex h-6 rounded overflow-hidden">
                          <div
                            className="bg-red-500"
                            style={{ width: `${(month.criticalRisks / month.totalRisks) * 100}%` }}
                            title={`Critical: ${month.criticalRisks}`}
                          ></div>
                          <div
                            className="bg-orange-500"
                            style={{ width: `${(month.highRisks / month.totalRisks) * 100}%` }}
                            title={`High: ${month.highRisks}`}
                          ></div>
                          <div
                            className="bg-yellow-400"
                            style={{ width: `${(month.mediumRisks / month.totalRisks) * 100}%` }}
                            title={`Medium: ${month.mediumRisks}`}
                          ></div>
                          <div
                            className="bg-green-400"
                            style={{ width: `${(month.lowRisks / month.totalRisks) * 100}%` }}
                            title={`Low: ${month.lowRisks}`}
                          ></div>
                        </div>
                        <span className="text-xs w-8 text-right">{month.totalRisks}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded bg-red-500"></div>
                      <span>Critical</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded bg-orange-500"></div>
                      <span>High</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded bg-yellow-400"></div>
                      <span>Medium</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <div className="w-3 h-3 rounded bg-green-400"></div>
                      <span>Low</span>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Mitigation Progress */}
                <div>
                  <h4 className="text-sm font-medium mb-3">Mitigation Progress</h4>
                  <div className="flex items-end gap-1 h-24">
                    {riskTrendData.map((month) => (
                      <div key={month.month} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-green-500 rounded-t transition-all hover:bg-green-600"
                          style={{ height: `${(month.mitigatedRisks / 70) * 100}%` }}
                          title={`${month.month}: ${month.mitigatedRisks} mitigated`}
                        ></div>
                        <span className="text-xs text-muted-foreground">{month.month.slice(0, 3)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* By Category */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileWarning className="h-5 w-5" />
                  Risks by Category
                </CardTitle>
                <CardDescription>Distribution across risk categories</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {risksByCategory.map((category) => (
                    <div key={category.categoryCode}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{category.category}</span>
                        <span className="text-sm text-muted-foreground">{category.total} risks</span>
                      </div>
                      <div className="flex h-4 rounded overflow-hidden bg-muted">
                        {category.critical > 0 && (
                          <div
                            className="bg-red-500"
                            style={{ width: `${(category.critical / maxCategoryTotal) * 100}%` }}
                            title={`Critical: ${category.critical}`}
                          ></div>
                        )}
                        {category.high > 0 && (
                          <div
                            className="bg-orange-500"
                            style={{ width: `${(category.high / maxCategoryTotal) * 100}%` }}
                            title={`High: ${category.high}`}
                          ></div>
                        )}
                        {category.medium > 0 && (
                          <div
                            className="bg-yellow-400"
                            style={{ width: `${(category.medium / maxCategoryTotal) * 100}%` }}
                            title={`Medium: ${category.medium}`}
                          ></div>
                        )}
                        {category.low > 0 && (
                          <div
                            className="bg-green-400"
                            style={{ width: `${(category.low / maxCategoryTotal) * 100}%` }}
                            title={`Low: ${category.low}`}
                          ></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* By Department */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Risks by Department
                </CardTitle>
                <CardDescription>Risk ownership across departments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {risksByDepartment.map((dept) => (
                    <div key={dept.departmentCode}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium">{dept.department}</span>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {dept.mitigated}/{dept.total} mitigated
                          </Badge>
                        </div>
                      </div>
                      <div className="flex h-4 rounded overflow-hidden bg-muted">
                        {dept.critical > 0 && (
                          <div
                            className="bg-red-500"
                            style={{ width: `${(dept.critical / maxDepartmentTotal) * 100}%` }}
                            title={`Critical: ${dept.critical}`}
                          ></div>
                        )}
                        {dept.high > 0 && (
                          <div
                            className="bg-orange-500"
                            style={{ width: `${(dept.high / maxDepartmentTotal) * 100}%` }}
                            title={`High: ${dept.high}`}
                          ></div>
                        )}
                        {dept.medium > 0 && (
                          <div
                            className="bg-yellow-400"
                            style={{ width: `${(dept.medium / maxDepartmentTotal) * 100}%` }}
                            title={`Medium: ${dept.medium}`}
                          ></div>
                        )}
                        {dept.low > 0 && (
                          <div
                            className="bg-green-400"
                            style={{ width: `${(dept.low / maxDepartmentTotal) * 100}%` }}
                            title={`Low: ${dept.low}`}
                          ></div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Status Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Risk Status Distribution</CardTitle>
              <CardDescription>Current status of all risks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-5">
                <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                  <AlertCircle className="h-8 w-8 mx-auto mb-2 text-blue-500" />
                  <div className="text-2xl font-bold text-blue-600">{stats.openRisks}</div>
                  <div className="text-sm text-muted-foreground">Open</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-900/20">
                  <RefreshCw className="h-8 w-8 mx-auto mb-2 text-purple-500" />
                  <div className="text-2xl font-bold text-purple-600">{stats.inProgressRisks}</div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-900/20">
                  <CheckCircle2 className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-bold text-green-600">{stats.mitigatedRisks}</div>
                  <div className="text-sm text-muted-foreground">Mitigated</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-gray-50 dark:bg-gray-800">
                  <Minus className="h-8 w-8 mx-auto mb-2 text-gray-500" />
                  <div className="text-2xl font-bold text-gray-600">{stats.acceptedRisks}</div>
                  <div className="text-sm text-muted-foreground">Accepted</div>
                </div>
                <div className="text-center p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <XCircle className="h-8 w-8 mx-auto mb-2 text-slate-500" />
                  <div className="text-2xl font-bold text-slate-600">{stats.closedRisks}</div>
                  <div className="text-sm text-muted-foreground">Closed</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

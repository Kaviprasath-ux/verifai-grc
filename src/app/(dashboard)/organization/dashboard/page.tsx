"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import {
  Users,
  AlertTriangle,
  Shield,
  ClipboardCheck,
  TrendingUp,
  TrendingDown,
  Plus,
  FileText,
  Download,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";

const stats = [
  {
    title: "Total Risks",
    value: "84",
    change: "+12%",
    trend: "up",
    icon: AlertTriangle,
  },
  {
    title: "Active Controls",
    value: "156",
    change: "+5%",
    trend: "up",
    icon: Shield,
  },
  {
    title: "Pending Assessments",
    value: "23",
    change: "-8%",
    trend: "down",
    icon: ClipboardCheck,
  },
  {
    title: "Active Users",
    value: "42",
    change: "+3%",
    trend: "up",
    icon: Users,
  },
];

const initialActivities = [
  { action: "New risk created", user: "John Doe", time: "2 min ago" },
  { action: "Control updated", user: "Jane Smith", time: "15 min ago" },
  { action: "Assessment completed", user: "Bob Wilson", time: "1 hour ago" },
  { action: "Framework added", user: "Alice Brown", time: "2 hours ago" },
];

export default function OrganizationDashboard() {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [activities, setActivities] = useState(initialActivities);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    toast.info("Refreshing dashboard data...");

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      toast.success("Dashboard data refreshed successfully");
    } catch (error) {
      toast.error("Failed to refresh dashboard data");
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleCreateRisk = async () => {
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1000)),
      {
        loading: "Creating new risk...",
        success: "Risk created successfully",
        error: "Failed to create risk",
      }
    );
  };

  const handleCreateAssessment = async () => {
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1000)),
      {
        loading: "Creating new assessment...",
        success: "Assessment created successfully",
        error: "Failed to create assessment",
      }
    );
  };

  const handleGenerateReport = async () => {
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1500)),
      {
        loading: "Generating compliance report...",
        success: "Report generated successfully",
        error: "Failed to generate report",
      }
    );
  };

  const handleExport = async () => {
    setIsExporting(true);

    try {
      // Simulate data export
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Create mock CSV data
      const csvData = [
        ["Metric", "Value", "Change", "Trend"],
        ["Total Risks", "84", "+12%", "up"],
        ["Active Controls", "156", "+5%", "up"],
        ["Pending Assessments", "23", "-8%", "down"],
        ["Active Users", "42", "+3%", "up"],
        ["", "", "", ""],
        ["Risk Distribution", "", "", ""],
        ["High Risk", "21", "", ""],
        ["Medium Risk", "42", "", ""],
        ["Low Risk", "21", "", ""],
      ].map(row => row.join(",")).join("\n");

      // Create and download file
      const blob = new Blob([csvData], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `dashboard-export-${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);

      toast.success("Dashboard data exported successfully");
    } catch (error) {
      toast.error("Failed to export dashboard data");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Organization Dashboard"
        description="Overview of your organization's GRC status"
      >
        <div className="flex items-center gap-2">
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
        </div>
      </PageHeader>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-3 mb-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleCreateRisk}>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold text-sm">Create Risk</h3>
              <p className="text-xs text-muted-foreground">Add a new risk item</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
              <Plus className="h-5 w-5 text-red-600 dark:text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleCreateAssessment}>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold text-sm">New Assessment</h3>
              <p className="text-xs text-muted-foreground">Start a new assessment</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
              <ClipboardCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={handleGenerateReport}>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <h3 className="font-semibold text-sm">Generate Report</h3>
              <p className="text-xs text-muted-foreground">Compliance overview</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
              <FileText className="h-5 w-5 text-green-600 dark:text-green-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {stat.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 text-green-500" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-500" />
                )}
                <span
                  className={
                    stat.trend === "up" ? "text-green-500" : "text-red-500"
                  }
                >
                  {stat.change}
                </span>{" "}
                from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Risk Distribution and Recent Activities */}
      <div className="grid gap-4 md:grid-cols-2 mt-6">
        <Card>
          <CardHeader>
            <CardTitle>Risk Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">High Risk</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-1/4 bg-red-500 rounded-full" />
                  </div>
                  <span className="text-sm font-medium">21</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Medium Risk</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-yellow-500 rounded-full" />
                  </div>
                  <span className="text-sm font-medium">42</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Low Risk</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-1/4 bg-green-500 rounded-full" />
                  </div>
                  <span className="text-sm font-medium">21</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      by {activity.user}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {activity.time}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

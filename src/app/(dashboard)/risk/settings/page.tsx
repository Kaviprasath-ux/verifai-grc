"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import {
  Settings,
  Calculator,
  ClipboardCheck,
  Shield,
  AlertTriangle,
  BarChart3,
  ChevronRight,
  Plus,
  Edit,
  Trash2,
  Save,
  Bell,
  Plug,
  Workflow,
  Tag,
  Grid3X3,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Play,
  Pause,
  RefreshCw,
  Lock,
  Eye,
  Loader2,
} from "lucide-react";
import {
  riskSettingsCategories,
  riskCategoryConfigs,
  riskLikelihoodLevels,
  riskImpactLevels,
  riskMatrixThresholds,
  riskWorkflows,
  riskNotificationRules,
  riskIntegrations,
  getRiskSettingsStats,
  type RiskSettingCategory,
  type RiskSetting,
  type RiskCategoryConfig,
  type RiskWorkflow,
  type RiskNotificationRule,
  type RiskIntegration,
} from "@/lib/dummy-data";

// Integration status badge
function IntegrationStatusBadge({ status }: { status: RiskIntegration["status"] }) {
  const config = {
    connected: { label: "Connected", className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400", icon: CheckCircle2 },
    disconnected: { label: "Disconnected", className: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400", icon: XCircle },
    error: { label: "Error", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400", icon: AlertCircle },
    pending: { label: "Pending Setup", className: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400", icon: Clock },
  };
  const { label, className, icon: Icon } = config[status];
  return (
    <Badge variant="secondary" className={className}>
      <Icon className="h-3 w-3 mr-1" />
      {label}
    </Badge>
  );
}

// Integration type badge
function IntegrationTypeBadge({ type }: { type: RiskIntegration["type"] }) {
  const config: Record<string, { label: string; className: string }> = {
    grc_platform: { label: "GRC Platform", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
    ticketing: { label: "Ticketing", className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
    compliance: { label: "Compliance", className: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400" },
    threat_intel: { label: "Threat Intel", className: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400" },
    vulnerability: { label: "Vulnerability", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
    siem: { label: "SIEM", className: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900/30 dark:text-cyan-400" },
  };
  const { label, className } = config[type] || { label: type, className: "bg-gray-100 text-gray-800" };
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Workflow trigger badge
function TriggerBadge({ trigger }: { trigger: RiskWorkflow["trigger"] }) {
  const config: Record<string, { label: string; className: string }> = {
    risk_created: { label: "Risk Created", className: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" },
    risk_updated: { label: "Risk Updated", className: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400" },
    assessment_due: { label: "Assessment Due", className: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400" },
    response_overdue: { label: "Response Overdue", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
    threshold_exceeded: { label: "Threshold Exceeded", className: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400" },
    periodic_review: { label: "Periodic Review", className: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400" },
  };
  const { label, className } = config[trigger];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Channel badges
function ChannelBadges({ channels }: { channels: RiskNotificationRule["channels"] }) {
  const icons: Record<string, string> = {
    email: "Email",
    in_app: "In-App",
    slack: "Slack",
    teams: "Teams",
  };
  return (
    <div className="flex gap-1 flex-wrap">
      {channels.map((ch) => (
        <Badge key={ch} variant="outline" className="text-xs">
          {icons[ch]}
        </Badge>
      ))}
    </div>
  );
}

// Get icon for category
function getCategoryIcon(icon: string) {
  const icons: Record<string, React.ElementType> = {
    Settings: Settings,
    Calculator: Calculator,
    ClipboardCheck: ClipboardCheck,
    Shield: Shield,
    AlertTriangle: AlertTriangle,
    BarChart3: BarChart3,
  };
  const Icon = icons[icon] || Settings;
  return <Icon className="h-5 w-5" />;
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

// Setting item renderer
function SettingItem({
  setting,
  value,
  onChange
}: {
  setting: RiskSetting;
  value: any;
  onChange: (value: any) => void;
}) {
  if (setting.type === "toggle") {
    return (
      <div className="flex items-center justify-between py-4">
        <div className="space-y-0.5">
          <Label className="text-base font-medium">{setting.name}</Label>
          <p className="text-sm text-muted-foreground">{setting.description}</p>
        </div>
        <Switch
          checked={value as boolean}
          onCheckedChange={onChange}
        />
      </div>
    );
  }

  if (setting.type === "select" && setting.options) {
    return (
      <div className="flex items-center justify-between py-4">
        <div className="space-y-0.5 flex-1 mr-4">
          <Label className="text-base font-medium">{setting.name}</Label>
          <p className="text-sm text-muted-foreground">{setting.description}</p>
        </div>
        <Select value={value as string} onValueChange={onChange}>
          <SelectTrigger className="w-[200px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {setting.options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }

  if (setting.type === "number") {
    return (
      <div className="flex items-center justify-between py-4">
        <div className="space-y-0.5 flex-1 mr-4">
          <Label className="text-base font-medium">{setting.name}</Label>
          <p className="text-sm text-muted-foreground">{setting.description}</p>
        </div>
        <Input
          type="number"
          value={value as number}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-[120px]"
        />
      </div>
    );
  }

  if (setting.type === "text") {
    return (
      <div className="flex items-center justify-between py-4">
        <div className="space-y-0.5 flex-1 mr-4">
          <Label className="text-base font-medium">{setting.name}</Label>
          <p className="text-sm text-muted-foreground">{setting.description}</p>
        </div>
        <Input
          type="text"
          value={value as string}
          onChange={(e) => onChange(e.target.value)}
          className="w-[200px]"
        />
      </div>
    );
  }

  if (setting.type === "multiselect" && setting.options) {
    const selected = value as string[];
    return (
      <div className="py-4">
        <div className="space-y-0.5 mb-3">
          <Label className="text-base font-medium">{setting.name}</Label>
          <p className="text-sm text-muted-foreground">{setting.description}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {setting.options.map((opt) => (
            <Badge
              key={opt.value}
              variant={selected.includes(opt.value) ? "default" : "outline"}
              className="cursor-pointer"
              onClick={() => {
                if (selected.includes(opt.value)) {
                  onChange(selected.filter((v) => v !== opt.value));
                } else {
                  onChange([...selected, opt.value]);
                }
              }}
            >
              {opt.label}
            </Badge>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export default function RiskSettingsPage() {
  const stats = getRiskSettingsStats();
  const [activeTab, setActiveTab] = useState("settings");
  const [selectedCategory, setSelectedCategory] = useState(riskSettingsCategories[0].id);
  const [selectedWorkflow, setSelectedWorkflow] = useState<RiskWorkflow | null>(null);
  const [selectedIntegration, setSelectedIntegration] = useState<RiskIntegration | null>(null);
  const [selectedRiskCategory, setSelectedRiskCategory] = useState<RiskCategoryConfig | null>(null);

  // State management for settings
  const [settingsData, setSettingsData] = useState<Record<string, any>>(() => {
    const initialData: Record<string, any> = {};
    riskSettingsCategories.forEach((category) => {
      category.settings.forEach((setting) => {
        initialData[setting.id] = setting.value;
      });
    });
    return initialData;
  });

  // State for workflows
  const [workflows, setWorkflows] = useState(riskWorkflows);

  // State for integrations
  const [integrations, setIntegrations] = useState(riskIntegrations);

  // State for risk categories
  const [riskCategories, setRiskCategories] = useState(riskCategoryConfigs);

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isTogglingWorkflow, setIsTogglingWorkflow] = useState<string | null>(null);
  const [isSyncingIntegration, setIsSyncingIntegration] = useState<string | null>(null);

  // Handlers for settings
  const handleSettingChange = (settingId: string, value: any) => {
    setSettingsData((prev) => ({
      ...prev,
      [settingId]: value,
    }));
  };

  const handleSaveSettings = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Settings saved successfully");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handlers for workflows
  const handleToggleWorkflow = async (workflowId: string) => {
    setIsTogglingWorkflow(workflowId);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setWorkflows((prev) =>
        prev.map((w) =>
          w.id === workflowId ? { ...w, enabled: !w.enabled } : w
        )
      );
      const workflow = workflows.find((w) => w.id === workflowId);
      toast.success(
        workflow?.enabled ? "Workflow paused" : "Workflow activated"
      );
    } catch (error) {
      toast.error("Failed to toggle workflow");
    } finally {
      setIsTogglingWorkflow(null);
    }
  };

  // Handlers for integrations
  const handleSyncIntegration = async (integrationId: string) => {
    setIsSyncingIntegration(integrationId);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setIntegrations((prev) =>
        prev.map((i) =>
          i.id === integrationId
            ? { ...i, lastSync: new Date().toISOString() }
            : i
        )
      );
      toast.success("Integration synced successfully");
    } catch (error) {
      toast.error("Failed to sync integration");
    } finally {
      setIsSyncingIntegration(null);
    }
  };

  const handleSaveIntegrationConfig = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Integration configuration saved");
      setSelectedIntegration(null);
    } catch (error) {
      toast.error("Failed to save configuration");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTestConnection = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Connection test successful");
    } catch (error) {
      toast.error("Connection test failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handlers for risk categories
  const handleSaveRiskCategory = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Risk category updated successfully");
      setSelectedRiskCategory(null);
    } catch (error) {
      toast.error("Failed to update risk category");
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentCategory = riskSettingsCategories.find((c) => c.id === selectedCategory);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Risk Settings"
        description="Configure risk management parameters, scoring, workflows, and integrations"
      />

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Settings</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSettings}</div>
            <p className="text-xs text-muted-foreground">{stats.totalCategories} categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Categories</CardTitle>
            <Tag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enabledCategories}</div>
            <p className="text-xs text-muted-foreground">{stats.totalRiskCategories} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Workflows</CardTitle>
            <Workflow className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enabledWorkflows}</div>
            <p className="text-xs text-muted-foreground">{stats.totalWorkflows} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enabledNotifications}</div>
            <p className="text-xs text-muted-foreground">{stats.totalNotifications} rules</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Integrations</CardTitle>
            <Plug className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.connectedIntegrations}</div>
            <p className="text-xs text-muted-foreground">{stats.totalIntegrations} configured</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risks Tracked</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRisksInCategories}</div>
            <p className="text-xs text-muted-foreground">across categories</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="matrix">Risk Matrix</TabsTrigger>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <div className="grid grid-cols-12 gap-6">
            {/* Category Navigation */}
            <div className="col-span-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm">Categories</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <nav className="space-y-1 p-2">
                    {riskSettingsCategories.map((category) => (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left text-sm transition-colors ${
                          selectedCategory === category.id
                            ? "bg-primary text-primary-foreground"
                            : "hover:bg-muted"
                        }`}
                      >
                        {getCategoryIcon(category.icon)}
                        <span>{category.name}</span>
                        <ChevronRight className="ml-auto h-4 w-4" />
                      </button>
                    ))}
                  </nav>
                </CardContent>
              </Card>
            </div>

            {/* Settings Panel */}
            <div className="col-span-9">
              {currentCategory && (
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      {getCategoryIcon(currentCategory.icon)}
                      <div>
                        <CardTitle>{currentCategory.name}</CardTitle>
                        <CardDescription>{currentCategory.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="divide-y">
                      {currentCategory.settings.map((setting) => (
                        <SettingItem
                          key={setting.id}
                          setting={setting}
                          value={settingsData[setting.id]}
                          onChange={(value) => handleSettingChange(setting.id, value)}
                        />
                      ))}
                    </div>
                    <div className="mt-6 flex justify-end">
                      <Button onClick={handleSaveSettings} disabled={isSubmitting}>
                        {isSubmitting ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Saving...
                          </>
                        ) : (
                          <>
                            <Save className="h-4 w-4 mr-2" />
                            Save Changes
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* Categories Tab */}
        <TabsContent value="categories" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Risk Categories</CardTitle>
                  <CardDescription>
                    Manage risk classification categories
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Category
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {riskCategories.map((category) => (
                  <Card
                    key={category.id}
                    className={`cursor-pointer transition-all hover:shadow-md ${!category.enabled ? "opacity-60" : ""}`}
                    onClick={() => setSelectedRiskCategory(category)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${category.color}20` }}
                        >
                          <Tag className="h-5 w-5" style={{ color: category.color }} />
                        </div>
                        <div className="flex items-center gap-2">
                          {category.enabled ? (
                            <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Active</Badge>
                          ) : (
                            <Badge variant="outline">Inactive</Badge>
                          )}
                        </div>
                      </div>
                      <h4 className="font-semibold mb-1">{category.name}</h4>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {category.description}
                      </p>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Risks</span>
                        <Badge variant="secondary">{category.riskCount}</Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Risk Matrix Tab */}
        <TabsContent value="matrix" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Likelihood Levels */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Likelihood Levels</CardTitle>
                    <CardDescription>Define probability scales for risk assessment</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[60px]">Level</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Probability</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {riskLikelihoodLevels.map((level) => (
                      <TableRow key={level.level}>
                        <TableCell>
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                            style={{ backgroundColor: level.color }}
                          >
                            {level.level}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{level.name}</TableCell>
                        <TableCell className="text-muted-foreground">{level.description}</TableCell>
                        <TableCell className="text-right font-mono">{level.probability}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Impact Levels */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Impact Levels</CardTitle>
                    <CardDescription>Define consequence scales for risk assessment</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[60px]">Level</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead className="text-right">Financial</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {riskImpactLevels.map((level) => (
                      <TableRow key={level.level}>
                        <TableCell>
                          <div
                            className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold"
                            style={{ backgroundColor: level.color }}
                          >
                            {level.level}
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">{level.name}</TableCell>
                        <TableCell className="text-muted-foreground">{level.description}</TableCell>
                        <TableCell className="text-right font-mono">{level.financialImpact}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Risk Matrix Visualization */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Risk Matrix (5x5)</CardTitle>
                  <CardDescription>Visual representation of risk scoring</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Edit className="h-4 w-4 mr-2" />
                  Configure Thresholds
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-8">
                {/* Matrix Grid */}
                <div className="flex-1">
                  <div className="flex">
                    <div className="w-8 flex flex-col justify-center items-center mr-2">
                      <span className="text-xs text-muted-foreground rotate-[-90deg] whitespace-nowrap">LIKELIHOOD</span>
                    </div>
                    <div className="flex-1">
                      <div className="grid grid-cols-5 gap-1">
                        {[5, 4, 3, 2, 1].map((likelihood) =>
                          [1, 2, 3, 4, 5].map((impact) => {
                            const score = likelihood * impact;
                            const threshold = riskMatrixThresholds.find(
                              (t) => score >= t.minScore && score <= t.maxScore
                            );
                            return (
                              <div
                                key={`${likelihood}-${impact}`}
                                className="aspect-square flex items-center justify-center rounded text-white font-bold text-sm"
                                style={{ backgroundColor: threshold?.color }}
                              >
                                {score}
                              </div>
                            );
                          })
                        )}
                      </div>
                      <div className="text-center mt-2 text-xs text-muted-foreground">IMPACT</div>
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="w-64">
                  <h4 className="font-medium mb-3">Threshold Legend</h4>
                  <div className="space-y-3">
                    {riskMatrixThresholds.map((threshold) => (
                      <div key={threshold.id} className="flex items-start gap-3">
                        <div
                          className="w-4 h-4 rounded mt-0.5 flex-shrink-0"
                          style={{ backgroundColor: threshold.color }}
                        />
                        <div>
                          <div className="font-medium text-sm">
                            {threshold.name} ({threshold.minScore}-{threshold.maxScore})
                          </div>
                          <div className="text-xs text-muted-foreground">{threshold.actionRequired}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Workflows Tab */}
        <TabsContent value="workflows" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Risk Workflows</CardTitle>
                  <CardDescription>
                    Automated workflows for risk lifecycle management
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Workflow
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {workflows.map((workflow) => (
                  <Card key={workflow.id} className={!workflow.enabled ? "opacity-60" : ""}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold">{workflow.name}</h4>
                            <TriggerBadge trigger={workflow.trigger} />
                            {workflow.enabled ? (
                              <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Active</Badge>
                            ) : (
                              <Badge variant="outline">Inactive</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            {workflow.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{workflow.steps.length} steps</span>
                            {workflow.approvalRequired && (
                              <span className="flex items-center gap-1">
                                <Lock className="h-3 w-3" />
                                Approval Required
                              </span>
                            )}
                            {workflow.notifications && (
                              <span className="flex items-center gap-1">
                                <Bell className="h-3 w-3" />
                                Notifications
                              </span>
                            )}
                            {workflow.escalationEnabled && workflow.escalationDays && (
                              <span className="flex items-center gap-1">
                                <AlertTriangle className="h-3 w-3" />
                                Escalate after {workflow.escalationDays} days
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedWorkflow(workflow)}
                          >
                            View Steps
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleWorkflow(workflow.id)}
                            disabled={isTogglingWorkflow === workflow.id}
                          >
                            {isTogglingWorkflow === workflow.id ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : workflow.enabled ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Notification Rules</CardTitle>
                  <CardDescription>
                    Configure alerts and notifications for risk events
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Rule
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule Name</TableHead>
                    <TableHead>Event</TableHead>
                    <TableHead>Recipients</TableHead>
                    <TableHead>Channels</TableHead>
                    <TableHead>Frequency</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {riskNotificationRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{rule.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {rule.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{rule.event.replace(/_/g, " ")}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {rule.recipientRoles.length > 0 && (
                            <div className="text-muted-foreground">
                              {rule.recipientRoles.slice(0, 2).join(", ")}
                              {rule.recipientRoles.length > 2 && ` +${rule.recipientRoles.length - 2}`}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <ChannelBadges channels={rule.channels} />
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">{rule.frequency}</Badge>
                      </TableCell>
                      <TableCell>
                        {rule.enabled ? (
                          <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Enabled</Badge>
                        ) : (
                          <Badge variant="outline">Disabled</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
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

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>External Integrations</CardTitle>
                  <CardDescription>
                    Connect risk management with external systems
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Integration
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {integrations.map((integration) => (
                  <Card key={integration.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{integration.name}</h4>
                          <p className="text-sm text-muted-foreground">{integration.provider}</p>
                        </div>
                        <IntegrationStatusBadge status={integration.status} />
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <IntegrationTypeBadge type={integration.type} />
                        <Badge variant="outline" className="text-xs">
                          {integration.config.syncDirection === "bidirectional"
                            ? "Bi-directional"
                            : integration.config.syncDirection === "import"
                            ? "Import Only"
                            : "Export Only"}
                        </Badge>
                      </div>
                      <div className="text-sm space-y-1 mb-3">
                        <div className="flex justify-between text-muted-foreground">
                          <span>Sync Frequency:</span>
                          <span>{integration.syncFrequency}</span>
                        </div>
                        <div className="flex justify-between text-muted-foreground">
                          <span>Last Sync:</span>
                          <span>{formatDate(integration.lastSync)}</span>
                        </div>
                        {integration.risksImported > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Risks Imported:</span>
                            <span>{integration.risksImported.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => setSelectedIntegration(integration)}
                        >
                          Configure
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={integration.status !== "connected" || isSyncingIntegration === integration.id}
                          onClick={() => handleSyncIntegration(integration.id)}
                        >
                          {isSyncingIntegration === integration.id ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            <RefreshCw className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Workflow Detail Dialog */}
      <Dialog open={!!selectedWorkflow} onOpenChange={() => setSelectedWorkflow(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedWorkflow?.name}</DialogTitle>
            <DialogDescription>{selectedWorkflow?.description}</DialogDescription>
          </DialogHeader>
          {selectedWorkflow && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <TriggerBadge trigger={selectedWorkflow.trigger} />
                {selectedWorkflow.approvalRequired && (
                  <Badge variant="outline">
                    <Lock className="h-3 w-3 mr-1" />
                    Approval Required
                  </Badge>
                )}
              </div>
              <Separator />
              <div>
                <h4 className="font-medium mb-3">Workflow Steps</h4>
                <div className="space-y-3">
                  {selectedWorkflow.steps.map((step, idx) => (
                    <div
                      key={step.id}
                      className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg"
                    >
                      <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{step.name}</span>
                          <Badge variant="outline" className="text-xs capitalize">
                            {step.type.replace(/_/g, " ")}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground mt-1">
                          {step.assigneeRole && <span>Assigned to: {step.assigneeRole}</span>}
                          {step.dueInDays && <span className="ml-3">Due in {step.dueInDays} days</span>}
                        </div>
                        {step.condition && (
                          <div className="text-xs text-muted-foreground mt-1 font-mono bg-muted px-2 py-1 rounded">
                            Condition: {step.condition}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Integration Detail Dialog */}
      <Dialog open={!!selectedIntegration} onOpenChange={() => setSelectedIntegration(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedIntegration?.name}</DialogTitle>
            <DialogDescription>{selectedIntegration?.provider}</DialogDescription>
          </DialogHeader>
          {selectedIntegration && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <IntegrationStatusBadge status={selectedIntegration.status} />
                <IntegrationTypeBadge type={selectedIntegration.type} />
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Endpoint</Label>
                  <p className="font-mono text-xs mt-1">{selectedIntegration.config.endpoint}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Sync Direction</Label>
                  <p className="mt-1 capitalize">{selectedIntegration.config.syncDirection}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Sync Frequency</Label>
                  <p className="mt-1">{selectedIntegration.syncFrequency}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">API Key</Label>
                  <p className="mt-1">
                    {selectedIntegration.config.apiKeyConfigured ? (
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Configured</Badge>
                    ) : (
                      <Badge variant="outline">Not Set</Badge>
                    )}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Last Sync</Label>
                  <p className="mt-1">{formatDate(selectedIntegration.lastSync)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Risks Imported</Label>
                  <p className="mt-1">{selectedIntegration.risksImported.toLocaleString()}</p>
                </div>
              </div>
              <Separator />
              <div className="flex gap-2">
                <Button className="flex-1" onClick={handleSaveIntegrationConfig} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Configuration
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={handleTestConnection} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Test Connection
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Risk Category Detail Dialog */}
      <Dialog open={!!selectedRiskCategory} onOpenChange={() => setSelectedRiskCategory(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedRiskCategory?.name}</DialogTitle>
            <DialogDescription>{selectedRiskCategory?.description}</DialogDescription>
          </DialogHeader>
          {selectedRiskCategory && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${selectedRiskCategory.color}20` }}
                >
                  <Tag className="h-5 w-5" style={{ color: selectedRiskCategory.color }} />
                </div>
                {selectedRiskCategory.enabled ? (
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">Active</Badge>
                ) : (
                  <Badge variant="outline">Inactive</Badge>
                )}
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Category Color</Label>
                  <div className="flex items-center gap-2 mt-1">
                    <div
                      className="w-6 h-6 rounded"
                      style={{ backgroundColor: selectedRiskCategory.color }}
                    />
                    <span className="font-mono text-xs">{selectedRiskCategory.color}</span>
                  </div>
                </div>
                <div>
                  <Label className="text-muted-foreground">Associated Risks</Label>
                  <p className="mt-1 font-medium">{selectedRiskCategory.riskCount}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Created</Label>
                  <p className="mt-1">{formatDate(selectedRiskCategory.createdAt)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Status</Label>
                  <p className="mt-1">{selectedRiskCategory.enabled ? "Active" : "Inactive"}</p>
                </div>
              </div>
              <Separator />
              <div className="flex gap-2">
                <Button className="flex-1" onClick={handleSaveRiskCategory} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
                <Button variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  View Risks
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

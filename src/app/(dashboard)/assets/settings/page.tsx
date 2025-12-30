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
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Settings,
  Shield,
  RefreshCw,
  ClipboardCheck,
  Search,
  Plus,
  Edit,
  Trash2,
  Save,
  Link,
  Bell,
  Archive,
  ChevronRight,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock,
  Workflow,
  FormInput,
  Plug,
  Database,
  Cloud,
  Lock,
  Eye,
  Play,
  Pause,
  MoreHorizontal,
  ExternalLink,
  Loader2,
} from "lucide-react";
import {
  assetSettingsCategories,
  assetCustomFields,
  assetWorkflows,
  assetIntegrations,
  assetNotificationRules,
  assetRetentionPolicies,
  getAssetSettingsStats,
  type AssetSettingCategory,
  type AssetSetting,
  type AssetCustomField,
  type AssetWorkflow,
  type AssetIntegration,
  type AssetNotificationRule,
  type AssetRetentionPolicy,
} from "@/lib/dummy-data";

// Status badge component for integrations
function IntegrationStatusBadge({ status }: { status: AssetIntegration["status"] }) {
  const config = {
    connected: { label: "Connected", className: "bg-green-100 text-green-800", icon: CheckCircle2 },
    disconnected: { label: "Disconnected", className: "bg-gray-100 text-gray-800", icon: XCircle },
    error: { label: "Error", className: "bg-red-100 text-red-800", icon: AlertCircle },
    pending: { label: "Pending Setup", className: "bg-yellow-100 text-yellow-800", icon: Clock },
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
function IntegrationTypeBadge({ type }: { type: AssetIntegration["type"] }) {
  const config: Record<string, { label: string; className: string }> = {
    cmdb: { label: "CMDB", className: "bg-blue-100 text-blue-800" },
    itsm: { label: "ITSM", className: "bg-purple-100 text-purple-800" },
    siem: { label: "SIEM", className: "bg-orange-100 text-orange-800" },
    vulnerability_scanner: { label: "Vuln Scanner", className: "bg-red-100 text-red-800" },
    cloud_provider: { label: "Cloud", className: "bg-cyan-100 text-cyan-800" },
    endpoint_protection: { label: "Endpoint", className: "bg-green-100 text-green-800" },
    backup: { label: "Backup", className: "bg-gray-100 text-gray-800" },
  };
  const { label, className } = config[type] || { label: type, className: "bg-gray-100 text-gray-800" };
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Workflow trigger badge
function TriggerBadge({ trigger }: { trigger: AssetWorkflow["trigger"] }) {
  const config: Record<string, { label: string; className: string }> = {
    creation: { label: "On Creation", className: "bg-green-100 text-green-800" },
    update: { label: "On Update", className: "bg-blue-100 text-blue-800" },
    disposal: { label: "On Disposal", className: "bg-red-100 text-red-800" },
    transfer: { label: "On Transfer", className: "bg-purple-100 text-purple-800" },
    classification_change: { label: "Classification Change", className: "bg-orange-100 text-orange-800" },
    status_change: { label: "Status Change", className: "bg-cyan-100 text-cyan-800" },
  };
  const { label, className } = config[trigger];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Retention action badge
function RetentionActionBadge({ action }: { action: AssetRetentionPolicy["action"] }) {
  const config: Record<string, { label: string; className: string }> = {
    archive: { label: "Archive", className: "bg-blue-100 text-blue-800" },
    delete: { label: "Delete", className: "bg-red-100 text-red-800" },
    review: { label: "Review", className: "bg-yellow-100 text-yellow-800" },
    notify: { label: "Notify", className: "bg-green-100 text-green-800" },
  };
  const { label, className } = config[action];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Field type badge
function FieldTypeBadge({ type }: { type: AssetCustomField["type"] }) {
  const config: Record<string, { label: string; className: string }> = {
    text: { label: "Text", className: "bg-gray-100 text-gray-800" },
    number: { label: "Number", className: "bg-blue-100 text-blue-800" },
    date: { label: "Date", className: "bg-purple-100 text-purple-800" },
    select: { label: "Select", className: "bg-green-100 text-green-800" },
    multiselect: { label: "Multi-Select", className: "bg-cyan-100 text-cyan-800" },
    boolean: { label: "Boolean", className: "bg-yellow-100 text-yellow-800" },
    url: { label: "URL", className: "bg-indigo-100 text-indigo-800" },
    email: { label: "Email", className: "bg-pink-100 text-pink-800" },
  };
  const { label, className } = config[type];
  return <Badge variant="secondary" className={className}>{label}</Badge>;
}

// Channel badges
function ChannelBadges({ channels }: { channels: AssetNotificationRule["channels"] }) {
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
    Shield: Shield,
    RefreshCw: RefreshCw,
    ClipboardCheck: ClipboardCheck,
    Search: Search,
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
  onUpdate
}: {
  setting: AssetSetting;
  value: unknown;
  onUpdate: (id: string, value: unknown) => void;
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
          onCheckedChange={(checked) => onUpdate(setting.id, checked)}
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
        <Select value={value as string} onValueChange={(newValue) => onUpdate(setting.id, newValue)}>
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
          onChange={(e) => onUpdate(setting.id, parseInt(e.target.value))}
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
          onChange={(e) => onUpdate(setting.id, e.target.value)}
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
                const newValue = selected.includes(opt.value)
                  ? selected.filter((v) => v !== opt.value)
                  : [...selected, opt.value];
                onUpdate(setting.id, newValue);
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

export default function AssetSettingsPage() {
  const stats = getAssetSettingsStats();
  const [activeTab, setActiveTab] = useState("settings");
  const [selectedCategory, setSelectedCategory] = useState(assetSettingsCategories[0].id);
  const [selectedWorkflow, setSelectedWorkflow] = useState<AssetWorkflow | null>(null);
  const [selectedIntegration, setSelectedIntegration] = useState<AssetIntegration | null>(null);
  const [selectedField, setSelectedField] = useState<AssetCustomField | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // State management for settings
  const [settingsData, setSettingsData] = useState<Record<string, unknown>>(() => {
    const initial: Record<string, unknown> = {};
    assetSettingsCategories.forEach((category) => {
      category.settings.forEach((setting) => {
        initial[setting.id] = setting.value;
      });
    });
    return initial;
  });

  // State management for workflows
  const [workflowsData, setWorkflowsData] = useState(assetWorkflows);

  // State management for integrations
  const [integrationsData, setIntegrationsData] = useState(assetIntegrations);

  // State management for custom fields
  const [customFieldsData, setCustomFieldsData] = useState(assetCustomFields);

  // State management for notification rules
  const [notificationRulesData, setNotificationRulesData] = useState(assetNotificationRules);

  // State management for retention policies
  const [retentionPoliciesData, setRetentionPoliciesData] = useState(assetRetentionPolicies);

  const currentCategory = assetSettingsCategories.find((c) => c.id === selectedCategory);

  // Handler to update settings
  const handleSettingUpdate = (id: string, value: unknown) => {
    setSettingsData((prev) => ({ ...prev, [id]: value }));
  };

  // Handler to save category settings
  const handleSaveSettings = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success("Settings saved successfully");
    } catch (error) {
      toast.error("Failed to save settings");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler to toggle workflow status
  const handleToggleWorkflow = async (id: string) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setWorkflowsData((prev) =>
        prev.map((w) => (w.id === id ? { ...w, enabled: !w.enabled } : w))
      );
      const workflow = workflowsData.find((w) => w.id === id);
      toast.success(`Workflow ${workflow?.enabled ? "disabled" : "enabled"} successfully`);
    } catch (error) {
      toast.error("Failed to update workflow");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler to sync integration
  const handleSyncIntegration = async (id: string) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setIntegrationsData((prev) =>
        prev.map((i) =>
          i.id === id
            ? { ...i, lastSync: new Date().toISOString() }
            : i
        )
      );
      toast.success("Integration synced successfully");
    } catch (error) {
      toast.error("Failed to sync integration");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler to save integration configuration
  const handleSaveIntegration = async () => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success("Integration configuration saved successfully");
      setSelectedIntegration(null);
    } catch (error) {
      toast.error("Failed to save integration configuration");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler to test integration connection
  const handleTestConnection = async () => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      toast.success("Connection test successful");
    } catch (error) {
      toast.error("Connection test failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler to delete custom field
  const handleDeleteCustomField = async (id: string) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setCustomFieldsData((prev) => prev.filter((f) => f.id !== id));
      toast.success("Custom field deleted successfully");
    } catch (error) {
      toast.error("Failed to delete custom field");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler to delete notification rule
  const handleDeleteNotificationRule = async (id: string) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setNotificationRulesData((prev) => prev.filter((r) => r.id !== id));
      toast.success("Notification rule deleted successfully");
    } catch (error) {
      toast.error("Failed to delete notification rule");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler to run retention policy
  const handleRunRetentionPolicy = async (id: string) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const policy = retentionPoliciesData.find((p) => p.id === id);
      toast.success(`Retention policy "${policy?.name}" executed successfully`);
    } catch (error) {
      toast.error("Failed to run retention policy");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler to delete retention policy
  const handleDeleteRetentionPolicy = async (id: string) => {
    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setRetentionPoliciesData((prev) => prev.filter((p) => p.id !== id));
      toast.success("Retention policy deleted successfully");
    } catch (error) {
      toast.error("Failed to delete retention policy");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Asset Settings"
        description="Configure asset management settings, workflows, integrations, and policies"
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
            <CardTitle className="text-sm font-medium">Custom Fields</CardTitle>
            <FormInput className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enabledCustomFields}</div>
            <p className="text-xs text-muted-foreground">{stats.customFields} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Workflows</CardTitle>
            <Workflow className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enabledWorkflows}</div>
            <p className="text-xs text-muted-foreground">{stats.workflows} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Integrations</CardTitle>
            <Plug className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.connectedIntegrations}</div>
            <p className="text-xs text-muted-foreground">{stats.integrations} total</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Notifications</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enabledNotifications}</div>
            <p className="text-xs text-muted-foreground">{stats.notificationRules} rules</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Retention Policies</CardTitle>
            <Archive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.enabledRetentionPolicies}</div>
            <p className="text-xs text-muted-foreground">{stats.retentionPolicies} total</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="custom-fields">Custom Fields</TabsTrigger>
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="retention">Retention</TabsTrigger>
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
                    {assetSettingsCategories.map((category) => (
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
                          onUpdate={handleSettingUpdate}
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

        {/* Custom Fields Tab */}
        <TabsContent value="custom-fields" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Custom Fields</CardTitle>
                  <CardDescription>
                    Define custom fields for asset records
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Field
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Field Name</TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Applicable To</TableHead>
                    <TableHead>Required</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customFieldsData.map((field) => (
                    <TableRow key={field.id}>
                      <TableCell className="font-medium">{field.name}</TableCell>
                      <TableCell className="font-mono text-xs">{field.fieldKey}</TableCell>
                      <TableCell>
                        <FieldTypeBadge type={field.type} />
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-wrap max-w-[200px]">
                          {field.applicableTo.slice(0, 2).map((t) => (
                            <Badge key={t} variant="outline" className="text-xs">
                              {t}
                            </Badge>
                          ))}
                          {field.applicableTo.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{field.applicableTo.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        {field.required ? (
                          <Badge className="bg-red-100 text-red-800">Required</Badge>
                        ) : (
                          <Badge variant="outline">Optional</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {field.enabled ? (
                          <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                        ) : (
                          <Badge variant="outline">Disabled</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSelectedField(field)}
                            disabled={isSubmitting}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" disabled={isSubmitting}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteCustomField(field.id)}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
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

        {/* Workflows Tab */}
        <TabsContent value="workflows" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Asset Workflows</CardTitle>
                  <CardDescription>
                    Automated workflows for asset lifecycle events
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
                {workflowsData.map((workflow) => (
                  <Card key={workflow.id} className={!workflow.enabled ? "opacity-60" : ""}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h4 className="font-semibold">{workflow.name}</h4>
                            <TriggerBadge trigger={workflow.trigger} />
                            {workflow.enabled ? (
                              <Badge className="bg-green-100 text-green-800">Active</Badge>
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
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedWorkflow(workflow)}
                            disabled={isSubmitting}
                          >
                            View Steps
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleToggleWorkflow(workflow.id)}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : workflow.enabled ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                          <Button variant="ghost" size="icon" disabled={isSubmitting}>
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

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>External Integrations</CardTitle>
                  <CardDescription>
                    Connect asset management with external systems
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
                {integrationsData.map((integration) => (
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
                        {integration.assetsImported > 0 && (
                          <div className="flex justify-between text-muted-foreground">
                            <span>Assets Imported:</span>
                            <span>{integration.assetsImported.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => setSelectedIntegration(integration)}
                          disabled={isSubmitting}
                        >
                          Configure
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleSyncIntegration(integration.id)}
                          disabled={integration.status !== "connected" || isSubmitting}
                        >
                          {isSubmitting ? (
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

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Notification Rules</CardTitle>
                  <CardDescription>
                    Configure alerts and notifications for asset events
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
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {notificationRulesData.map((rule) => (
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
                        {rule.enabled ? (
                          <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                        ) : (
                          <Badge variant="outline">Disabled</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" disabled={isSubmitting}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteNotificationRule(rule.id)}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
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

        {/* Retention Tab */}
        <TabsContent value="retention" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Retention Policies</CardTitle>
                  <CardDescription>
                    Define data retention and archival policies
                  </CardDescription>
                </div>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Policy
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Policy Name</TableHead>
                    <TableHead>Asset Types</TableHead>
                    <TableHead>Retention</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Next Run</TableHead>
                    <TableHead>Affected</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {retentionPoliciesData.map((policy) => (
                    <TableRow key={policy.id}>
                      <TableCell className="font-medium">{policy.name}</TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-wrap">
                          {policy.assetTypes.map((t) => (
                            <Badge key={t} variant="outline" className="text-xs">
                              {t}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        {policy.retentionPeriod} {policy.retentionUnit}
                      </TableCell>
                      <TableCell>
                        <RetentionActionBadge action={policy.action} />
                      </TableCell>
                      <TableCell className="text-sm">
                        {formatDate(policy.nextRun)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{policy.assetsAffected}</Badge>
                      </TableCell>
                      <TableCell>
                        {policy.enabled ? (
                          <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                        ) : (
                          <Badge variant="outline">Disabled</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleRunRetentionPolicy(policy.id)}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                              <Play className="h-4 w-4" />
                            )}
                          </Button>
                          <Button variant="ghost" size="icon" disabled={isSubmitting}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteRetentionPolicy(policy.id)}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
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
                          <Badge variant="outline" className="text-xs">
                            {step.type}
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
                      <Badge className="bg-green-100 text-green-800">Configured</Badge>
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
                  <Label className="text-muted-foreground">Assets Imported</Label>
                  <p className="mt-1">{selectedIntegration.assetsImported.toLocaleString()}</p>
                </div>
              </div>
              <Separator />
              <div className="flex gap-2">
                <Button
                  className="flex-1"
                  onClick={handleSaveIntegration}
                  disabled={isSubmitting}
                >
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
                <Button
                  variant="outline"
                  onClick={handleTestConnection}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Test
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Custom Field Detail Dialog */}
      <Dialog open={!!selectedField} onOpenChange={() => setSelectedField(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{selectedField?.name}</DialogTitle>
            <DialogDescription>Custom field configuration</DialogDescription>
          </DialogHeader>
          {selectedField && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <FieldTypeBadge type={selectedField.type} />
                {selectedField.required && (
                  <Badge className="bg-red-100 text-red-800">Required</Badge>
                )}
                {selectedField.enabled ? (
                  <Badge className="bg-green-100 text-green-800">Enabled</Badge>
                ) : (
                  <Badge variant="outline">Disabled</Badge>
                )}
              </div>
              <Separator />
              <div className="grid gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Field Key</Label>
                  <p className="font-mono mt-1">{selectedField.fieldKey}</p>
                </div>
                {selectedField.helpText && (
                  <div>
                    <Label className="text-muted-foreground">Help Text</Label>
                    <p className="mt-1">{selectedField.helpText}</p>
                  </div>
                )}
                {selectedField.placeholder && (
                  <div>
                    <Label className="text-muted-foreground">Placeholder</Label>
                    <p className="mt-1 text-muted-foreground">{selectedField.placeholder}</p>
                  </div>
                )}
                <div>
                  <Label className="text-muted-foreground">Applicable To</Label>
                  <div className="flex gap-1 flex-wrap mt-1">
                    {selectedField.applicableTo.map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
                {selectedField.options && selectedField.options.length > 0 && (
                  <div>
                    <Label className="text-muted-foreground">Options</Label>
                    <div className="flex gap-1 flex-wrap mt-1">
                      {selectedField.options.map((opt) => (
                        <Badge key={opt} variant="secondary">
                          {opt}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  Building2,
  Shield,
  Bell,
  Plug,
  GitBranch,
  Database,
  Palette,
  Save,
  Key,
  Webhook,
  AppWindow,
  Plus,
  Trash2,
  Copy,
  Eye,
  EyeOff,
  RefreshCw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  Lock,
  Smartphone,
  Mail,
  Globe,
  Upload,
  Download,
  HardDrive,
  Calendar,
  Users,
  FileText,
  Zap,
  Settings,
  MoreHorizontal,
  ExternalLink,
  Loader2,
} from "lucide-react";
import {
  organizationInfo,
  securitySettings,
  notificationSettings,
  integrationSettings,
  workflowSettings,
  dataManagementSettings,
  brandingSettings,
  timezones,
  currencies,
  languages,
  industries,
  companySizes,
} from "@/lib/dummy-data";

// Status Badge for API Keys
function ApiKeyStatusBadge({ status }: { status: "active" | "expired" | "revoked" }) {
  const config = {
    active: { label: "Active", className: "bg-green-100 text-green-800", icon: CheckCircle2 },
    expired: { label: "Expired", className: "bg-orange-100 text-orange-800", icon: Clock },
    revoked: { label: "Revoked", className: "bg-red-100 text-red-800", icon: XCircle },
  };
  const { label, className, icon: Icon } = config[status];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

// Status Badge for Webhooks
function WebhookStatusBadge({ status }: { status: "active" | "inactive" | "failed" }) {
  const config = {
    active: { label: "Active", className: "bg-green-100 text-green-800", icon: CheckCircle2 },
    inactive: { label: "Inactive", className: "bg-gray-100 text-gray-800", icon: XCircle },
    failed: { label: "Failed", className: "bg-red-100 text-red-800", icon: AlertTriangle },
  };
  const { label, className, icon: Icon } = config[status];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

// Status Badge for Connected Apps
function AppStatusBadge({ status }: { status: "connected" | "disconnected" | "error" }) {
  const config = {
    connected: { label: "Connected", className: "bg-green-100 text-green-800", icon: CheckCircle2 },
    disconnected: { label: "Disconnected", className: "bg-gray-100 text-gray-800", icon: XCircle },
    error: { label: "Error", className: "bg-red-100 text-red-800", icon: AlertTriangle },
  };
  const { label, className, icon: Icon } = config[status];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

// Setting Row Component
function SettingRow({
  label,
  description,
  children,
}: {
  label: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="space-y-0.5">
        <Label className="text-sm font-medium">{label}</Label>
        {description && (
          <p className="text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      <div>{children}</div>
    </div>
  );
}

export default function SettingsPage() {
  const [showApiKey, setShowApiKey] = useState<string | null>(null);
  const [newApiKeyDialog, setNewApiKeyDialog] = useState(false);
  const [newWebhookDialog, setNewWebhookDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // General settings state
  const [generalSettings, setGeneralSettings] = useState({
    organizationName: organizationInfo.name,
    legalName: organizationInfo.legalName,
    industry: organizationInfo.industry,
    size: organizationInfo.size,
    website: organizationInfo.website,
    email: organizationInfo.email,
    phone: organizationInfo.phone,
    foundedYear: organizationInfo.foundedYear,
    street: organizationInfo.address.street,
    city: organizationInfo.address.city,
    state: organizationInfo.address.state,
    postalCode: organizationInfo.address.postalCode,
    country: organizationInfo.address.country,
    timezone: organizationInfo.timezone,
    currency: organizationInfo.currency,
    language: organizationInfo.language,
  });

  // Security settings state
  const [security, setSecurity] = useState({
    minLength: securitySettings.passwordPolicy.minLength,
    expirationDays: securitySettings.passwordPolicy.expirationDays,
    preventReuse: securitySettings.passwordPolicy.preventReuse,
    lockoutDuration: securitySettings.passwordPolicy.lockoutDuration,
    requireUppercase: securitySettings.passwordPolicy.requireUppercase,
    requireLowercase: securitySettings.passwordPolicy.requireLowercase,
    requireNumbers: securitySettings.passwordPolicy.requireNumbers,
    requireSpecialChars: securitySettings.passwordPolicy.requireSpecialChars,
    mfaEnabled: securitySettings.mfaSettings.enabled,
    mfaRequired: securitySettings.mfaSettings.required,
    mfaGracePeriod: securitySettings.mfaSettings.gracePeriodDays,
    sessionTimeout: securitySettings.sessionSettings.sessionTimeout,
    maxConcurrentSessions: securitySettings.sessionSettings.maxConcurrentSessions,
    rememberMeDuration: securitySettings.sessionSettings.rememberMeDuration,
    requireReauthForSensitive: securitySettings.sessionSettings.requireReauthForSensitive,
    ipRestrictionsEnabled: securitySettings.ipRestrictions.enabled,
  });

  // Notification settings state
  const [notifications, setNotifications] = useState({
    emailEnabled: notificationSettings.emailNotifications.enabled,
    digestFrequency: notificationSettings.emailNotifications.digestFrequency,
    emailSecurity: notificationSettings.emailNotifications.categories.security,
    emailCompliance: notificationSettings.emailNotifications.categories.compliance,
    emailRisks: notificationSettings.emailNotifications.categories.risks,
    emailTasks: notificationSettings.emailNotifications.categories.tasks,
    emailReports: notificationSettings.emailNotifications.categories.reports,
    emailSystem: notificationSettings.emailNotifications.categories.system,
    inAppEnabled: notificationSettings.inAppNotifications.enabled,
    showBadge: notificationSettings.inAppNotifications.showBadge,
    playSound: notificationSettings.inAppNotifications.playSound,
    criticalRiskAlerts: notificationSettings.alertSettings.criticalRiskAlerts,
    complianceDeadlines: notificationSettings.alertSettings.complianceDeadlines,
    auditReminders: notificationSettings.alertSettings.auditReminders,
    systemAlerts: notificationSettings.alertSettings.systemAlerts,
    escalationAlerts: notificationSettings.alertSettings.escalationAlerts,
  });

  // Integration settings state
  const [integrations, setIntegrations] = useState({
    ssoEnabled: integrationSettings.sso.enabled,
    ssoEnforceForAll: integrationSettings.sso.enforceForAllUsers,
    ssoProvider: integrationSettings.sso.provider,
    ssoEntityId: integrationSettings.sso.entityId,
    ssoUrl: integrationSettings.sso.ssoUrl,
  });

  // Data management settings state
  const [dataSettings, setDataSettings] = useState({
    backupEnabled: dataManagementSettings.backup.enabled,
    backupFrequency: dataManagementSettings.backup.frequency,
    backupRetention: dataManagementSettings.backup.retentionDays,
    backupEncryption: dataManagementSettings.backup.encryption,
    retentionAuditLogs: dataManagementSettings.dataRetention.auditLogs,
    retentionRiskAssessments: dataManagementSettings.dataRetention.riskAssessments,
    retentionComplianceRecords: dataManagementSettings.dataRetention.complianceRecords,
    retentionArchivedData: dataManagementSettings.dataRetention.archivedData,
    retentionDeletedRecords: dataManagementSettings.dataRetention.deletedRecords,
    exportIncludeAttachments: dataManagementSettings.export.includeAttachments,
    exportRequireApproval: dataManagementSettings.export.requireApproval,
    importValidateBeforeImport: dataManagementSettings.import.validateBeforeImport,
    importDuplicateHandling: dataManagementSettings.import.duplicateHandling,
  });

  // Branding settings state
  const [branding, setBranding] = useState({
    primaryColor: brandingSettings.primaryColor,
    secondaryColor: brandingSettings.secondaryColor,
    accentColor: brandingSettings.accentColor,
    emailHeaderColor: brandingSettings.emailTemplate.headerColor,
    emailLogoPosition: brandingSettings.emailTemplate.logoPosition,
    emailFooterText: brandingSettings.emailTemplate.footerText,
  });

  // Save handlers for each section
  const handleSaveGeneral = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("General settings saved successfully");
    } catch (error) {
      toast.error("Failed to save general settings");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveSecurity = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Security settings saved successfully");
    } catch (error) {
      toast.error("Failed to save security settings");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveNotifications = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Notification settings saved successfully");
    } catch (error) {
      toast.error("Failed to save notification settings");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveIntegrations = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Integration settings saved successfully");
    } catch (error) {
      toast.error("Failed to save integration settings");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDataManagement = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Data management settings saved successfully");
    } catch (error) {
      toast.error("Failed to save data management settings");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveBranding = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Branding settings saved successfully");
    } catch (error) {
      toast.error("Failed to save branding settings");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyApiKey = async (key: string) => {
    try {
      await navigator.clipboard.writeText(key);
      toast.success("API key copied to clipboard");
    } catch (error) {
      toast.error("Failed to copy API key");
    }
  };

  const handleDeleteApiKey = async (keyName: string) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success(`API key "${keyName}" deleted successfully`);
    } catch (error) {
      toast.error("Failed to delete API key");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteWebhook = async (webhookName: string) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success(`Webhook "${webhookName}" deleted successfully`);
    } catch (error) {
      toast.error("Failed to delete webhook");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleTestWebhook = async (webhookName: string) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success(`Webhook "${webhookName}" tested successfully`);
    } catch (error) {
      toast.error("Failed to test webhook");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGenerateApiKey = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("New API key generated successfully");
      setNewApiKeyDialog(false);
    } catch (error) {
      toast.error("Failed to generate API key");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddWebhook = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Webhook added successfully");
      setNewWebhookDialog(false);
    } catch (error) {
      toast.error("Failed to add webhook");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBackupNow = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Backup started successfully");
    } catch (error) {
      toast.error("Failed to start backup");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadBackup = async () => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      toast.success("Backup download started");
    } catch (error) {
      toast.error("Failed to download backup");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Organization Settings"
        description="Configure organization preferences, security, integrations, and more"
      >
        <Button disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Save Changes
            </>
          )}
        </Button>
      </PageHeader>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="general">
            <Building2 className="mr-2 h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="security">
            <Shield className="mr-2 h-4 w-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="notifications">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="integrations">
            <Plug className="mr-2 h-4 w-4" />
            Integrations
          </TabsTrigger>
          <TabsTrigger value="workflows">
            <GitBranch className="mr-2 h-4 w-4" />
            Workflows
          </TabsTrigger>
          <TabsTrigger value="data">
            <Database className="mr-2 h-4 w-4" />
            Data
          </TabsTrigger>
          <TabsTrigger value="branding">
            <Palette className="mr-2 h-4 w-4" />
            Branding
          </TabsTrigger>
        </TabsList>

        {/* General Settings Tab */}
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Organization Information</CardTitle>
              <CardDescription>
                Basic information about your organization
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Organization Name</Label>
                  <Input
                    id="name"
                    value={generalSettings.organizationName}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, organizationName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="legalName">Legal Name</Label>
                  <Input
                    id="legalName"
                    value={generalSettings.legalName}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, legalName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="industry">Industry</Label>
                  <Select
                    value={generalSettings.industry}
                    onValueChange={(value) => setGeneralSettings({ ...generalSettings, industry: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem key={industry} value={industry}>
                          {industry}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="size">Company Size</Label>
                  <Select
                    value={generalSettings.size}
                    onValueChange={(value) => setGeneralSettings({ ...generalSettings, size: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {companySizes.map((size) => (
                        <SelectItem key={size} value={size}>
                          {size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={generalSettings.website}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, website: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Contact Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={generalSettings.email}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, email: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input
                    id="phone"
                    value={generalSettings.phone}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, phone: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="foundedYear">Founded Year</Label>
                  <Input
                    id="foundedYear"
                    type="number"
                    value={generalSettings.foundedYear}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, foundedYear: parseInt(e.target.value) })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Address</CardTitle>
              <CardDescription>
                Organization physical address
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 space-y-2">
                  <Label htmlFor="street">Street Address</Label>
                  <Input
                    id="street"
                    value={generalSettings.street}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, street: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="city">City</Label>
                  <Input
                    id="city"
                    value={generalSettings.city}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, city: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="state">State/Province</Label>
                  <Input
                    id="state"
                    value={generalSettings.state}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, state: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="postalCode">Postal Code</Label>
                  <Input
                    id="postalCode"
                    value={generalSettings.postalCode}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, postalCode: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="country">Country</Label>
                  <Input
                    id="country"
                    value={generalSettings.country}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, country: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Regional Settings</CardTitle>
              <CardDescription>
                Timezone, currency, and language preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={generalSettings.timezone}
                    onValueChange={(value) => setGeneralSettings({ ...generalSettings, timezone: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {timezones.map((tz) => (
                        <SelectItem key={tz.value} value={tz.value}>
                          {tz.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currency">Currency</Label>
                  <Select
                    value={generalSettings.currency}
                    onValueChange={(value) => setGeneralSettings({ ...generalSettings, currency: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {currencies.map((curr) => (
                        <SelectItem key={curr.value} value={curr.value}>
                          {curr.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Select
                    value={generalSettings.language}
                    onValueChange={(value) => setGeneralSettings({ ...generalSettings, language: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {languages.map((lang) => (
                        <SelectItem key={lang.value} value={lang.value}>
                          {lang.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={handleSaveGeneral} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save General Settings
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Settings Tab */}
        <TabsContent value="security" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Password Policy
              </CardTitle>
              <CardDescription>
                Configure password requirements for all users
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Minimum Length</Label>
                  <Input
                    type="number"
                    value={security.minLength}
                    onChange={(e) => setSecurity({ ...security, minLength: parseInt(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Password Expiration (days)</Label>
                  <Input
                    type="number"
                    value={security.expirationDays}
                    onChange={(e) => setSecurity({ ...security, expirationDays: parseInt(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Prevent Password Reuse (count)</Label>
                  <Input
                    type="number"
                    value={security.preventReuse}
                    onChange={(e) => setSecurity({ ...security, preventReuse: parseInt(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Lockout Duration (minutes)</Label>
                  <Input
                    type="number"
                    value={security.lockoutDuration}
                    onChange={(e) => setSecurity({ ...security, lockoutDuration: parseInt(e.target.value) })}
                  />
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <SettingRow label="Require Uppercase Letters" description="At least one uppercase letter (A-Z)">
                  <Switch
                    checked={security.requireUppercase}
                    onCheckedChange={(checked) => setSecurity({ ...security, requireUppercase: checked })}
                  />
                </SettingRow>
                <SettingRow label="Require Lowercase Letters" description="At least one lowercase letter (a-z)">
                  <Switch
                    checked={security.requireLowercase}
                    onCheckedChange={(checked) => setSecurity({ ...security, requireLowercase: checked })}
                  />
                </SettingRow>
                <SettingRow label="Require Numbers" description="At least one number (0-9)">
                  <Switch
                    checked={security.requireNumbers}
                    onCheckedChange={(checked) => setSecurity({ ...security, requireNumbers: checked })}
                  />
                </SettingRow>
                <SettingRow label="Require Special Characters" description="At least one special character (!@#$%^&*)">
                  <Switch
                    checked={security.requireSpecialChars}
                    onCheckedChange={(checked) => setSecurity({ ...security, requireSpecialChars: checked })}
                  />
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="h-5 w-5" />
                Multi-Factor Authentication
              </CardTitle>
              <CardDescription>
                Configure MFA requirements for your organization
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <SettingRow label="Enable MFA" description="Allow users to enable multi-factor authentication">
                  <Switch
                    checked={security.mfaEnabled}
                    onCheckedChange={(checked) => setSecurity({ ...security, mfaEnabled: checked })}
                  />
                </SettingRow>
                <SettingRow label="Require MFA" description="Require all users to enable MFA">
                  <Switch
                    checked={security.mfaRequired}
                    onCheckedChange={(checked) => setSecurity({ ...security, mfaRequired: checked })}
                  />
                </SettingRow>
                <SettingRow label="Grace Period (days)" description="Days before MFA becomes required for new users">
                  <Input
                    type="number"
                    className="w-20"
                    value={security.mfaGracePeriod}
                    onChange={(e) => setSecurity({ ...security, mfaGracePeriod: parseInt(e.target.value) })}
                  />
                </SettingRow>
              </div>
              <Separator className="my-4" />
              <div>
                <Label className="text-sm font-medium">Allowed MFA Methods</Label>
                <div className="flex gap-2 mt-2">
                  {securitySettings.mfaSettings.methods.map((method) => (
                    <Badge key={method} variant="secondary" className="capitalize">
                      {method}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Session Settings
              </CardTitle>
              <CardDescription>
                Configure user session behavior
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <SettingRow label="Session Timeout (minutes)" description="Automatically log out inactive users">
                  <Input
                    type="number"
                    className="w-20"
                    value={security.sessionTimeout}
                    onChange={(e) => setSecurity({ ...security, sessionTimeout: parseInt(e.target.value) })}
                  />
                </SettingRow>
                <SettingRow label="Max Concurrent Sessions" description="Maximum number of simultaneous sessions per user">
                  <Input
                    type="number"
                    className="w-20"
                    value={security.maxConcurrentSessions}
                    onChange={(e) => setSecurity({ ...security, maxConcurrentSessions: parseInt(e.target.value) })}
                  />
                </SettingRow>
                <SettingRow label="Remember Me Duration (days)" description="How long to keep users logged in">
                  <Input
                    type="number"
                    className="w-20"
                    value={security.rememberMeDuration}
                    onChange={(e) => setSecurity({ ...security, rememberMeDuration: parseInt(e.target.value) })}
                  />
                </SettingRow>
                <SettingRow label="Re-authenticate for Sensitive Actions" description="Require password for critical operations">
                  <Switch
                    checked={security.requireReauthForSensitive}
                    onCheckedChange={(checked) => setSecurity({ ...security, requireReauthForSensitive: checked })}
                  />
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                IP Restrictions
              </CardTitle>
              <CardDescription>
                Control access based on IP addresses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SettingRow label="Enable IP Restrictions" description="Only allow access from specified IP addresses">
                <Switch
                  checked={security.ipRestrictionsEnabled}
                  onCheckedChange={(checked) => setSecurity({ ...security, ipRestrictionsEnabled: checked })}
                />
              </SettingRow>
              <Separator className="my-4" />
              <div className="space-y-4">
                <div>
                  <Label className="text-sm font-medium">Allowed IP Addresses</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {securitySettings.ipRestrictions.allowedIps.map((ip) => (
                      <Badge key={ip} variant="outline" className="font-mono">
                        {ip}
                        <button className="ml-1 hover:text-destructive">
                          <XCircle className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                    <Button variant="outline" size="sm">
                      <Plus className="h-3 w-3 mr-1" />
                      Add IP
                    </Button>
                  </div>
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={handleSaveSecurity} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Security Settings
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Email Notifications
              </CardTitle>
              <CardDescription>
                Configure email notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SettingRow label="Enable Email Notifications" description="Send notifications via email">
                <Switch
                  checked={notifications.emailEnabled}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, emailEnabled: checked })}
                />
              </SettingRow>
              <SettingRow label="Digest Frequency" description="How often to send notification digests">
                <Select
                  value={notifications.digestFrequency}
                  onValueChange={(value) => setNotifications({ ...notifications, digestFrequency: value })}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="realtime">Real-time</SelectItem>
                    <SelectItem value="hourly">Hourly</SelectItem>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                  </SelectContent>
                </Select>
              </SettingRow>
              <Separator className="my-4" />
              <div>
                <Label className="text-sm font-medium mb-3 block">Notification Categories</Label>
                <div className="grid grid-cols-2 gap-2">
                  <SettingRow label="Security Alerts">
                    <Switch
                      checked={notifications.emailSecurity}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, emailSecurity: checked })}
                    />
                  </SettingRow>
                  <SettingRow label="Compliance Updates">
                    <Switch
                      checked={notifications.emailCompliance}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, emailCompliance: checked })}
                    />
                  </SettingRow>
                  <SettingRow label="Risk Notifications">
                    <Switch
                      checked={notifications.emailRisks}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, emailRisks: checked })}
                    />
                  </SettingRow>
                  <SettingRow label="Task Assignments">
                    <Switch
                      checked={notifications.emailTasks}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, emailTasks: checked })}
                    />
                  </SettingRow>
                  <SettingRow label="Report Generation">
                    <Switch
                      checked={notifications.emailReports}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, emailReports: checked })}
                    />
                  </SettingRow>
                  <SettingRow label="System Alerts">
                    <Switch
                      checked={notifications.emailSystem}
                      onCheckedChange={(checked) => setNotifications({ ...notifications, emailSystem: checked })}
                    />
                  </SettingRow>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                In-App Notifications
              </CardTitle>
              <CardDescription>
                Configure in-application notification preferences
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SettingRow label="Enable In-App Notifications" description="Show notifications within the application">
                <Switch
                  checked={notifications.inAppEnabled}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, inAppEnabled: checked })}
                />
              </SettingRow>
              <SettingRow label="Show Badge Count" description="Display unread notification count">
                <Switch
                  checked={notifications.showBadge}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, showBadge: checked })}
                />
              </SettingRow>
              <SettingRow label="Play Sound" description="Play sound for new notifications">
                <Switch
                  checked={notifications.playSound}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, playSound: checked })}
                />
              </SettingRow>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Alert Settings
              </CardTitle>
              <CardDescription>
                Configure critical alerts and escalations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SettingRow label="Critical Risk Alerts" description="Immediate alerts for critical risks">
                <Switch
                  checked={notifications.criticalRiskAlerts}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, criticalRiskAlerts: checked })}
                />
              </SettingRow>
              <SettingRow label="Compliance Deadlines" description="Alerts for upcoming compliance deadlines">
                <Switch
                  checked={notifications.complianceDeadlines}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, complianceDeadlines: checked })}
                />
              </SettingRow>
              <SettingRow label="Audit Reminders" description="Reminders for scheduled audits">
                <Switch
                  checked={notifications.auditReminders}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, auditReminders: checked })}
                />
              </SettingRow>
              <SettingRow label="System Alerts" description="System health and maintenance alerts">
                <Switch
                  checked={notifications.systemAlerts}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, systemAlerts: checked })}
                />
              </SettingRow>
              <SettingRow label="Escalation Alerts" description="Alerts when items are escalated">
                <Switch
                  checked={notifications.escalationAlerts}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, escalationAlerts: checked })}
                />
              </SettingRow>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Alert Recipients</CardTitle>
              <CardDescription>
                Configure who receives specific types of alerts
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-sm font-medium">Admin Alerts</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {notificationSettings.recipients.adminAlerts.map((email) => (
                    <Badge key={email} variant="secondary">
                      {email}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Security Alerts</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {notificationSettings.recipients.securityAlerts.map((email) => (
                    <Badge key={email} variant="secondary">
                      {email}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <Label className="text-sm font-medium">Compliance Alerts</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {notificationSettings.recipients.complianceAlerts.map((email) => (
                    <Badge key={email} variant="secondary">
                      {email}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={handleSaveNotifications} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Notification Settings
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Single Sign-On (SSO)
              </CardTitle>
              <CardDescription>
                Configure SAML-based single sign-on
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SettingRow label="Enable SSO" description="Allow users to sign in with SSO">
                <Switch
                  checked={integrations.ssoEnabled}
                  onCheckedChange={(checked) => setIntegrations({ ...integrations, ssoEnabled: checked })}
                />
              </SettingRow>
              <SettingRow label="Enforce SSO for All Users" description="Require all users to use SSO">
                <Switch
                  checked={integrations.ssoEnforceForAll}
                  onCheckedChange={(checked) => setIntegrations({ ...integrations, ssoEnforceForAll: checked })}
                />
              </SettingRow>
              <Separator className="my-4" />
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>SSO Provider</Label>
                  <Input
                    value={integrations.ssoProvider}
                    onChange={(e) => setIntegrations({ ...integrations, ssoProvider: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Entity ID</Label>
                  <Input
                    value={integrations.ssoEntityId}
                    onChange={(e) => setIntegrations({ ...integrations, ssoEntityId: e.target.value })}
                  />
                </div>
                <div className="col-span-2 space-y-2">
                  <Label>SSO URL</Label>
                  <Input
                    value={integrations.ssoUrl}
                    onChange={(e) => setIntegrations({ ...integrations, ssoUrl: e.target.value })}
                  />
                </div>
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={handleSaveIntegrations} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save SSO Settings
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Key className="h-5 w-5" />
                  API Keys
                </CardTitle>
                <CardDescription>
                  Manage API keys for external integrations
                </CardDescription>
              </div>
              <Button onClick={() => setNewApiKeyDialog(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Generate Key
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Key</TableHead>
                    <TableHead>Permissions</TableHead>
                    <TableHead>Last Used</TableHead>
                    <TableHead>Expires</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {integrationSettings.apiKeys.map((key) => (
                    <TableRow key={key.id}>
                      <TableCell className="font-medium">{key.name}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="text-xs bg-muted px-2 py-1 rounded">
                            {showApiKey === key.id ? key.key : "••••••••••••••••"}
                          </code>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => setShowApiKey(showApiKey === key.id ? null : key.id)}
                          >
                            {showApiKey === key.id ? (
                              <EyeOff className="h-3 w-3" />
                            ) : (
                              <Eye className="h-3 w-3" />
                            )}
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => handleCopyApiKey(key.key)}
                            disabled={isSubmitting}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {key.permissions.slice(0, 2).map((perm) => (
                            <Badge key={perm} variant="outline" className="text-xs">
                              {perm}
                            </Badge>
                          ))}
                          {key.permissions.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{key.permissions.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {key.lastUsed || "Never"}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {key.expiresAt || "Never"}
                      </TableCell>
                      <TableCell>
                        <ApiKeyStatusBadge status={key.status} />
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-destructive"
                          onClick={() => handleDeleteApiKey(key.name)}
                          disabled={isSubmitting}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Webhook className="h-5 w-5" />
                  Webhooks
                </CardTitle>
                <CardDescription>
                  Send notifications to external services
                </CardDescription>
              </div>
              <Button onClick={() => setNewWebhookDialog(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Webhook
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>URL</TableHead>
                    <TableHead>Events</TableHead>
                    <TableHead>Last Triggered</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {integrationSettings.webhooks.map((hook) => (
                    <TableRow key={hook.id}>
                      <TableCell className="font-medium">{hook.name}</TableCell>
                      <TableCell>
                        <code className="text-xs bg-muted px-2 py-1 rounded truncate max-w-[200px] block">
                          {hook.url}
                        </code>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {hook.events.slice(0, 2).map((event) => (
                            <Badge key={event} variant="outline" className="text-xs">
                              {event}
                            </Badge>
                          ))}
                          {hook.events.length > 2 && (
                            <Badge variant="outline" className="text-xs">
                              +{hook.events.length - 2}
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {hook.lastTriggered
                          ? new Date(hook.lastTriggered).toLocaleString()
                          : "Never"}
                      </TableCell>
                      <TableCell>
                        <WebhookStatusBadge status={hook.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleTestWebhook(hook.name)}
                            disabled={isSubmitting}
                          >
                            <RefreshCw className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive"
                            onClick={() => handleDeleteWebhook(hook.name)}
                            disabled={isSubmitting}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AppWindow className="h-5 w-5" />
                Connected Apps
              </CardTitle>
              <CardDescription>
                Third-party applications integrated with your GRC platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {integrationSettings.connectedApps.map((app) => (
                  <Card key={app.id}>
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                            <AppWindow className="h-5 w-5" />
                          </div>
                          <div>
                            <h4 className="font-medium">{app.name}</h4>
                            <p className="text-xs text-muted-foreground">{app.type}</p>
                          </div>
                        </div>
                        <AppStatusBadge status={app.status} />
                      </div>
                      <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                        <span>
                          Last sync: {app.lastSync ? new Date(app.lastSync).toLocaleString() : "Never"}
                        </span>
                        <Button variant="ghost" size="sm">
                          <Settings className="h-4 w-4 mr-1" />
                          Configure
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Workflows Tab */}
        <TabsContent value="workflows" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflows</CardTitle>
              <CardDescription>
                Configure approval requirements for different actions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {Object.entries(workflowSettings.approvalWorkflows).map(([key, workflow]) => (
                <div key={key} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-medium capitalize">{key.replace(/([A-Z])/g, " $1").trim()}</h4>
                    <Switch defaultChecked={workflow.enabled} />
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground">Required Approvers</Label>
                      <p className="font-medium">{workflow.requiredApprovers}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Escalation Days</Label>
                      <p className="font-medium">{workflow.escalationDays} days</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Approver Roles</Label>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {workflow.approverRoles.map((role) => (
                          <Badge key={role} variant="secondary" className="text-xs">
                            {role}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="h-5 w-5" />
                  Automation Rules
                </CardTitle>
                <CardDescription>
                  Automate actions based on triggers and conditions
                </CardDescription>
              </div>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Rule
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule Name</TableHead>
                    <TableHead>Trigger</TableHead>
                    <TableHead>Conditions</TableHead>
                    <TableHead>Actions</TableHead>
                    <TableHead>Last Triggered</TableHead>
                    <TableHead>Enabled</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workflowSettings.automationRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell className="font-medium">{rule.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{rule.trigger}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {rule.conditions.map((cond, i) => (
                            <Badge key={i} variant="secondary" className="text-xs font-mono">
                              {cond}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {rule.actions.map((action, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {action.replace(/_/g, " ")}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {rule.lastTriggered
                          ? new Date(rule.lastTriggered).toLocaleString()
                          : "Never"}
                      </TableCell>
                      <TableCell>
                        <Switch defaultChecked={rule.enabled} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                Escalation Rules
              </CardTitle>
              <CardDescription>
                Automatically escalate items based on conditions
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Rule Name</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Escalate To</TableHead>
                    <TableHead>After Days</TableHead>
                    <TableHead>Enabled</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {workflowSettings.escalationRules.map((rule) => (
                    <TableRow key={rule.id}>
                      <TableCell className="font-medium">{rule.name}</TableCell>
                      <TableCell>{rule.condition}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{rule.escalateTo}</Badge>
                      </TableCell>
                      <TableCell>{rule.afterDays} days</TableCell>
                      <TableCell>
                        <Switch defaultChecked={rule.enabled} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Management Tab */}
        <TabsContent value="data" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <HardDrive className="h-5 w-5" />
                Backup Settings
              </CardTitle>
              <CardDescription>
                Configure automatic data backups
              </CardDescription>
            </CardHeader>
            <CardContent>
              <SettingRow label="Enable Automatic Backups" description="Automatically backup your data">
                <Switch
                  checked={dataSettings.backupEnabled}
                  onCheckedChange={(checked) => setDataSettings({ ...dataSettings, backupEnabled: checked })}
                />
              </SettingRow>
              <SettingRow label="Backup Frequency" description="How often to create backups">
                <Select
                  value={dataSettings.backupFrequency}
                  onValueChange={(value) => setDataSettings({ ...dataSettings, backupFrequency: value })}
                >
                  <SelectTrigger className="w-32">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>
              </SettingRow>
              <SettingRow label="Retention Period (days)" description="How long to keep backups">
                <Input
                  type="number"
                  className="w-20"
                  value={dataSettings.backupRetention}
                  onChange={(e) => setDataSettings({ ...dataSettings, backupRetention: parseInt(e.target.value) })}
                />
              </SettingRow>
              <SettingRow label="Encrypt Backups" description="Encrypt backup data at rest">
                <Switch
                  checked={dataSettings.backupEncryption}
                  onCheckedChange={(checked) => setDataSettings({ ...dataSettings, backupEncryption: checked })}
                />
              </SettingRow>
              <Separator className="my-4" />
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Last Backup</Label>
                  <p className="font-medium">
                    {dataManagementSettings.backup.lastBackup
                      ? new Date(dataManagementSettings.backup.lastBackup).toLocaleString()
                      : "Never"}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Next Scheduled</Label>
                  <p className="font-medium">
                    {new Date(dataManagementSettings.backup.nextScheduled).toLocaleString()}
                  </p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Storage Location</Label>
                  <p className="font-medium">{dataManagementSettings.backup.location}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" onClick={handleDownloadBackup} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Downloading...
                    </>
                  ) : (
                    <>
                      <Download className="mr-2 h-4 w-4" />
                      Download Backup
                    </>
                  )}
                </Button>
                <Button variant="outline" onClick={handleBackupNow} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Backing up...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="mr-2 h-4 w-4" />
                      Backup Now
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Data Retention
              </CardTitle>
              <CardDescription>
                Configure how long to retain different types of data
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <SettingRow label="Audit Logs" description="Retention period for audit logs">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      className="w-20"
                      value={dataSettings.retentionAuditLogs}
                      onChange={(e) => setDataSettings({ ...dataSettings, retentionAuditLogs: parseInt(e.target.value) })}
                    />
                    <span className="text-sm text-muted-foreground">days</span>
                  </div>
                </SettingRow>
                <SettingRow label="Risk Assessments" description="Retention period for risk assessments">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      className="w-20"
                      value={dataSettings.retentionRiskAssessments}
                      onChange={(e) => setDataSettings({ ...dataSettings, retentionRiskAssessments: parseInt(e.target.value) })}
                    />
                    <span className="text-sm text-muted-foreground">days</span>
                  </div>
                </SettingRow>
                <SettingRow label="Compliance Records" description="Retention period for compliance records">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      className="w-20"
                      value={dataSettings.retentionComplianceRecords}
                      onChange={(e) => setDataSettings({ ...dataSettings, retentionComplianceRecords: parseInt(e.target.value) })}
                    />
                    <span className="text-sm text-muted-foreground">days</span>
                  </div>
                </SettingRow>
                <SettingRow label="Archived Data" description="Retention period for archived data">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      className="w-20"
                      value={dataSettings.retentionArchivedData}
                      onChange={(e) => setDataSettings({ ...dataSettings, retentionArchivedData: parseInt(e.target.value) })}
                    />
                    <span className="text-sm text-muted-foreground">days</span>
                  </div>
                </SettingRow>
                <SettingRow label="Deleted Records" description="Days before permanently deleting">
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      className="w-20"
                      value={dataSettings.retentionDeletedRecords}
                      onChange={(e) => setDataSettings({ ...dataSettings, retentionDeletedRecords: parseInt(e.target.value) })}
                    />
                    <span className="text-sm text-muted-foreground">days</span>
                  </div>
                </SettingRow>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5" />
                  Export Settings
                </CardTitle>
                <CardDescription>
                  Configure data export options
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Allowed Formats</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {dataManagementSettings.export.allowedFormats.map((format) => (
                        <Badge key={format} variant="secondary" className="uppercase">
                          {format}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <SettingRow label="Max Records" description="Maximum records per export">
                    <span className="font-medium">{dataManagementSettings.export.maxRecords.toLocaleString()}</span>
                  </SettingRow>
                  <SettingRow label="Include Attachments" description="Include file attachments in exports">
                    <Switch
                      checked={dataSettings.exportIncludeAttachments}
                      onCheckedChange={(checked) => setDataSettings({ ...dataSettings, exportIncludeAttachments: checked })}
                    />
                  </SettingRow>
                  <SettingRow label="Require Approval" description="Require approval for bulk exports">
                    <Switch
                      checked={dataSettings.exportRequireApproval}
                      onCheckedChange={(checked) => setDataSettings({ ...dataSettings, exportRequireApproval: checked })}
                    />
                  </SettingRow>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Import Settings
                </CardTitle>
                <CardDescription>
                  Configure data import options
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium">Allowed Formats</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {dataManagementSettings.import.allowedFormats.map((format) => (
                        <Badge key={format} variant="secondary" className="uppercase">
                          {format}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <SettingRow label="Max File Size" description="Maximum file size for imports">
                    <span className="font-medium">{dataManagementSettings.import.maxFileSize} MB</span>
                  </SettingRow>
                  <SettingRow label="Validate Before Import" description="Validate data before importing">
                    <Switch
                      checked={dataSettings.importValidateBeforeImport}
                      onCheckedChange={(checked) => setDataSettings({ ...dataSettings, importValidateBeforeImport: checked })}
                    />
                  </SettingRow>
                  <SettingRow label="Duplicate Handling" description="How to handle duplicate records">
                    <Select
                      value={dataSettings.importDuplicateHandling}
                      onValueChange={(value) => setDataSettings({ ...dataSettings, importDuplicateHandling: value })}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="skip">Skip</SelectItem>
                        <SelectItem value="update">Update</SelectItem>
                        <SelectItem value="create_new">Create New</SelectItem>
                      </SelectContent>
                    </Select>
                  </SettingRow>
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="flex justify-end">
            <Button onClick={handleSaveDataManagement} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="mr-2 h-4 w-4" />
                  Save Data Settings
                </>
              )}
            </Button>
          </div>
        </TabsContent>

        {/* Branding Tab */}
        <TabsContent value="branding" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Brand Colors</CardTitle>
              <CardDescription>
                Customize the color scheme of your GRC platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Primary Color</Label>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-10 w-10 rounded-lg border"
                      style={{ backgroundColor: branding.primaryColor }}
                    />
                    <Input
                      value={branding.primaryColor}
                      onChange={(e) => setBranding({ ...branding, primaryColor: e.target.value })}
                      className="font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Secondary Color</Label>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-10 w-10 rounded-lg border"
                      style={{ backgroundColor: branding.secondaryColor }}
                    />
                    <Input
                      value={branding.secondaryColor}
                      onChange={(e) => setBranding({ ...branding, secondaryColor: e.target.value })}
                      className="font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Accent Color</Label>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-10 w-10 rounded-lg border"
                      style={{ backgroundColor: branding.accentColor }}
                    />
                    <Input
                      value={branding.accentColor}
                      onChange={(e) => setBranding({ ...branding, accentColor: e.target.value })}
                      className="font-mono"
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Logo & Assets</CardTitle>
              <CardDescription>
                Upload your organization&apos;s logo and branding assets
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label>Logo</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mt-2">
                      Drop logo here or click to upload
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, SVG up to 2MB
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Favicon</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mt-2">
                      Drop favicon here or click to upload
                    </p>
                    <p className="text-xs text-muted-foreground">
                      ICO, PNG 32x32
                    </p>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Login Background</Label>
                  <div className="border-2 border-dashed rounded-lg p-6 text-center">
                    <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mt-2">
                      Drop image here or click to upload
                    </p>
                    <p className="text-xs text-muted-foreground">
                      PNG, JPG up to 5MB
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Email Template</CardTitle>
              <CardDescription>
                Customize the appearance of email notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Header Color</Label>
                  <div className="flex items-center gap-2">
                    <div
                      className="h-10 w-10 rounded-lg border"
                      style={{ backgroundColor: branding.emailHeaderColor }}
                    />
                    <Input
                      value={branding.emailHeaderColor}
                      onChange={(e) => setBranding({ ...branding, emailHeaderColor: e.target.value })}
                      className="font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Logo Position</Label>
                  <Select
                    value={branding.emailLogoPosition}
                    onValueChange={(value) => setBranding({ ...branding, emailLogoPosition: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="left">Left</SelectItem>
                      <SelectItem value="center">Center</SelectItem>
                      <SelectItem value="right">Right</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Footer Text</Label>
                <Input
                  value={branding.emailFooterText}
                  onChange={(e) => setBranding({ ...branding, emailFooterText: e.target.value })}
                />
              </div>
              <div className="flex justify-end pt-4">
                <Button onClick={handleSaveBranding} disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Save Branding Settings
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* New API Key Dialog */}
      <Dialog open={newApiKeyDialog} onOpenChange={setNewApiKeyDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Generate New API Key</DialogTitle>
            <DialogDescription>
              Create a new API key for external integrations
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="keyName">Key Name</Label>
              <Input id="keyName" placeholder="e.g., Production Integration" />
            </div>
            <div className="space-y-2">
              <Label>Permissions</Label>
              <div className="grid grid-cols-2 gap-2">
                {["read:risks", "write:risks", "read:controls", "write:controls", "read:reports", "read:all", "write:all"].map((perm) => (
                  <div key={perm} className="flex items-center gap-2">
                    <input type="checkbox" id={perm} className="rounded" />
                    <Label htmlFor={perm} className="text-sm font-normal">
                      {perm}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="expiration">Expiration</Label>
              <Select defaultValue="1year">
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30days">30 Days</SelectItem>
                  <SelectItem value="90days">90 Days</SelectItem>
                  <SelectItem value="1year">1 Year</SelectItem>
                  <SelectItem value="never">Never</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewApiKeyDialog(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleGenerateApiKey} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Key"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* New Webhook Dialog */}
      <Dialog open={newWebhookDialog} onOpenChange={setNewWebhookDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Webhook</DialogTitle>
            <DialogDescription>
              Configure a webhook to send notifications to external services
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="webhookName">Webhook Name</Label>
              <Input id="webhookName" placeholder="e.g., Slack Notifications" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="webhookUrl">Webhook URL</Label>
              <Input id="webhookUrl" placeholder="https://..." />
            </div>
            <div className="space-y-2">
              <Label>Events</Label>
              <div className="grid grid-cols-2 gap-2">
                {["risk.created", "risk.updated", "risk.critical", "control.failed", "incident.created", "all"].map((event) => (
                  <div key={event} className="flex items-center gap-2">
                    <input type="checkbox" id={event} className="rounded" />
                    <Label htmlFor={event} className="text-sm font-normal">
                      {event}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setNewWebhookDialog(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleAddWebhook} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add Webhook"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

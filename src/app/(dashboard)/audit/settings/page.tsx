"use client";

import { useState } from "react";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Settings,
  Save,
  Plus,
  Edit,
  Trash2,
  Users,
  FileText,
  Bell,
  Shield,
  Clock,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { auditSettingsCategories, auditTeamMembers } from "@/lib/dummy-data";

const auditTemplates = [
  { id: "t1", name: "IT General Controls", type: "IT", sections: 8, lastUsed: "2024-12-15", status: "Active" },
  { id: "t2", name: "SOX 404 Testing", type: "SOX", sections: 12, lastUsed: "2024-12-10", status: "Active" },
  { id: "t3", name: "Vendor Assessment", type: "Operational", sections: 6, lastUsed: "2024-11-20", status: "Active" },
  { id: "t4", name: "Privacy Compliance", type: "Compliance", sections: 10, lastUsed: "2024-11-15", status: "Active" },
  { id: "t5", name: "Financial Controls", type: "Financial", sections: 9, lastUsed: "2024-10-30", status: "Draft" },
];

const findingCategories = [
  { id: "fc1", name: "Access Control", count: 15, description: "User access and authentication issues" },
  { id: "fc2", name: "Change Management", count: 8, description: "Change control process deficiencies" },
  { id: "fc3", name: "Segregation of Duties", count: 12, description: "SoD conflicts and violations" },
  { id: "fc4", name: "Financial Controls", count: 10, description: "Financial reporting control gaps" },
  { id: "fc5", name: "Third Party Risk", count: 6, description: "Vendor and supplier risks" },
  { id: "fc6", name: "Privacy Compliance", count: 9, description: "Data privacy and protection issues" },
  { id: "fc7", name: "IT Operations", count: 7, description: "IT operational deficiencies" },
  { id: "fc8", name: "HR Compliance", count: 4, description: "Human resources related issues" },
];

type SettingValue = string | number | boolean;

interface Setting {
  key: string;
  name: string;
  description: string;
  value: SettingValue;
  type: string;
  options?: string[];
}

interface SettingsCategory {
  id: string;
  name: string;
  description: string;
  settings: Setting[];
}

interface Template {
  id: string;
  name: string;
  type: string;
  sections: number;
  lastUsed: string;
  status: string;
}

interface FindingCategory {
  id: string;
  name: string;
  count: number;
  description: string;
}

export default function AuditSettingsPage() {
  // State management
  const [activeTab, setActiveTab] = useState("general");
  const [showTemplateDialog, setShowTemplateDialog] = useState(false);
  const [showCategoryDialog, setShowCategoryDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Settings state
  const [settingsCategories, setSettingsCategories] = useState<SettingsCategory[]>(auditSettingsCategories);
  const [templates, setTemplates] = useState<Template[]>(auditTemplates);
  const [categories, setCategories] = useState<FindingCategory[]>(findingCategories);

  // Template form state
  const [newTemplate, setNewTemplate] = useState({
    name: "",
    type: "",
    description: ""
  });

  // Category form state
  const [newCategory, setNewCategory] = useState({
    name: "",
    description: ""
  });

  // Edit states
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [editingCategory, setEditingCategory] = useState<FindingCategory | null>(null);

  // Handlers for settings changes
  const handleSettingChange = (categoryId: string, settingKey: string, value: SettingValue) => {
    setSettingsCategories(prev =>
      prev.map(cat =>
        cat.id === categoryId
          ? {
              ...cat,
              settings: cat.settings.map(setting =>
                setting.key === settingKey ? { ...setting, value } : setting
              )
            }
          : cat
      )
    );
  };

  // Save all settings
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

  // Template CRUD operations
  const handleCreateTemplate = async () => {
    if (!newTemplate.name || !newTemplate.type) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const template: Template = {
        id: `t${templates.length + 1}`,
        name: newTemplate.name,
        type: newTemplate.type,
        sections: 0,
        lastUsed: new Date().toISOString().split('T')[0],
        status: "Draft"
      };

      setTemplates([...templates, template]);
      setNewTemplate({ name: "", type: "", description: "" });
      setShowTemplateDialog(false);
      toast.success("Template created successfully");
    } catch (error) {
      toast.error("Failed to create template");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateTemplate = async () => {
    if (!editingTemplate) return;

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setTemplates(templates.map(t =>
        t.id === editingTemplate.id ? editingTemplate : t
      ));

      setEditingTemplate(null);
      toast.success("Template updated successfully");
    } catch (error) {
      toast.error("Failed to update template");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTemplate = async (id: string) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setTemplates(templates.filter(t => t.id !== id));
      toast.success("Template deleted successfully");
    } catch (error) {
      toast.error("Failed to delete template");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Category CRUD operations
  const handleCreateCategory = async () => {
    if (!newCategory.name) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const category: FindingCategory = {
        id: `fc${categories.length + 1}`,
        name: newCategory.name,
        description: newCategory.description,
        count: 0
      };

      setCategories([...categories, category]);
      setNewCategory({ name: "", description: "" });
      setShowCategoryDialog(false);
      toast.success("Category created successfully");
    } catch (error) {
      toast.error("Failed to create category");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateCategory = async () => {
    if (!editingCategory) return;

    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setCategories(categories.map(c =>
        c.id === editingCategory.id ? editingCategory : c
      ));

      setEditingCategory(null);
      toast.success("Category updated successfully");
    } catch (error) {
      toast.error("Failed to update category");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setCategories(categories.filter(c => c.id !== id));
      toast.success("Category deleted successfully");
    } catch (error) {
      toast.error("Failed to delete category");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Settings"
        description="Configure internal audit parameters and preferences"
      >
        <Button onClick={handleSaveSettings} disabled={isSubmitting}>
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

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="flex-wrap">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="findings">Findings</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="reporting">Reporting</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          {settingsCategories.slice(0, 2).map((category) => (
            <Card key={category.id}>
              <CardHeader>
                <CardTitle className="text-base">{category.name}</CardTitle>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.settings.map((setting) => (
                  <div key={setting.key} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex-1">
                      <p className="font-medium text-sm">{setting.name}</p>
                      <p className="text-xs text-muted-foreground">{setting.description}</p>
                    </div>
                    <div className="ml-4">
                      {setting.type === "boolean" ? (
                        <Switch
                          checked={setting.value as boolean}
                          onCheckedChange={(checked) =>
                            handleSettingChange(category.id, setting.key, checked)
                          }
                        />
                      ) : setting.type === "number" ? (
                        <Input
                          type="number"
                          value={setting.value as number}
                          onChange={(e) =>
                            handleSettingChange(category.id, setting.key, parseInt(e.target.value) || 0)
                          }
                          className="w-24"
                        />
                      ) : setting.type === "select" ? (
                        <Select
                          value={setting.value as string}
                          onValueChange={(value) =>
                            handleSettingChange(category.id, setting.key, value)
                          }
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {(setting as any).options?.map((opt: string) => (
                              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <Input
                          value={setting.value as string}
                          onChange={(e) =>
                            handleSettingChange(category.id, setting.key, e.target.value)
                          }
                          className="w-48"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="findings" className="space-y-4">
          {/* Finding SLAs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Finding Management</CardTitle>
              <CardDescription>Configure finding tracking and remediation settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {settingsCategories[2]?.settings.map((setting) => (
                <div key={setting.key} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{setting.name}</p>
                    <p className="text-xs text-muted-foreground">{setting.description}</p>
                  </div>
                  <div className="ml-4">
                    {setting.type === "boolean" ? (
                      <Switch
                        checked={setting.value as boolean}
                        onCheckedChange={(checked) =>
                          handleSettingChange(settingsCategories[2].id, setting.key, checked)
                        }
                      />
                    ) : (
                      <Input
                        type="number"
                        value={setting.value as number}
                        onChange={(e) =>
                          handleSettingChange(settingsCategories[2].id, setting.key, parseInt(e.target.value) || 0)
                        }
                        className="w-24"
                      />
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Finding Categories */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Finding Categories</CardTitle>
                <CardDescription>Manage categories for classifying findings</CardDescription>
              </div>
              <Button
                size="sm"
                onClick={() => {
                  setEditingCategory(null);
                  setNewCategory({ name: "", description: "" });
                  setShowCategoryDialog(true);
                }}
                disabled={isSubmitting}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Category
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Category Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Findings</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {categories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell className="text-muted-foreground">{category.description}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">{category.count}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setEditingCategory(category);
                              setShowCategoryDialog(true);
                            }}
                            disabled={isSubmitting}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteCategory(category.id)}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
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
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base">Audit Templates</CardTitle>
                <CardDescription>Pre-configured templates for common audit types</CardDescription>
              </div>
              <Button
                size="sm"
                onClick={() => {
                  setEditingTemplate(null);
                  setNewTemplate({ name: "", type: "", description: "" });
                  setShowTemplateDialog(true);
                }}
                disabled={isSubmitting}
              >
                <Plus className="mr-2 h-4 w-4" />
                New Template
              </Button>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Template Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Sections</TableHead>
                    <TableHead>Last Used</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {templates.map((template) => (
                    <TableRow key={template.id}>
                      <TableCell className="font-medium">{template.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{template.type}</Badge>
                      </TableCell>
                      <TableCell>{template.sections} sections</TableCell>
                      <TableCell>{new Date(template.lastUsed).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Badge className={template.status === "Active" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-700"}>
                          {template.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button variant="ghost" size="sm" disabled={isSubmitting}>
                            <FileText className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setEditingTemplate(template);
                              setShowTemplateDialog(true);
                            }}
                            disabled={isSubmitting}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteTemplate(template.id)}
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? (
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

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Workpaper Templates</CardTitle>
              <CardDescription>Standard workpaper formats for documentation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  { name: "Test of Controls", type: "Testing", icon: Shield },
                  { name: "Interview Notes", type: "Documentation", icon: Users },
                  { name: "Evidence Tracker", type: "Evidence", icon: FileText },
                  { name: "Issue Summary", type: "Findings", icon: AlertTriangle },
                  { name: "Risk Assessment", type: "Planning", icon: Settings },
                  { name: "Time Tracking", type: "Admin", icon: Clock },
                ].map((wp, i) => (
                  <Card key={i} className="border">
                    <CardContent className="pt-4">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <wp.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{wp.name}</p>
                          <p className="text-xs text-muted-foreground">{wp.type}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Notification Preferences</CardTitle>
              <CardDescription>Configure when and how notifications are sent</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {settingsCategories[3]?.settings.map((setting) => (
                <div key={setting.key} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{setting.name}</p>
                    <p className="text-xs text-muted-foreground">{setting.description}</p>
                  </div>
                  <div className="ml-4">
                    {setting.type === "boolean" ? (
                      <Switch
                        checked={setting.value as boolean}
                        onCheckedChange={(checked) =>
                          handleSettingChange(settingsCategories[3].id, setting.key, checked)
                        }
                      />
                    ) : (
                      <Input
                        type="number"
                        value={setting.value as number}
                        onChange={(e) =>
                          handleSettingChange(settingsCategories[3].id, setting.key, parseInt(e.target.value) || 0)
                        }
                        className="w-24"
                      />
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Email Templates</CardTitle>
              <CardDescription>Customize notification email content</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: "Audit Kickoff", description: "Sent when audit begins" },
                  { name: "Finding Notification", description: "Sent when finding is created" },
                  { name: "SLA Reminder", description: "Sent before finding due date" },
                  { name: "Audit Completion", description: "Sent when audit is finalized" },
                ].map((template, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{template.name}</p>
                      <p className="text-sm text-muted-foreground">{template.description}</p>
                    </div>
                    <Button variant="outline" size="sm">
                      <Edit className="mr-2 h-4 w-4" />
                      Edit
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Audit Team Management</CardTitle>
              <CardDescription>Manage team members and their roles</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Certifications</TableHead>
                    <TableHead>Active Audits</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {auditTeamMembers.map((member) => (
                    <TableRow key={member.id}>
                      <TableCell className="font-medium">{member.name}</TableCell>
                      <TableCell>{member.role}</TableCell>
                      <TableCell className="text-muted-foreground">{member.email}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {member.certifications.slice(0, 2).map((cert, i) => (
                            <Badge key={i} variant="outline" className="text-xs">{cert}</Badge>
                          ))}
                          {member.certifications.length > 2 && (
                            <Badge variant="outline" className="text-xs">+{member.certifications.length - 2}</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{member.activeAudits}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-700">{member.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Role Permissions</CardTitle>
              <CardDescription>Configure access levels for audit roles</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Role</TableHead>
                    <TableHead>Create Audits</TableHead>
                    <TableHead>Create Findings</TableHead>
                    <TableHead>Approve Reports</TableHead>
                    <TableHead>Manage Settings</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { role: "Audit Director", create: true, findings: true, approve: true, settings: true },
                    { role: "Senior Auditor", create: true, findings: true, approve: true, settings: false },
                    { role: "Staff Auditor", create: false, findings: true, approve: false, settings: false },
                    { role: "Audit Viewer", create: false, findings: false, approve: false, settings: false },
                  ].map((role, i) => (
                    <TableRow key={i}>
                      <TableCell className="font-medium">{role.role}</TableCell>
                      <TableCell><Switch checked={role.create} /></TableCell>
                      <TableCell><Switch checked={role.findings} /></TableCell>
                      <TableCell><Switch checked={role.approve} /></TableCell>
                      <TableCell><Switch checked={role.settings} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reporting" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Report Configuration</CardTitle>
              <CardDescription>Configure default report settings and distribution</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {settingsCategories[4]?.settings.map((setting) => (
                <div key={setting.key} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex-1">
                    <p className="font-medium text-sm">{setting.name}</p>
                    <p className="text-xs text-muted-foreground">{setting.description}</p>
                  </div>
                  <div className="ml-4">
                    {setting.type === "boolean" ? (
                      <Switch
                        checked={setting.value as boolean}
                        onCheckedChange={(checked) =>
                          handleSettingChange(settingsCategories[4].id, setting.key, checked)
                        }
                      />
                    ) : setting.type === "select" ? (
                      <Select
                        value={setting.value as string}
                        onValueChange={(value) =>
                          handleSettingChange(settingsCategories[4].id, setting.key, value)
                        }
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {(setting as any).options?.map((opt: string) => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        value={setting.value as string}
                        onChange={(e) =>
                          handleSettingChange(settingsCategories[4].id, setting.key, e.target.value)
                        }
                        className="w-64"
                      />
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Report Sections</CardTitle>
              <CardDescription>Configure which sections appear in audit reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 md:grid-cols-2">
                {[
                  { name: "Executive Summary", enabled: true },
                  { name: "Audit Scope and Objectives", enabled: true },
                  { name: "Methodology", enabled: true },
                  { name: "Findings Summary", enabled: true },
                  { name: "Detailed Findings", enabled: true },
                  { name: "Management Responses", enabled: true },
                  { name: "Risk Assessment", enabled: true },
                  { name: "Recommendations", enabled: true },
                  { name: "Appendices", enabled: false },
                  { name: "Distribution List", enabled: true },
                ].map((section, i) => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="font-medium">{section.name}</span>
                    <Switch checked={section.enabled} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Template Dialog */}
      <Dialog open={showTemplateDialog} onOpenChange={setShowTemplateDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingTemplate ? "Edit Audit Template" : "Create Audit Template"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Template Name</Label>
              <Input
                placeholder="Enter template name"
                value={editingTemplate ? editingTemplate.name : newTemplate.name}
                onChange={(e) => {
                  if (editingTemplate) {
                    setEditingTemplate({ ...editingTemplate, name: e.target.value });
                  } else {
                    setNewTemplate({ ...newTemplate, name: e.target.value });
                  }
                }}
              />
            </div>
            <div className="space-y-2">
              <Label>Audit Type</Label>
              <Select
                value={editingTemplate ? editingTemplate.type : newTemplate.type}
                onValueChange={(value) => {
                  if (editingTemplate) {
                    setEditingTemplate({ ...editingTemplate, type: value });
                  } else {
                    setNewTemplate({ ...newTemplate, type: value });
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="SOX">SOX</SelectItem>
                  <SelectItem value="Operational">Operational</SelectItem>
                  <SelectItem value="Financial">Financial</SelectItem>
                  <SelectItem value="Compliance">Compliance</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the template..."
                rows={3}
                value={newTemplate.description}
                onChange={(e) =>
                  setNewTemplate({ ...newTemplate, description: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowTemplateDialog(false);
                setEditingTemplate(null);
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={editingTemplate ? handleUpdateTemplate : handleCreateTemplate}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {editingTemplate ? "Updating..." : "Creating..."}
                </>
              ) : (
                <>{editingTemplate ? "Update Template" : "Create Template"}</>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Category Dialog */}
      <Dialog open={showCategoryDialog} onOpenChange={setShowCategoryDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingCategory ? "Edit Finding Category" : "Add Finding Category"}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Category Name</Label>
              <Input
                placeholder="Enter category name"
                value={editingCategory ? editingCategory.name : newCategory.name}
                onChange={(e) => {
                  if (editingCategory) {
                    setEditingCategory({ ...editingCategory, name: e.target.value });
                  } else {
                    setNewCategory({ ...newCategory, name: e.target.value });
                  }
                }}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the category..."
                rows={3}
                value={editingCategory ? editingCategory.description : newCategory.description}
                onChange={(e) => {
                  if (editingCategory) {
                    setEditingCategory({ ...editingCategory, description: e.target.value });
                  } else {
                    setNewCategory({ ...newCategory, description: e.target.value });
                  }
                }}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowCategoryDialog(false);
                setEditingCategory(null);
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={editingCategory ? handleUpdateCategory : handleCreateCategory}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  {editingCategory ? "Updating..." : "Adding..."}
                </>
              ) : (
                <>{editingCategory ? "Update Category" : "Add Category"}</>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

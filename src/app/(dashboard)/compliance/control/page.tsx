"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Upload,
  Download,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  FileText,
  Filter,
  BarChart3,
  Shield,
  ExternalLink,
  Loader2,
} from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Checkbox } from "@/components/ui/checkbox";

import {
  controls as initialControls,
  frameworks,
  evidence,
  getControlStats,
  getEvidenceByControlId,
  iso27001Categories,
  controlOwners,
  type Control,
  type Evidence,
} from "@/lib/dummy-data";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";

function ControlStatusBadge({ status }: { status: Control["status"] }) {
  const config = {
    FULLY_IMPLEMENTED: {
      label: "Implemented",
      className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      icon: CheckCircle2,
    },
    PARTIALLY_IMPLEMENTED: {
      label: "Partial",
      className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      icon: Clock,
    },
    NOT_IMPLEMENTED: {
      label: "Not Implemented",
      className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      icon: XCircle,
    },
    NOT_APPLICABLE: {
      label: "N/A",
      className: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
      icon: AlertTriangle,
    },
  };

  const { label, className, icon: Icon } = config[status];

  return (
    <Badge variant="outline" className={`border-0 ${className}`}>
      <Icon className="mr-1 h-3 w-3" />
      {label}
    </Badge>
  );
}

function PriorityBadge({ priority }: { priority: Control["priority"] }) {
  const styles = {
    Low: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
    Medium: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    High: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    Critical: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <Badge variant="outline" className={`border-0 ${styles[priority]}`}>
      {priority}
    </Badge>
  );
}

function getFileIcon(fileType: string) {
  if (fileType.includes("pdf")) {
    return <FileText className="h-4 w-4 text-red-500" />;
  }
  if (fileType.includes("excel") || fileType.includes("spreadsheet") || fileType.includes("csv")) {
    return <FileText className="h-4 w-4 text-green-500" />;
  }
  return <FileText className="h-4 w-4 text-gray-500" />;
}

export default function ControlPage() {
  // State management for controls data
  const [controls, setControls] = useState<Control[]>(initialControls);

  // Filter states
  const [search, setSearch] = useState("");
  const [frameworkFilter, setFrameworkFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");

  // Dialog states
  const [isAddControlOpen, setIsAddControlOpen] = useState(false);
  const [isEditControlOpen, setIsEditControlOpen] = useState(false);
  const [selectedControl, setSelectedControl] = useState<Control | null>(null);
  const [editingControl, setEditingControl] = useState<Control | null>(null);
  const [controlToDelete, setControlToDelete] = useState<Control | null>(null);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  // Loading state
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [controlForm, setControlForm] = useState({
    controlId: "",
    name: "",
    description: "",
    frameworkId: "",
    category: "",
    owner: "",
    priority: "Medium" as Control["priority"],
    status: "NOT_IMPLEMENTED" as Control["status"],
    dueDate: "",
  });

  const stats = getControlStats();

  // Get unique categories from all controls
  const categories = [...new Set(controls.map((c) => c.category))];

  const filteredControls = controls.filter((control) => {
    const matchesSearch =
      control.name.toLowerCase().includes(search.toLowerCase()) ||
      control.controlId.toLowerCase().includes(search.toLowerCase()) ||
      control.description.toLowerCase().includes(search.toLowerCase());
    const matchesFramework = frameworkFilter === "all" || control.frameworkId === frameworkFilter;
    const matchesStatus = statusFilter === "all" || control.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || control.category === categoryFilter;
    const matchesPriority = priorityFilter === "all" || control.priority === priorityFilter;
    return matchesSearch && matchesFramework && matchesStatus && matchesCategory && matchesPriority;
  });

  // ===== CONTROL HANDLERS =====
  const handleCreateControl = () => {
    setEditingControl(null);
    setControlForm({
      controlId: "",
      name: "",
      description: "",
      frameworkId: "",
      category: "",
      owner: "",
      priority: "Medium",
      status: "NOT_IMPLEMENTED",
      dueDate: "",
    });
    setIsAddControlOpen(true);
  };

  const handleAddControl = async () => {
    if (!controlForm.controlId || !controlForm.name || !controlForm.frameworkId || !controlForm.category || !controlForm.owner) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const framework = frameworks.find(f => f.id === controlForm.frameworkId);
      const newControl: Control = {
        id: `ctrl_${Date.now()}`,
        controlId: controlForm.controlId,
        name: controlForm.name,
        description: controlForm.description,
        frameworkId: controlForm.frameworkId,
        frameworkName: framework?.name || "",
        status: controlForm.status,
        owner: controlForm.owner,
        dueDate: controlForm.dueDate || null,
        evidenceCount: 0,
        priority: controlForm.priority,
        category: controlForm.category,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setControls([newControl, ...controls]);
      setIsAddControlOpen(false);
      setControlForm({
        controlId: "",
        name: "",
        description: "",
        frameworkId: "",
        category: "",
        owner: "",
        priority: "Medium",
        status: "NOT_IMPLEMENTED",
        dueDate: "",
      });
      toast.success("Control created successfully");
    } catch (error) {
      toast.error("Failed to create control");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditControl = (control: Control) => {
    setEditingControl(control);
    setControlForm({
      controlId: control.controlId,
      name: control.name,
      description: control.description,
      frameworkId: control.frameworkId,
      category: control.category,
      owner: control.owner,
      priority: control.priority,
      status: control.status,
      dueDate: control.dueDate || "",
    });
    setIsEditControlOpen(true);
  };

  const handleSaveControl = async () => {
    if (!editingControl) return;
    if (!controlForm.controlId || !controlForm.name || !controlForm.frameworkId || !controlForm.category || !controlForm.owner) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const framework = frameworks.find(f => f.id === controlForm.frameworkId);
      setControls(controls.map(c => c.id === editingControl.id ? {
        ...c,
        controlId: controlForm.controlId,
        name: controlForm.name,
        description: controlForm.description,
        frameworkId: controlForm.frameworkId,
        frameworkName: framework?.name || c.frameworkName,
        status: controlForm.status,
        owner: controlForm.owner,
        dueDate: controlForm.dueDate || null,
        priority: controlForm.priority,
        category: controlForm.category,
        updatedAt: new Date().toISOString(),
      } : c));

      setIsEditControlOpen(false);
      setEditingControl(null);
      toast.success("Control updated successfully");
    } catch (error) {
      toast.error("Failed to update control");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteControl = async () => {
    if (!controlToDelete) return;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setControls(controls.filter(c => c.id !== controlToDelete.id));
      setControlToDelete(null);
      toast.success(`Control ${controlToDelete.controlId} deleted`);
    } catch (error) {
      toast.error("Failed to delete control");
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleRowSelection = (controlId: string) => {
    setSelectedRows((prev) =>
      prev.includes(controlId)
        ? prev.filter((id) => id !== controlId)
        : [...prev, controlId]
    );
  };

  const toggleAllRows = () => {
    if (selectedRows.length === filteredControls.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(filteredControls.map((c) => c.id));
    }
  };

  // Calculate implementation rate by framework
  const frameworkStats = frameworks.map((fw) => {
    const fwControls = controls.filter((c) => c.frameworkId === fw.id);
    const implemented = fwControls.filter((c) => c.status === "FULLY_IMPLEMENTED").length;
    return {
      ...fw,
      controlCount: fwControls.length,
      implemented,
      rate: fwControls.length > 0 ? Math.round((implemented / fwControls.length) * 100) : 0,
    };
  }).filter((fw) => fw.controlCount > 0);

  return (
    <div>
      <PageHeader
        title="Control Library"
        description="Manage security and compliance controls across all frameworks"
      >
        <Button onClick={handleCreateControl}>
          <Plus className="mr-2 h-4 w-4" />
          Add Control
        </Button>
      </PageHeader>

      {/* Add Control Dialog */}
      <Dialog open={isAddControlOpen} onOpenChange={setIsAddControlOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Add New Control</DialogTitle>
            <DialogDescription>
              Create a new control and assign it to a framework.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="frameworkId">Framework *</Label>
                <Select
                  value={controlForm.frameworkId}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, frameworkId: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select framework" />
                  </SelectTrigger>
                  <SelectContent>
                    {frameworks.map((fw) => (
                      <SelectItem key={fw.id} value={fw.id}>
                        {fw.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="controlId">Control ID *</Label>
                <Input
                  id="controlId"
                  placeholder="e.g., A.5.1.1"
                  value={controlForm.controlId}
                  onChange={(e) =>
                    setControlForm({ ...controlForm, controlId: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="name">Control Name *</Label>
              <Input
                id="name"
                placeholder="Enter control name"
                value={controlForm.name}
                onChange={(e) =>
                  setControlForm({ ...controlForm, name: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the control requirements..."
                rows={3}
                value={controlForm.description}
                onChange={(e) =>
                  setControlForm({ ...controlForm, description: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="category">Category *</Label>
                <Select
                  value={controlForm.category}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {iso27001Categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="priority">Priority</Label>
                <Select
                  value={controlForm.priority}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, priority: value as Control["priority"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={controlForm.status}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, status: value as Control["status"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NOT_IMPLEMENTED">Not Implemented</SelectItem>
                    <SelectItem value="PARTIALLY_IMPLEMENTED">Partially Implemented</SelectItem>
                    <SelectItem value="FULLY_IMPLEMENTED">Fully Implemented</SelectItem>
                    <SelectItem value="NOT_APPLICABLE">Not Applicable</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="owner">Owner *</Label>
                <Select
                  value={controlForm.owner}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, owner: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select owner" />
                  </SelectTrigger>
                  <SelectContent>
                    {controlOwners.map((owner) => (
                      <SelectItem key={owner} value={owner}>
                        {owner}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dueDate">Due Date</Label>
              <Input
                id="dueDate"
                type="date"
                value={controlForm.dueDate}
                onChange={(e) =>
                  setControlForm({ ...controlForm, dueDate: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddControlOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddControl} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Control
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Control Dialog */}
      <Dialog open={isEditControlOpen} onOpenChange={setIsEditControlOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Control</DialogTitle>
            <DialogDescription>
              Update control information.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-frameworkId">Framework *</Label>
                <Select
                  value={controlForm.frameworkId}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, frameworkId: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select framework" />
                  </SelectTrigger>
                  <SelectContent>
                    {frameworks.map((fw) => (
                      <SelectItem key={fw.id} value={fw.id}>
                        {fw.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-controlId">Control ID *</Label>
                <Input
                  id="edit-controlId"
                  placeholder="e.g., A.5.1.1"
                  value={controlForm.controlId}
                  onChange={(e) =>
                    setControlForm({ ...controlForm, controlId: e.target.value })
                  }
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Control Name *</Label>
              <Input
                id="edit-name"
                placeholder="Enter control name"
                value={controlForm.name}
                onChange={(e) =>
                  setControlForm({ ...controlForm, name: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                placeholder="Describe the control requirements..."
                rows={3}
                value={controlForm.description}
                onChange={(e) =>
                  setControlForm({ ...controlForm, description: e.target.value })
                }
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-category">Category *</Label>
                <Select
                  value={controlForm.category}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, category: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {iso27001Categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-priority">Priority</Label>
                <Select
                  value={controlForm.priority}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, priority: value as Control["priority"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select
                  value={controlForm.status}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, status: value as Control["status"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NOT_IMPLEMENTED">Not Implemented</SelectItem>
                    <SelectItem value="PARTIALLY_IMPLEMENTED">Partially Implemented</SelectItem>
                    <SelectItem value="FULLY_IMPLEMENTED">Fully Implemented</SelectItem>
                    <SelectItem value="NOT_APPLICABLE">Not Applicable</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-owner">Owner *</Label>
                <Select
                  value={controlForm.owner}
                  onValueChange={(value) =>
                    setControlForm({ ...controlForm, owner: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select owner" />
                  </SelectTrigger>
                  <SelectContent>
                    {controlOwners.map((owner) => (
                      <SelectItem key={owner} value={owner}>
                        {owner}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-dueDate">Due Date</Label>
              <Input
                id="edit-dueDate"
                type="date"
                value={controlForm.dueDate}
                onChange={(e) =>
                  setControlForm({ ...controlForm, dueDate: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditControlOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveControl} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Control Confirmation */}
      <AlertDialog open={!!controlToDelete} onOpenChange={() => setControlToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Control</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete control {controlToDelete?.controlId} - {controlToDelete?.name}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteControl} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Controls</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              Across {frameworkStats.length} frameworks
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Implemented</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.fullyImplemented}</div>
            <p className="text-xs text-muted-foreground">
              {Math.round((stats.fullyImplemented / stats.total) * 100)}% of total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-600">Partial</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.partiallyImplemented}</div>
            <p className="text-xs text-muted-foreground">
              In progress
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Not Implemented</CardTitle>
            <XCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.notImplemented}</div>
            <p className="text-xs text-muted-foreground">
              Requires attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Evidence Files</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{evidence.length}</div>
            <p className="text-xs text-muted-foreground">
              Supporting documents
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Controls ({controls.length})</TabsTrigger>
          <TabsTrigger value="by-framework">By Framework</TabsTrigger>
          <TabsTrigger value="gaps">Implementation Gaps</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search controls..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={frameworkFilter} onValueChange={setFrameworkFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Framework" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Frameworks</SelectItem>
                {frameworks.map((fw) => (
                  <SelectItem key={fw.id} value={fw.id}>
                    {fw.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="FULLY_IMPLEMENTED">Implemented</SelectItem>
                <SelectItem value="PARTIALLY_IMPLEMENTED">Partial</SelectItem>
                <SelectItem value="NOT_IMPLEMENTED">Not Implemented</SelectItem>
                <SelectItem value="NOT_APPLICABLE">N/A</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={priorityFilter} onValueChange={setPriorityFilter}>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Bulk Actions */}
          {selectedRows.length > 0 && (
            <div className="flex items-center gap-4 p-3 bg-muted rounded-lg">
              <span className="text-sm font-medium">
                {selectedRows.length} control(s) selected
              </span>
              <Button size="sm" variant="outline">
                <Upload className="mr-2 h-3 w-3" />
                Bulk Upload Evidence
              </Button>
              <Button size="sm" variant="outline">
                Update Status
              </Button>
              <Button size="sm" variant="outline">
                Assign Owner
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setSelectedRows([])}
              >
                Clear Selection
              </Button>
            </div>
          )}

          {/* Controls Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[40px]">
                    <Checkbox
                      checked={
                        selectedRows.length === filteredControls.length &&
                        filteredControls.length > 0
                      }
                      onCheckedChange={toggleAllRows}
                    />
                  </TableHead>
                  <TableHead className="w-[100px]">ID</TableHead>
                  <TableHead>Control</TableHead>
                  <TableHead>Framework</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Evidence</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredControls.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={10} className="h-24 text-center">
                      No controls found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredControls.map((control) => (
                    <TableRow key={control.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedRows.includes(control.id)}
                          onCheckedChange={() => toggleRowSelection(control.id)}
                        />
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {control.controlId}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{control.name}</p>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {control.description}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Link
                          href={`/compliance/framework/${control.frameworkId}`}
                          className="hover:underline"
                        >
                          <Badge variant="outline">{control.frameworkName}</Badge>
                        </Link>
                      </TableCell>
                      <TableCell className="text-sm max-w-[150px] truncate">
                        {control.category}
                      </TableCell>
                      <TableCell>
                        <ControlStatusBadge status={control.status} />
                      </TableCell>
                      <TableCell>
                        <PriorityBadge priority={control.priority} />
                      </TableCell>
                      <TableCell className="text-sm">{control.owner}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm">{control.evidenceCount}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedControl(control)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditControl(control)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Upload className="mr-2 h-4 w-4" />
                              Upload Evidence
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => setControlToDelete(control)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredControls.length} of {controls.length} controls
            </p>
          </div>
        </TabsContent>

        <TabsContent value="by-framework" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {frameworkStats.map((fw) => (
              <Card key={fw.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{fw.name}</CardTitle>
                    <Badge variant="outline">{fw.version}</Badge>
                  </div>
                  <CardDescription>{fw.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span>Implementation Progress</span>
                      <span className="font-medium">{fw.rate}%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          fw.rate >= 80
                            ? "bg-green-500"
                            : fw.rate >= 50
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                        style={{ width: `${fw.rate}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>{fw.implemented} of {fw.controlCount} controls</span>
                      <Link
                        href={`/compliance/framework/${fw.id}`}
                        className="text-primary hover:underline flex items-center gap-1"
                      >
                        View <ExternalLink className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="gaps" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Implementation Gaps</CardTitle>
              <CardDescription>
                Controls that require attention - not implemented or only partially implemented
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>Control</TableHead>
                      <TableHead>Framework</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Priority</TableHead>
                      <TableHead>Due Date</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead className="w-[100px]">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {controls
                      .filter(
                        (c) =>
                          c.status === "NOT_IMPLEMENTED" ||
                          c.status === "PARTIALLY_IMPLEMENTED"
                      )
                      .sort((a, b) => {
                        const priorityOrder = { Critical: 0, High: 1, Medium: 2, Low: 3 };
                        return priorityOrder[a.priority] - priorityOrder[b.priority];
                      })
                      .map((control) => (
                        <TableRow key={control.id}>
                          <TableCell className="font-mono text-sm">
                            {control.controlId}
                          </TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{control.name}</p>
                              <p className="text-sm text-muted-foreground line-clamp-1">
                                {control.description}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{control.frameworkName}</Badge>
                          </TableCell>
                          <TableCell>
                            <ControlStatusBadge status={control.status} />
                          </TableCell>
                          <TableCell>
                            <PriorityBadge priority={control.priority} />
                          </TableCell>
                          <TableCell className="text-sm">
                            {control.dueDate || "-"}
                          </TableCell>
                          <TableCell className="text-sm">{control.owner}</TableCell>
                          <TableCell>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setSelectedControl(control)}
                            >
                              Address
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Control Detail Dialog */}
      <Dialog open={!!selectedControl} onOpenChange={() => setSelectedControl(null)}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
          {selectedControl && (
            <ControlDetailContent
              control={selectedControl}
              onClose={() => setSelectedControl(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ControlDetailContent({
  control,
  onClose,
}: {
  control: Control;
  onClose: () => void;
}) {
  const controlEvidence = getEvidenceByControlId(control.id);
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [status, setStatus] = useState(control.status);

  return (
    <>
      <DialogHeader>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="outline" className="font-mono">
            {control.controlId}
          </Badge>
          <ControlStatusBadge status={control.status} />
          <PriorityBadge priority={control.priority} />
          <Link
            href={`/compliance/framework/${control.frameworkId}`}
            className="text-sm text-primary hover:underline flex items-center gap-1"
          >
            {control.frameworkName} <ExternalLink className="h-3 w-3" />
          </Link>
        </div>
        <DialogTitle className="mt-2">{control.name}</DialogTitle>
        <DialogDescription>{control.description}</DialogDescription>
      </DialogHeader>
      <Separator />
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <Label className="text-muted-foreground">Category</Label>
            <p className="font-medium text-sm">{control.category}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Owner</Label>
            <p className="font-medium text-sm">{control.owner}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Due Date</Label>
            <p className="font-medium text-sm">{control.dueDate || "Not set"}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Last Updated</Label>
            <p className="font-medium text-sm">{control.updatedAt}</p>
          </div>
        </div>
        <Separator />
        <div>
          <Label className="text-muted-foreground">Implementation Status</Label>
          <Select value={status} onValueChange={(val) => setStatus(val as Control["status"])}>
            <SelectTrigger className="mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="NOT_IMPLEMENTED">Not Implemented</SelectItem>
              <SelectItem value="PARTIALLY_IMPLEMENTED">Partially Implemented</SelectItem>
              <SelectItem value="FULLY_IMPLEMENTED">Fully Implemented</SelectItem>
              <SelectItem value="NOT_APPLICABLE">Not Applicable</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label className="text-muted-foreground">Implementation Notes</Label>
          <Textarea
            placeholder="Add notes about the implementation status, progress, or blockers..."
            rows={3}
          />
        </div>
        <Separator />
        {/* Evidence Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <Label className="text-muted-foreground">
              Evidence ({controlEvidence.length} files)
            </Label>
            <Button size="sm" variant="outline" onClick={() => setIsUploadOpen(true)}>
              <Upload className="mr-2 h-3 w-3" />
              Upload
            </Button>
          </div>
          {controlEvidence.length === 0 ? (
            <div className="border border-dashed rounded-lg p-6 text-center">
              <FileText className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">No evidence uploaded yet</p>
              <Button
                size="sm"
                variant="link"
                className="mt-2"
                onClick={() => setIsUploadOpen(true)}
              >
                Upload your first file
              </Button>
            </div>
          ) : (
            <div className="space-y-2">
              {controlEvidence.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded">
                      {getFileIcon(ev.fileType)}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{ev.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {ev.uploadedBy} • {ev.uploadedAt}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button size="icon" variant="ghost">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button size="icon" variant="ghost" className="text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button>Save Changes</Button>
      </DialogFooter>

      {/* Upload Evidence Dialog */}
      <Dialog open={isUploadOpen} onOpenChange={setIsUploadOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload Evidence</DialogTitle>
            <DialogDescription>
              Upload evidence files for control {control.controlId}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="evidenceName">Evidence Name</Label>
              <Input id="evidenceName" placeholder="Enter evidence name" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="evidenceDescription">Description</Label>
              <Textarea
                id="evidenceDescription"
                placeholder="Describe this evidence..."
                rows={2}
              />
            </div>
            <div className="grid gap-2">
              <Label>File</Label>
              <div className="border border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  Click to upload or drag and drop
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  PDF, DOCX, XLSX, PNG, JPG up to 10MB
                </p>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsUploadOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setIsUploadOpen(false)}>
              Upload Evidence
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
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

import {
  getFrameworkById,
  getControlsByFrameworkId,
  getControlStats,
  getEvidenceByControlId,
  iso27001Categories,
  controlOwners,
  type Control,
  type Evidence,
} from "@/lib/dummy-data";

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
    Low: "bg-gray-100 text-gray-700",
    Medium: "bg-blue-100 text-blue-700",
    High: "bg-orange-100 text-orange-700",
    Critical: "bg-red-100 text-red-700",
  };

  return (
    <Badge variant="outline" className={`border-0 ${styles[priority]}`}>
      {priority}
    </Badge>
  );
}

export default function FrameworkDetailPage() {
  const params = useParams();
  const router = useRouter();
  const frameworkId = params.id as string;

  const framework = getFrameworkById(frameworkId);
  const frameworkControls = getControlsByFrameworkId(frameworkId);
  const stats = getControlStats(frameworkId);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [isAddControlOpen, setIsAddControlOpen] = useState(false);
  const [selectedControl, setSelectedControl] = useState<Control | null>(null);

  const [newControl, setNewControl] = useState({
    controlId: "",
    name: "",
    description: "",
    category: "",
    owner: "",
    priority: "Medium",
  });

  if (!framework) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <h2 className="text-xl font-semibold mb-2">Framework not found</h2>
        <p className="text-muted-foreground mb-4">
          The framework you are looking for does not exist.
        </p>
        <Button onClick={() => router.push("/compliance/framework")}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Frameworks
        </Button>
      </div>
    );
  }

  const categories = [...new Set(frameworkControls.map((c) => c.category))];

  const filteredControls = frameworkControls.filter((control) => {
    const matchesSearch =
      control.name.toLowerCase().includes(search.toLowerCase()) ||
      control.controlId.toLowerCase().includes(search.toLowerCase()) ||
      control.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || control.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || control.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleAddControl = () => {
    console.log("Adding control:", newControl);
    setIsAddControlOpen(false);
    setNewControl({
      controlId: "",
      name: "",
      description: "",
      category: "",
      owner: "",
      priority: "Medium",
    });
  };

  return (
    <div>
      {/* Breadcrumb & Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          onClick={() => router.push("/compliance/framework")}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Frameworks
        </Button>

        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold">{framework.name}</h1>
              <Badge variant="outline">{framework.version}</Badge>
              <Badge
                variant="outline"
                className={
                  framework.status === "Active"
                    ? "bg-green-100 text-green-700 border-0"
                    : framework.status === "Draft"
                    ? "bg-yellow-100 text-yellow-700 border-0"
                    : "bg-gray-100 text-gray-700 border-0"
                }
              >
                {framework.status}
              </Badge>
            </div>
            <p className="text-muted-foreground max-w-2xl">{framework.description}</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline">
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{framework.controlCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Implemented</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.fullyImplemented}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-yellow-600">Partial</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{stats.partiallyImplemented}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Not Implemented</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.notImplemented}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{framework.completionRate}%</div>
            <div className="w-full h-2 bg-muted rounded-full mt-2 overflow-hidden">
              <div
                className="h-full bg-primary rounded-full"
                style={{ width: `${framework.completionRate}%` }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls Section */}
      <Tabs defaultValue="controls" className="space-y-4">
        <TabsList>
          <TabsTrigger value="controls">Controls ({frameworkControls.length})</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="controls" className="space-y-4">
          {/* Filters and Actions */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search controls..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[180px]">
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
            </div>
            <Dialog open={isAddControlOpen} onOpenChange={setIsAddControlOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Control
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px]">
                <DialogHeader>
                  <DialogTitle>Add New Control</DialogTitle>
                  <DialogDescription>
                    Add a new control to {framework.name}
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="controlId">Control ID</Label>
                      <Input
                        id="controlId"
                        placeholder="e.g., A.5.1.1"
                        value={newControl.controlId}
                        onChange={(e) =>
                          setNewControl({ ...newControl, controlId: e.target.value })
                        }
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="priority">Priority</Label>
                      <Select
                        value={newControl.priority}
                        onValueChange={(value) =>
                          setNewControl({ ...newControl, priority: value })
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
                  <div className="grid gap-2">
                    <Label htmlFor="name">Control Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter control name"
                      value={newControl.name}
                      onChange={(e) =>
                        setNewControl({ ...newControl, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the control requirements..."
                      rows={3}
                      value={newControl.description}
                      onChange={(e) =>
                        setNewControl({ ...newControl, description: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="category">Category</Label>
                      <Select
                        value={newControl.category}
                        onValueChange={(value) =>
                          setNewControl({ ...newControl, category: value })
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
                      <Label htmlFor="owner">Owner</Label>
                      <Select
                        value={newControl.owner}
                        onValueChange={(value) =>
                          setNewControl({ ...newControl, owner: value })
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
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddControlOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddControl}>Add Control</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Controls Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[100px]">ID</TableHead>
                  <TableHead>Control</TableHead>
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
                    <TableCell colSpan={8} className="h-24 text-center">
                      No controls found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredControls.map((control) => (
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
                      <TableCell className="text-sm">{control.category}</TableCell>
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
                            <DropdownMenuItem>
                              <Upload className="mr-2 h-4 w-4" />
                              Upload Evidence
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">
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
              Showing {filteredControls.length} of {frameworkControls.length} controls
            </p>
          </div>
        </TabsContent>

        <TabsContent value="overview">
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Implementation by Category</CardTitle>
                <CardDescription>Control status grouped by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categories.map((category) => {
                    const categoryControls = frameworkControls.filter(
                      (c) => c.category === category
                    );
                    const implemented = categoryControls.filter(
                      (c) => c.status === "FULLY_IMPLEMENTED"
                    ).length;
                    const total = categoryControls.length;
                    const percentage = Math.round((implemented / total) * 100) || 0;

                    return (
                      <div key={category} className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>{category}</span>
                          <span className="text-muted-foreground">
                            {implemented}/{total}
                          </span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Status Distribution</CardTitle>
                <CardDescription>Overall control implementation status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full" />
                      <span>Fully Implemented</span>
                    </div>
                    <span className="font-medium">{stats.fullyImplemented}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                      <span>Partially Implemented</span>
                    </div>
                    <span className="font-medium">{stats.partiallyImplemented}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full" />
                      <span>Not Implemented</span>
                    </div>
                    <span className="font-medium">{stats.notImplemented}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-gray-400 rounded-full" />
                      <span>Not Applicable</span>
                    </div>
                    <span className="font-medium">{stats.notApplicable}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Activity History</CardTitle>
              <CardDescription>Recent changes to this framework</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: "Control A.5.1.1 marked as implemented", user: "John Smith", time: "2 hours ago" },
                  { action: "Evidence uploaded for A.6.1.1", user: "Jane Doe", time: "5 hours ago" },
                  { action: "Control A.7.2.2 updated", user: "Mike Johnson", time: "1 day ago" },
                  { action: "New control A.8.1.3 added", user: "Sarah Wilson", time: "2 days ago" },
                  { action: "Framework status changed to Active", user: "Admin", time: "1 week ago" },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 pb-4 border-b last:border-0">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                    <div className="flex-1">
                      <p className="text-sm">{item.action}</p>
                      <p className="text-xs text-muted-foreground">
                        by {item.user} • {item.time}
                      </p>
                    </div>
                  </div>
                ))}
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

  return (
    <>
      <DialogHeader>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono">
            {control.controlId}
          </Badge>
          <ControlStatusBadge status={control.status} />
          <PriorityBadge priority={control.priority} />
        </div>
        <DialogTitle className="mt-2">{control.name}</DialogTitle>
        <DialogDescription>{control.description}</DialogDescription>
      </DialogHeader>
      <Separator />
      <div className="grid gap-4 py-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-muted-foreground">Category</Label>
            <p className="font-medium">{control.category}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Owner</Label>
            <p className="font-medium">{control.owner}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Due Date</Label>
            <p className="font-medium">{control.dueDate || "Not set"}</p>
          </div>
          <div>
            <Label className="text-muted-foreground">Last Updated</Label>
            <p className="font-medium">{control.updatedAt}</p>
          </div>
        </div>
        <Separator />
        <div>
          <Label className="text-muted-foreground">Implementation Status</Label>
          <Select defaultValue={control.status}>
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
                      <FileText className="h-4 w-4 text-primary" />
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
          Close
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

"use client";

import { useState } from "react";
import Link from "next/link";
import { Metadata } from "next";
import {
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  FileText,
  CheckCircle2,
  Clock,
  Archive,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";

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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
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

import { frameworks as initialFrameworks, getFrameworkStats, type Framework } from "@/lib/dummy-data";

function StatusBadge({ status }: { status: Framework["status"] }) {
  const styles = {
    Active: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
    Draft: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    Archived: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
  };

  return (
    <Badge variant="outline" className={`border-0 ${styles[status]}`}>
      {status}
    </Badge>
  );
}

function CompletionBar({ value }: { value: number }) {
  const color =
    value >= 80 ? "bg-green-500" : value >= 50 ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="flex items-center gap-2">
      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-sm text-muted-foreground">{value}%</span>
    </div>
  );
}

export default function FrameworkPage() {
  const [frameworks, setFrameworks] = useState<Framework[]>(initialFrameworks);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFramework, setSelectedFramework] = useState<Framework | null>(null);
  const [newFramework, setNewFramework] = useState({
    name: "",
    version: "",
    description: "",
    status: "Draft" as Framework["status"],
  });
  const [editFramework, setEditFramework] = useState({
    name: "",
    version: "",
    description: "",
    status: "Draft" as Framework["status"],
  });

  const stats = getFrameworkStats();

  const filteredFrameworks = frameworks.filter((fw) => {
    const matchesSearch =
      fw.name.toLowerCase().includes(search.toLowerCase()) ||
      fw.description.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || fw.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateFramework = async () => {
    if (!newFramework.name || !newFramework.version || !newFramework.description) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const framework: Framework = {
        id: `fw-${Date.now()}`,
        name: newFramework.name,
        version: newFramework.version,
        description: newFramework.description,
        status: newFramework.status,
        controlCount: 0,
        completionRate: 0,
        lastUpdated: new Date().toLocaleDateString(),
        createdAt: new Date().toISOString(),
      };

      setFrameworks([...frameworks, framework]);
      toast.success("Framework created successfully");
      setIsCreateDialogOpen(false);
      setNewFramework({ name: "", version: "", description: "", status: "Draft" });
    } catch (error) {
      toast.error("Failed to create framework");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditClick = (framework: Framework) => {
    setSelectedFramework(framework);
    setEditFramework({
      name: framework.name,
      version: framework.version,
      description: framework.description,
      status: framework.status,
    });
    setIsEditDialogOpen(true);
  };

  const handleEditFramework = async () => {
    if (!editFramework.name || !editFramework.version || !editFramework.description) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setFrameworks(frameworks.map((fw) =>
        fw.id === selectedFramework?.id
          ? {
              ...fw,
              name: editFramework.name,
              version: editFramework.version,
              description: editFramework.description,
              status: editFramework.status,
              lastUpdated: new Date().toLocaleDateString(),
            }
          : fw
      ));
      toast.success("Framework updated successfully");
      setIsEditDialogOpen(false);
      setSelectedFramework(null);
    } catch (error) {
      toast.error("Failed to update framework");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteClick = (framework: Framework) => {
    setSelectedFramework(framework);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteFramework = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setFrameworks(frameworks.filter((fw) => fw.id !== selectedFramework?.id));
      toast.success("Framework deleted successfully");
      setIsDeleteDialogOpen(false);
      setSelectedFramework(null);
    } catch (error) {
      toast.error("Failed to delete framework");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Compliance Frameworks"
        description="Manage compliance frameworks and track control implementation"
      >
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Framework
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Add New Framework</DialogTitle>
              <DialogDescription>
                Create a new compliance framework to track controls and evidence.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">Framework Name</Label>
                <Input
                  id="name"
                  placeholder="e.g., ISO 27001"
                  value={newFramework.name}
                  onChange={(e) =>
                    setNewFramework({ ...newFramework, name: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="version">Version</Label>
                <Input
                  id="version"
                  placeholder="e.g., 2022"
                  value={newFramework.version}
                  onChange={(e) =>
                    setNewFramework({ ...newFramework, version: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe the framework..."
                  value={newFramework.description}
                  onChange={(e) =>
                    setNewFramework({ ...newFramework, description: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  value={newFramework.status}
                  onValueChange={(value) =>
                    setNewFramework({ ...newFramework, status: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Draft">Draft</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsCreateDialogOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button onClick={handleCreateFramework} disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Framework
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Frameworks</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              {stats.totalControls} total controls
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.active}</div>
            <p className="text-xs text-muted-foreground">Currently in use</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Draft</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.draft}</div>
            <p className="text-xs text-muted-foreground">Being prepared</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Completion</CardTitle>
            <Archive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgCompletion}%</div>
            <p className="text-xs text-muted-foreground">Across all frameworks</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search frameworks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Draft">Draft</SelectItem>
            <SelectItem value="Archived">Archived</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Framework</TableHead>
              <TableHead>Version</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Controls</TableHead>
              <TableHead>Completion</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredFrameworks.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No frameworks found.
                </TableCell>
              </TableRow>
            ) : (
              filteredFrameworks.map((framework) => (
                <TableRow key={framework.id}>
                  <TableCell>
                    <div>
                      <Link
                        href={`/compliance/framework/${framework.id}`}
                        className="font-medium hover:underline"
                      >
                        {framework.name}
                      </Link>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {framework.description}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>{framework.version}</TableCell>
                  <TableCell>
                    <StatusBadge status={framework.status} />
                  </TableCell>
                  <TableCell>{framework.controlCount}</TableCell>
                  <TableCell>
                    <CompletionBar value={framework.completionRate} />
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {framework.lastUpdated}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem asChild>
                          <Link href={`/compliance/framework/${framework.id}`}>
                            <Eye className="mr-2 h-4 w-4" />
                            View Details
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleEditClick(framework)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDeleteClick(framework)}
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

      {/* Pagination info */}
      <div className="flex items-center justify-between mt-4">
        <p className="text-sm text-muted-foreground">
          Showing {filteredFrameworks.length} of {frameworks.length} frameworks
        </p>
      </div>

      {/* Edit Framework Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Framework</DialogTitle>
            <DialogDescription>
              Update the framework details below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Framework Name</Label>
              <Input
                id="edit-name"
                placeholder="e.g., ISO 27001"
                value={editFramework.name}
                onChange={(e) =>
                  setEditFramework({ ...editFramework, name: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-version">Version</Label>
              <Input
                id="edit-version"
                placeholder="e.g., 2022"
                value={editFramework.version}
                onChange={(e) =>
                  setEditFramework({ ...editFramework, version: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                placeholder="Describe the framework..."
                value={editFramework.description}
                onChange={(e) =>
                  setEditFramework({ ...editFramework, description: e.target.value })
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select
                value={editFramework.status}
                onValueChange={(value: Framework["status"]) =>
                  setEditFramework({ ...editFramework, status: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Draft">Draft</SelectItem>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button onClick={handleEditFramework} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Framework
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Framework AlertDialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the framework
              "{selectedFramework?.name}" and remove all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteFramework}
              disabled={isSubmitting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

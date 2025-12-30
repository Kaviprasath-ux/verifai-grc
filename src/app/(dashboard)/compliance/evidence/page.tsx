"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Download,
  Trash2,
  FileText,
  Image,
  FileSpreadsheet,
  File,
  Upload,
  Filter,
  Calendar,
  Loader2,
  Edit,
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

import {
  evidence as dummyEvidence,
  controls,
  frameworks,
  type Evidence,
} from "@/lib/dummy-data";

// Extended evidence with control info
interface EvidenceWithControl extends Evidence {
  controlName: string;
  controlId: string;
  frameworkName: string;
  frameworkId: string;
}

function getFileIcon(fileType: string) {
  if (fileType.includes("pdf")) {
    return <FileText className="h-4 w-4 text-red-500" />;
  }
  if (fileType.includes("image") || fileType.includes("png") || fileType.includes("jpg")) {
    return <Image className="h-4 w-4 text-blue-500" />;
  }
  if (fileType.includes("excel") || fileType.includes("spreadsheet") || fileType.includes("csv")) {
    return <FileSpreadsheet className="h-4 w-4 text-green-500" />;
  }
  return <File className="h-4 w-4 text-gray-500" />;
}

function getFileTypeBadge(fileType: string) {
  let label = "Unknown";
  let className = "bg-gray-100 text-gray-700";

  if (fileType.includes("pdf")) {
    label = "PDF";
    className = "bg-red-100 text-red-700";
  } else if (fileType.includes("excel") || fileType.includes("spreadsheet")) {
    label = "Excel";
    className = "bg-green-100 text-green-700";
  } else if (fileType.includes("csv")) {
    label = "CSV";
    className = "bg-emerald-100 text-emerald-700";
  } else if (fileType.includes("image")) {
    label = "Image";
    className = "bg-blue-100 text-blue-700";
  } else if (fileType.includes("word") || fileType.includes("document")) {
    label = "Word";
    className = "bg-blue-100 text-blue-700";
  }

  return (
    <Badge variant="outline" className={`border-0 ${className}`}>
      {label}
    </Badge>
  );
}

export default function EvidencePage() {
  const [evidence, setEvidence] = useState<Evidence[]>(dummyEvidence);
  const [search, setSearch] = useState("");
  const [frameworkFilter, setFrameworkFilter] = useState<string>("all");
  const [fileTypeFilter, setFileTypeFilter] = useState<string>("all");
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceWithControl | null>(null);
  const [evidenceToDelete, setEvidenceToDelete] = useState<EvidenceWithControl | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state for Upload/Edit
  const [formData, setFormData] = useState({
    controlId: "",
    name: "",
    description: "",
  });

  // CRUD Handlers
  const handleUploadEvidence = async () => {
    if (!formData.controlId || !formData.name || !formData.description) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const newEvidence: Evidence = {
        id: `ev-${Date.now()}`,
        controlId: formData.controlId,
        name: formData.name,
        description: formData.description,
        fileUrl: `/documents/${formData.name.toLowerCase().replace(/\s+/g, '-')}.pdf`,
        fileType: "application/pdf",
        uploadedBy: "Current User",
        uploadedAt: new Date().toISOString().split('T')[0],
      };

      setEvidence([newEvidence, ...evidence]);
      toast.success("Evidence uploaded successfully");
      setIsUploadDialogOpen(false);
      setFormData({ controlId: "", name: "", description: "" });
    } catch (error) {
      toast.error("Failed to upload evidence");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditEvidence = async () => {
    if (!selectedEvidence || !formData.controlId || !formData.name || !formData.description) {
      toast.error("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setEvidence(evidence.map(ev =>
        ev.id === selectedEvidence.id
          ? {
              ...ev,
              controlId: formData.controlId,
              name: formData.name,
              description: formData.description,
            }
          : ev
      ));

      toast.success("Evidence updated successfully");
      setIsEditDialogOpen(false);
      setSelectedEvidence(null);
      setFormData({ controlId: "", name: "", description: "" });
    } catch (error) {
      toast.error("Failed to update evidence");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteEvidence = async () => {
    if (!evidenceToDelete) return;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setEvidence(evidence.filter(ev => ev.id !== evidenceToDelete.id));
      toast.success("Evidence deleted successfully");
      setEvidenceToDelete(null);
    } catch (error) {
      toast.error("Failed to delete evidence");
    } finally {
      setIsSubmitting(false);
    }
  };

  const openEditDialog = (ev: EvidenceWithControl) => {
    setSelectedEvidence(ev);
    setFormData({
      controlId: ev.controlId,
      name: ev.name,
      description: ev.description,
    });
    setIsEditDialogOpen(true);
  };

  const closeUploadDialog = () => {
    setIsUploadDialogOpen(false);
    setFormData({ controlId: "", name: "", description: "" });
  };

  const closeEditDialog = () => {
    setIsEditDialogOpen(false);
    setSelectedEvidence(null);
    setFormData({ controlId: "", name: "", description: "" });
  };

  // Enrich evidence with control information
  const enrichedEvidence: EvidenceWithControl[] = evidence.map((ev) => {
    const control = controls.find((c) => c.id === ev.controlId);
    const framework = control ? frameworks.find((f) => f.id === control.frameworkId) : null;
    return {
      ...ev,
      controlName: control?.name || "Unknown Control",
      controlId: control?.controlId || "N/A",
      frameworkName: framework?.name || "Unknown Framework",
      frameworkId: framework?.id || "",
    };
  });

  // Calculate stats
  const stats = {
    total: evidence.length,
    pdf: evidence.filter((e) => e.fileType.includes("pdf")).length,
    excel: evidence.filter((e) => e.fileType.includes("excel") || e.fileType.includes("csv")).length,
    other: evidence.filter(
      (e) => !e.fileType.includes("pdf") && !e.fileType.includes("excel") && !e.fileType.includes("csv")
    ).length,
    recentUploads: evidence.filter((e) => {
      const uploadDate = new Date(e.uploadedAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return uploadDate >= weekAgo;
    }).length,
  };

  const filteredEvidence = enrichedEvidence.filter((ev) => {
    const matchesSearch =
      ev.name.toLowerCase().includes(search.toLowerCase()) ||
      ev.description.toLowerCase().includes(search.toLowerCase()) ||
      ev.controlName.toLowerCase().includes(search.toLowerCase());
    const matchesFramework = frameworkFilter === "all" || ev.frameworkId === frameworkFilter;
    const matchesFileType =
      fileTypeFilter === "all" ||
      (fileTypeFilter === "pdf" && ev.fileType.includes("pdf")) ||
      (fileTypeFilter === "excel" && (ev.fileType.includes("excel") || ev.fileType.includes("csv"))) ||
      (fileTypeFilter === "other" &&
        !ev.fileType.includes("pdf") &&
        !ev.fileType.includes("excel") &&
        !ev.fileType.includes("csv"));
    return matchesSearch && matchesFramework && matchesFileType;
  });

  return (
    <div>
      <PageHeader
        title="Evidence Library"
        description="Manage and track compliance evidence across all frameworks"
      >
        <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Upload className="mr-2 h-4 w-4" />
              Upload Evidence
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Upload New Evidence</DialogTitle>
              <DialogDescription>
                Upload evidence files and link them to a control.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="control">Link to Control</Label>
                <Select
                  value={formData.controlId}
                  onValueChange={(value) => setFormData({ ...formData, controlId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select a control" />
                  </SelectTrigger>
                  <SelectContent>
                    {controls.map((control) => (
                      <SelectItem key={control.id} value={control.id}>
                        {control.controlId} - {control.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="name">Evidence Name</Label>
                <Input
                  id="name"
                  placeholder="Enter evidence name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Describe this evidence..."
                  rows={2}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>File</Label>
                <div className="border border-dashed rounded-lg p-8 text-center hover:bg-muted/50 transition-colors cursor-pointer">
                  <Upload className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
                  <p className="text-sm font-medium">Click to upload or drag and drop</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PDF, DOCX, XLSX, PNG, JPG up to 10MB
                  </p>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={closeUploadDialog} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button onClick={handleUploadEvidence} disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Upload Evidence
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Evidence</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">
              Across all controls
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">PDF Documents</CardTitle>
            <FileText className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pdf}</div>
            <p className="text-xs text-muted-foreground">
              Policy & procedure docs
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Spreadsheets</CardTitle>
            <FileSpreadsheet className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.excel}</div>
            <p className="text-xs text-muted-foreground">
              Reports & data exports
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Uploads</CardTitle>
            <Calendar className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.recentUploads}</div>
            <p className="text-xs text-muted-foreground">
              Last 7 days
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4 mb-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search evidence..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-8"
          />
        </div>
        <Select value={frameworkFilter} onValueChange={setFrameworkFilter}>
          <SelectTrigger className="w-[180px]">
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
        <Select value={fileTypeFilter} onValueChange={setFileTypeFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="File Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="pdf">PDF</SelectItem>
            <SelectItem value="excel">Excel/CSV</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Evidence Table */}
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Evidence</TableHead>
              <TableHead>Control</TableHead>
              <TableHead>Framework</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Uploaded By</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="w-[70px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEvidence.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="h-24 text-center">
                  No evidence found.
                </TableCell>
              </TableRow>
            ) : (
              filteredEvidence.map((ev) => (
                <TableRow key={ev.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-muted rounded">
                        {getFileIcon(ev.fileType)}
                      </div>
                      <div>
                        <p className="font-medium">{ev.name}</p>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {ev.description}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="font-mono text-sm">{ev.controlId}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {ev.controlName}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{ev.frameworkName}</Badge>
                  </TableCell>
                  <TableCell>{getFileTypeBadge(ev.fileType)}</TableCell>
                  <TableCell className="text-sm">{ev.uploadedBy}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {ev.uploadedAt}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedEvidence(ev)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openEditDialog(ev)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => setEvidenceToDelete(ev)}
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
          Showing {filteredEvidence.length} of {evidence.length} evidence files
        </p>
      </div>

      {/* Evidence Detail Dialog */}
      <Dialog open={!!selectedEvidence && !isEditDialogOpen} onOpenChange={() => setSelectedEvidence(null)}>
        <DialogContent className="sm:max-w-[600px]">
          {selectedEvidence && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  {getFileTypeBadge(selectedEvidence.fileType)}
                </div>
                <DialogTitle>{selectedEvidence.name}</DialogTitle>
                <DialogDescription>{selectedEvidence.description}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Control</Label>
                    <p className="font-medium">
                      {selectedEvidence.controlId} - {selectedEvidence.controlName}
                    </p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Framework</Label>
                    <p className="font-medium">{selectedEvidence.frameworkName}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Uploaded By</Label>
                    <p className="font-medium">{selectedEvidence.uploadedBy}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Upload Date</Label>
                    <p className="font-medium">{selectedEvidence.uploadedAt}</p>
                  </div>
                </div>
                <div className="border rounded-lg p-6 text-center bg-muted/30">
                  <div className="p-4 bg-background rounded-lg inline-block mb-3">
                    {getFileIcon(selectedEvidence.fileType)}
                    <span className="ml-2 text-sm font-medium">
                      {selectedEvidence.name}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Click below to download or preview the file
                  </p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedEvidence(null)}>
                  Close
                </Button>
                <Button>
                  <Download className="mr-2 h-4 w-4" />
                  Download
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Evidence Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={closeEditDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Evidence</DialogTitle>
            <DialogDescription>
              Update evidence details and control association.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-control">Link to Control</Label>
              <Select
                value={formData.controlId}
                onValueChange={(value) => setFormData({ ...formData, controlId: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a control" />
                </SelectTrigger>
                <SelectContent>
                  {controls.map((control) => (
                    <SelectItem key={control.id} value={control.id}>
                      {control.controlId} - {control.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Evidence Name</Label>
              <Input
                id="edit-name"
                placeholder="Enter evidence name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description</Label>
              <Textarea
                id="edit-description"
                placeholder="Describe this evidence..."
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={closeEditDialog} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleEditEvidence} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Evidence AlertDialog */}
      <AlertDialog open={!!evidenceToDelete} onOpenChange={() => setEvidenceToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the evidence "{evidenceToDelete?.name}".
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteEvidence}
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

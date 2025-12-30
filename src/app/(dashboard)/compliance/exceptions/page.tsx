"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  FileText,
  Calendar,
  Shield,
  AlertCircle,
  MessageSquare,
  History,
  Paperclip,
  ChevronRight,
  Send,
  RefreshCw,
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

import {
  exceptions as initialExceptions,
  exceptionTypes,
  exceptionStatuses,
  policies,
  controls,
  frameworks,
  type Exception,
  type ExceptionType,
  type ExceptionStatus,
} from "@/lib/dummy-data";

function ExceptionStatusBadge({ status }: { status: ExceptionStatus }) {
  const config: Record<ExceptionStatus, { className: string; icon: typeof CheckCircle2 }> = {
    Approved: {
      className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      icon: CheckCircle2,
    },
    "Pending Approval": {
      className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      icon: Clock,
    },
    Draft: {
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      icon: FileText,
    },
    Rejected: {
      className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      icon: XCircle,
    },
    Expired: {
      className: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
      icon: Clock,
    },
    Revoked: {
      className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
      icon: XCircle,
    },
    "Under Review": {
      className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      icon: RefreshCw,
    },
  };

  const { className, icon: Icon } = config[status];

  return (
    <Badge variant="outline" className={`border-0 ${className}`}>
      <Icon className="mr-1 h-3 w-3" />
      {status}
    </Badge>
  );
}

function RiskLevelBadge({ level }: { level: Exception["riskLevel"] }) {
  const styles = {
    Low: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
    Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
    High: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
    Critical: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  };

  return (
    <Badge variant="outline" className={`border-0 ${styles[level]}`}>
      {level}
    </Badge>
  );
}

function ExceptionTypeBadge({ type }: { type: ExceptionType }) {
  const styles = {
    Policy: "bg-blue-100 text-blue-700",
    Control: "bg-purple-100 text-purple-700",
    Compliance: "bg-green-100 text-green-700",
    Technical: "bg-orange-100 text-orange-700",
    Regulatory: "bg-red-100 text-red-700",
  };

  return (
    <Badge variant="outline" className={`border-0 ${styles[type]}`}>
      {type}
    </Badge>
  );
}

export default function ExceptionsPage() {
  // State management
  const [exceptions, setExceptions] = useState<Exception[]>(initialExceptions);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [riskFilter, setRiskFilter] = useState<string>("all");
  const [selectedException, setSelectedException] = useState<Exception | null>(null);
  const [isRequestDialogOpen, setIsRequestDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [exceptionToDelete, setExceptionToDelete] = useState<Exception | null>(null);
  const [activeTab, setActiveTab] = useState("details");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state for create/edit
  const [formData, setFormData] = useState({
    type: "" as ExceptionType | "",
    riskLevel: "" as Exception["riskLevel"] | "",
    title: "",
    description: "",
    policyId: "",
    frameworkId: "",
    justification: "",
    startDate: "",
    endDate: "",
    compensatingControls: "",
  });

  const getExceptionStats = () => {
    const total = exceptions.length;
    const approved = exceptions.filter((e) => e.status === "Approved").length;
    const pending = exceptions.filter((e) => e.status === "Pending Approval").length;
    const underReview = exceptions.filter((e) => e.status === "Under Review").length;
    const expiringsSoon = exceptions.filter((e) => {
      if (e.status === "Approved" && e.endDate) {
        const today = new Date();
        const endDate = new Date(e.endDate);
        const daysUntilExpiry = Math.floor((endDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return daysUntilExpiry <= 30 && daysUntilExpiry > 0;
      }
      return false;
    }).length;
    const highRisk = exceptions.filter(
      (e) => e.status === "Approved" && (e.riskLevel === "High" || e.riskLevel === "Critical")
    ).length;

    return { total, approved, pending, underReview, expiringsSoon, highRisk };
  };

  const stats = getExceptionStats();

  // Reset form
  const resetForm = () => {
    setFormData({
      type: "",
      riskLevel: "",
      title: "",
      description: "",
      policyId: "",
      frameworkId: "",
      justification: "",
      startDate: "",
      endDate: "",
      compensatingControls: "",
    });
  };

  // Create Exception
  const handleCreateException = async (isDraft = false) => {
    if (!formData.type || !formData.riskLevel || !formData.title || !formData.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const selectedPolicy = policies.find(p => p.id === formData.policyId);
      const selectedFramework = frameworks.find(f => f.id === formData.frameworkId);

      const newException: Exception = {
        id: `exc-${Date.now()}`,
        exceptionId: `EXC-${new Date().getFullYear()}-${String(exceptions.length + 1).padStart(3, '0')}`,
        title: formData.title,
        description: formData.description,
        type: formData.type as ExceptionType,
        status: isDraft ? "Draft" : "Pending Approval",
        riskLevel: formData.riskLevel as Exception["riskLevel"],
        controlId: null,
        controlName: null,
        policyId: formData.policyId || null,
        policyName: selectedPolicy?.name || null,
        frameworkId: formData.frameworkId || null,
        frameworkName: selectedFramework?.name || null,
        requestedBy: "Current User - Admin",
        requestedDate: new Date().toISOString().split('T')[0],
        approver: "CISO - John Smith",
        approvalDate: null,
        startDate: formData.startDate,
        endDate: formData.endDate,
        justification: formData.justification,
        compensatingControls: formData.compensatingControls
          ? formData.compensatingControls.split('\n').filter(c => c.trim())
          : [],
        conditions: [],
        reviewFrequency: "Quarterly",
        lastReviewDate: null,
        nextReviewDate: null,
        attachments: 0,
        comments: [],
        history: [
          {
            id: `h-${Date.now()}`,
            action: isDraft ? "Exception created as draft" : "Exception submitted for approval",
            performedBy: "Current User - Admin",
            date: new Date().toISOString().split('T')[0],
            details: `Exception ${isDraft ? 'saved as draft' : 'submitted for review'}`,
          },
        ],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setExceptions([newException, ...exceptions]);
      setIsRequestDialogOpen(false);
      resetForm();

      toast.success(
        isDraft
          ? "Exception saved as draft successfully"
          : "Exception submitted for approval successfully"
      );
    } catch (error) {
      toast.error("Failed to create exception");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Edit Exception
  const handleEditException = async () => {
    if (!selectedException) return;

    if (!formData.type || !formData.riskLevel || !formData.title || !formData.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const selectedPolicy = policies.find(p => p.id === formData.policyId);
      const selectedFramework = frameworks.find(f => f.id === formData.frameworkId);

      const updatedException: Exception = {
        ...selectedException,
        title: formData.title,
        description: formData.description,
        type: formData.type as ExceptionType,
        riskLevel: formData.riskLevel as Exception["riskLevel"],
        policyId: formData.policyId || null,
        policyName: selectedPolicy?.name || null,
        frameworkId: formData.frameworkId || null,
        frameworkName: selectedFramework?.name || null,
        startDate: formData.startDate,
        endDate: formData.endDate,
        justification: formData.justification,
        compensatingControls: formData.compensatingControls
          ? formData.compensatingControls.split('\n').filter(c => c.trim())
          : [],
        history: [
          {
            id: `h-${Date.now()}`,
            action: "Exception updated",
            performedBy: "Current User - Admin",
            date: new Date().toISOString().split('T')[0],
            details: "Exception details were modified",
          },
          ...selectedException.history,
        ],
        updatedAt: new Date().toISOString(),
      };

      setExceptions(exceptions.map(exc =>
        exc.id === selectedException.id ? updatedException : exc
      ));
      setIsEditDialogOpen(false);
      setSelectedException(null);
      resetForm();

      toast.success("Exception updated successfully");
    } catch (error) {
      toast.error("Failed to update exception");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Exception
  const handleDeleteException = async () => {
    if (!exceptionToDelete) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setExceptions(exceptions.filter(exc => exc.id !== exceptionToDelete.id));
      setDeleteDialogOpen(false);
      setExceptionToDelete(null);

      toast.success("Exception deleted successfully");
    } catch (error) {
      toast.error("Failed to delete exception");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Approve Exception
  const handleApproveException = async (exception: Exception) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedException: Exception = {
        ...exception,
        status: "Approved",
        approvalDate: new Date().toISOString().split('T')[0],
        history: [
          {
            id: `h-${Date.now()}`,
            action: "Exception approved",
            performedBy: "CISO - John Smith",
            date: new Date().toISOString().split('T')[0],
            details: "Exception has been reviewed and approved",
          },
          ...exception.history,
        ],
        updatedAt: new Date().toISOString(),
      };

      setExceptions(exceptions.map(exc =>
        exc.id === exception.id ? updatedException : exc
      ));

      toast.success("Exception approved successfully");
    } catch (error) {
      toast.error("Failed to approve exception");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reject Exception
  const handleRejectException = async (exception: Exception) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedException: Exception = {
        ...exception,
        status: "Rejected",
        history: [
          {
            id: `h-${Date.now()}`,
            action: "Exception rejected",
            performedBy: "CISO - John Smith",
            date: new Date().toISOString().split('T')[0],
            details: "Exception has been reviewed and rejected",
          },
          ...exception.history,
        ],
        updatedAt: new Date().toISOString(),
      };

      setExceptions(exceptions.map(exc =>
        exc.id === exception.id ? updatedException : exc
      ));

      toast.success("Exception rejected");
    } catch (error) {
      toast.error("Failed to reject exception");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open Edit Dialog
  const openEditDialog = (exception: Exception) => {
    setSelectedException(exception);
    setFormData({
      type: exception.type,
      riskLevel: exception.riskLevel,
      title: exception.title,
      description: exception.description,
      policyId: exception.policyId || "",
      frameworkId: exception.frameworkId || "",
      justification: exception.justification,
      startDate: exception.startDate,
      endDate: exception.endDate,
      compensatingControls: exception.compensatingControls.join('\n'),
    });
    setIsEditDialogOpen(true);
  };

  const filteredExceptions = exceptions.filter((exc) => {
    const matchesSearch =
      exc.title.toLowerCase().includes(search.toLowerCase()) ||
      exc.exceptionId.toLowerCase().includes(search.toLowerCase()) ||
      exc.description.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === "all" || exc.type === typeFilter;
    const matchesStatus = statusFilter === "all" || exc.status === statusFilter;
    const matchesRisk = riskFilter === "all" || exc.riskLevel === riskFilter;
    return matchesSearch && matchesType && matchesStatus && matchesRisk;
  });

  // Get active (approved and not expired) exceptions
  const activeExceptions = exceptions.filter((e) => e.status === "Approved");
  const pendingExceptions = exceptions.filter(
    (e) => e.status === "Pending Approval" || e.status === "Under Review"
  );

  return (
    <div>
      <PageHeader
        title="Exception Management"
        description="Manage compliance exceptions, waivers, and deviations"
      >
        <Dialog open={isRequestDialogOpen} onOpenChange={setIsRequestDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Request Exception
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Request New Exception</DialogTitle>
              <DialogDescription>
                Submit a request for a policy, control, or compliance exception.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Exception Type *</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value) =>
                      setFormData({ ...formData, type: value as ExceptionType })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {exceptionTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Risk Level *</Label>
                  <Select
                    value={formData.riskLevel}
                    onValueChange={(value) =>
                      setFormData({ ...formData, riskLevel: value as Exception["riskLevel"] })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select risk level" />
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
                <Label>Exception Title *</Label>
                <Input
                  placeholder="Brief title describing the exception"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>Description *</Label>
                <Textarea
                  placeholder="Describe the exception request in detail..."
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Related Policy (Optional)</Label>
                  <Select
                    value={formData.policyId}
                    onValueChange={(value) => setFormData({ ...formData, policyId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select policy" />
                    </SelectTrigger>
                    <SelectContent>
                      {policies.map((policy) => (
                        <SelectItem key={policy.id} value={policy.id}>
                          {policy.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Related Framework (Optional)</Label>
                  <Select
                    value={formData.frameworkId}
                    onValueChange={(value) => setFormData({ ...formData, frameworkId: value })}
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
              </div>
              <div className="grid gap-2">
                <Label>Business Justification</Label>
                <Textarea
                  placeholder="Explain why this exception is necessary..."
                  rows={3}
                  value={formData.justification}
                  onChange={(e) => setFormData({ ...formData, justification: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Requested Start Date</Label>
                  <Input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Requested End Date</Label>
                  <Input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Compensating Controls</Label>
                <Textarea
                  placeholder="List compensating controls that will mitigate the risk (one per line)..."
                  rows={3}
                  value={formData.compensatingControls}
                  onChange={(e) => setFormData({ ...formData, compensatingControls: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsRequestDialogOpen(false);
                  resetForm();
                }}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                variant="outline"
                onClick={() => handleCreateException(true)}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save as Draft"
                )}
              </Button>
              <Button onClick={() => handleCreateException(false)} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-4 w-4" />
                    Submit Request
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-5 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Exceptions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Active</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{stats.approved}</div>
            <p className="text-xs text-muted-foreground">Currently approved</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-yellow-600">Pending</CardTitle>
            <Clock className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {stats.pending + stats.underReview}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting decision</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-orange-600">Expiring Soon</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{stats.expiringsSoon}</div>
            <p className="text-xs text-muted-foreground">Within 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-600">High Risk</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.highRisk}</div>
            <p className="text-xs text-muted-foreground">Active high/critical</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Exceptions ({exceptions.length})</TabsTrigger>
          <TabsTrigger value="active">Active ({activeExceptions.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending Review ({pendingExceptions.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search exceptions..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {exceptionTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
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
                {exceptionStatuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-[130px]">
                <SelectValue placeholder="Risk" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk</SelectItem>
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Exceptions Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[130px]">ID</TableHead>
                  <TableHead>Exception</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Risk</TableHead>
                  <TableHead>Requested By</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredExceptions.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="h-24 text-center">
                      No exceptions found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredExceptions.map((exception) => (
                    <TableRow key={exception.id}>
                      <TableCell className="font-mono text-sm">
                        {exception.exceptionId}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{exception.title}</p>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {exception.description}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <ExceptionTypeBadge type={exception.type} />
                      </TableCell>
                      <TableCell>
                        <ExceptionStatusBadge status={exception.status} />
                      </TableCell>
                      <TableCell>
                        <RiskLevelBadge level={exception.riskLevel} />
                      </TableCell>
                      <TableCell className="text-sm">
                        {exception.requestedBy.split(" - ")[0]}
                      </TableCell>
                      <TableCell className="text-sm">
                        {exception.endDate || "-"}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem
                              onClick={() => {
                                setSelectedException(exception);
                                setActiveTab("details");
                              }}
                            >
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            {exception.status === "Draft" && (
                              <DropdownMenuItem onClick={() => handleApproveException(exception)}>
                                <Send className="mr-2 h-4 w-4" />
                                Submit for Approval
                              </DropdownMenuItem>
                            )}
                            {exception.status === "Pending Approval" && (
                              <>
                                <DropdownMenuItem
                                  className="text-green-600"
                                  onClick={() => handleApproveException(exception)}
                                  disabled={isSubmitting}
                                >
                                  <CheckCircle2 className="mr-2 h-4 w-4" />
                                  Approve
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-red-600"
                                  onClick={() => handleRejectException(exception)}
                                  disabled={isSubmitting}
                                >
                                  <XCircle className="mr-2 h-4 w-4" />
                                  Reject
                                </DropdownMenuItem>
                              </>
                            )}
                            {exception.status === "Approved" && (
                              <DropdownMenuItem>
                                <RefreshCw className="mr-2 h-4 w-4" />
                                Request Renewal
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => openEditDialog(exception)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => {
                                setExceptionToDelete(exception);
                                setDeleteDialogOpen(true);
                              }}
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
              Showing {filteredExceptions.length} of {exceptions.length} exceptions
            </p>
          </div>
        </TabsContent>

        <TabsContent value="active" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeExceptions.map((exception) => (
              <Card
                key={exception.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => {
                  setSelectedException(exception);
                  setActiveTab("details");
                }}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-mono text-muted-foreground">
                        {exception.exceptionId}
                      </p>
                      <CardTitle className="text-base mt-1">{exception.title}</CardTitle>
                    </div>
                    <RiskLevelBadge level={exception.riskLevel} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {exception.description}
                    </p>
                    <Separator />
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Expires: {exception.endDate}</span>
                      </div>
                      <ExceptionTypeBadge type={exception.type} />
                    </div>
                    {exception.nextReviewDate && (
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <RefreshCw className="h-4 w-4" />
                        <span>Next review: {exception.nextReviewDate}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          {pendingExceptions.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <CheckCircle2 className="h-12 w-12 mx-auto text-green-500 mb-4" />
                <p className="text-lg font-medium">No pending exceptions</p>
                <p className="text-sm text-muted-foreground">
                  All exception requests have been processed
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingExceptions.map((exception) => (
                <Card key={exception.id}>
                  <CardContent className="py-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <p className="text-sm font-mono text-muted-foreground">
                            {exception.exceptionId}
                          </p>
                          <ExceptionStatusBadge status={exception.status} />
                          <ExceptionTypeBadge type={exception.type} />
                          <RiskLevelBadge level={exception.riskLevel} />
                        </div>
                        <h3 className="font-medium">{exception.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {exception.description}
                        </p>
                        <div className="flex items-center gap-4 mt-3 text-sm text-muted-foreground">
                          <span>Requested by: {exception.requestedBy}</span>
                          <span>Date: {exception.requestedDate}</span>
                          <span>Approver: {exception.approver}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedException(exception);
                            setActiveTab("details");
                          }}
                        >
                          Review
                        </Button>
                        <Button
                          size="sm"
                          variant="default"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => handleApproveException(exception)}
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            "Approve"
                          )}
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleRejectException(exception)}
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            "Reject"
                          )}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Exception Detail Dialog */}
      <Dialog open={!!selectedException} onOpenChange={() => setSelectedException(null)}>
        <DialogContent className="sm:max-w-[900px] max-h-[90vh] overflow-hidden flex flex-col">
          {selectedException && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <Badge variant="outline" className="font-mono">
                    {selectedException.exceptionId}
                  </Badge>
                  <ExceptionStatusBadge status={selectedException.status} />
                  <ExceptionTypeBadge type={selectedException.type} />
                  <RiskLevelBadge level={selectedException.riskLevel} />
                </div>
                <DialogTitle>{selectedException.title}</DialogTitle>
                <DialogDescription>{selectedException.description}</DialogDescription>
              </DialogHeader>

              <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="details">Details</TabsTrigger>
                  <TabsTrigger value="controls">
                    Controls ({selectedException.compensatingControls.length})
                  </TabsTrigger>
                  <TabsTrigger value="comments">
                    Comments ({selectedException.comments.length})
                  </TabsTrigger>
                  <TabsTrigger value="history">
                    History ({selectedException.history.length})
                  </TabsTrigger>
                </TabsList>

                <ScrollArea className="flex-1 mt-4">
                  <TabsContent value="details" className="mt-0 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-muted-foreground">Requested By</Label>
                        <p className="font-medium">{selectedException.requestedBy}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Approver</Label>
                        <p className="font-medium">{selectedException.approver}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Request Date</Label>
                        <p className="font-medium">{selectedException.requestedDate}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Approval Date</Label>
                        <p className="font-medium">{selectedException.approvalDate || "Pending"}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Start Date</Label>
                        <p className="font-medium">{selectedException.startDate || "TBD"}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">End Date</Label>
                        <p className="font-medium">{selectedException.endDate || "TBD"}</p>
                      </div>
                    </div>
                    <Separator />
                    <div className="grid grid-cols-2 gap-4">
                      {selectedException.policyName && (
                        <div>
                          <Label className="text-muted-foreground">Related Policy</Label>
                          <p className="font-medium">{selectedException.policyName}</p>
                        </div>
                      )}
                      {selectedException.controlName && (
                        <div>
                          <Label className="text-muted-foreground">Related Control</Label>
                          <p className="font-medium">{selectedException.controlName}</p>
                        </div>
                      )}
                      {selectedException.frameworkName && (
                        <div>
                          <Label className="text-muted-foreground">Framework</Label>
                          <p className="font-medium">{selectedException.frameworkName}</p>
                        </div>
                      )}
                      <div>
                        <Label className="text-muted-foreground">Review Frequency</Label>
                        <p className="font-medium">{selectedException.reviewFrequency}</p>
                      </div>
                    </div>
                    <Separator />
                    <div>
                      <Label className="text-muted-foreground">Business Justification</Label>
                      <p className="mt-1 text-sm">{selectedException.justification}</p>
                    </div>
                    {selectedException.conditions.length > 0 && (
                      <>
                        <Separator />
                        <div>
                          <Label className="text-muted-foreground">Conditions</Label>
                          <ul className="mt-2 space-y-2">
                            {selectedException.conditions.map((condition, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-sm">
                                <ChevronRight className="h-4 w-4 mt-0.5 text-muted-foreground" />
                                {condition}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground pt-4">
                      <Paperclip className="h-4 w-4" />
                      <span>{selectedException.attachments} attachment(s)</span>
                    </div>
                  </TabsContent>

                  <TabsContent value="controls" className="mt-0 space-y-4">
                    <div>
                      <Label className="text-muted-foreground">Compensating Controls</Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        The following controls are in place to mitigate the risk of this exception.
                      </p>
                    </div>
                    <div className="space-y-3">
                      {selectedException.compensatingControls.map((control, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 border rounded-lg"
                        >
                          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded">
                            <Shield className="h-4 w-4 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium text-sm">Control {idx + 1}</p>
                            <p className="text-sm text-muted-foreground">{control}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="comments" className="mt-0 space-y-4">
                    {selectedException.comments.length === 0 ? (
                      <div className="text-center py-8">
                        <MessageSquare className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">No comments yet</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {selectedException.comments.map((comment) => (
                          <div key={comment.id} className="p-4 border rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <p className="font-medium text-sm">{comment.author}</p>
                              <p className="text-xs text-muted-foreground">{comment.createdAt}</p>
                            </div>
                            <p className="text-sm">{comment.content}</p>
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="pt-4 border-t">
                      <Textarea placeholder="Add a comment..." rows={2} />
                      <div className="flex justify-end mt-2">
                        <Button size="sm">Add Comment</Button>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="history" className="mt-0 space-y-4">
                    <div className="relative">
                      {selectedException.history.map((item, idx) => (
                        <div key={item.id} className="flex gap-4 pb-4">
                          <div className="relative flex flex-col items-center">
                            <div className="p-2 bg-muted rounded-full">
                              <History className="h-4 w-4" />
                            </div>
                            {idx < selectedException.history.length - 1 && (
                              <div className="w-px h-full bg-border absolute top-10" />
                            )}
                          </div>
                          <div className="flex-1 pb-4">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-sm">{item.action}</p>
                              <p className="text-xs text-muted-foreground">{item.date}</p>
                            </div>
                            <p className="text-sm text-muted-foreground">by {item.performedBy}</p>
                            <p className="text-sm mt-1">{item.details}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </ScrollArea>
              </Tabs>

              <DialogFooter className="mt-4 pt-4 border-t">
                <Button variant="outline" onClick={() => setSelectedException(null)}>
                  Close
                </Button>
                {selectedException.status === "Pending Approval" && (
                  <>
                    <Button
                      variant="destructive"
                      onClick={() => handleRejectException(selectedException)}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Rejecting...
                        </>
                      ) : (
                        "Reject"
                      )}
                    </Button>
                    <Button
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleApproveException(selectedException)}
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Approving...
                        </>
                      ) : (
                        "Approve"
                      )}
                    </Button>
                  </>
                )}
                {selectedException.status === "Draft" && (
                  <Button
                    onClick={() => handleApproveException(selectedException)}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Submit for Approval
                      </>
                    )}
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Exception Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Exception</DialogTitle>
            <DialogDescription>
              Update the exception details below.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Exception Type *</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) =>
                    setFormData({ ...formData, type: value as ExceptionType })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {exceptionTypes.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Risk Level *</Label>
                <Select
                  value={formData.riskLevel}
                  onValueChange={(value) =>
                    setFormData({ ...formData, riskLevel: value as Exception["riskLevel"] })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select risk level" />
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
              <Label>Exception Title *</Label>
              <Input
                placeholder="Brief title describing the exception"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Description *</Label>
              <Textarea
                placeholder="Describe the exception request in detail..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Related Policy (Optional)</Label>
                <Select
                  value={formData.policyId}
                  onValueChange={(value) => setFormData({ ...formData, policyId: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select policy" />
                  </SelectTrigger>
                  <SelectContent>
                    {policies.map((policy) => (
                      <SelectItem key={policy.id} value={policy.id}>
                        {policy.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Related Framework (Optional)</Label>
                <Select
                  value={formData.frameworkId}
                  onValueChange={(value) => setFormData({ ...formData, frameworkId: value })}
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
            </div>
            <div className="grid gap-2">
              <Label>Business Justification</Label>
              <Textarea
                placeholder="Explain why this exception is necessary..."
                rows={3}
                value={formData.justification}
                onChange={(e) => setFormData({ ...formData, justification: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Requested Start Date</Label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>Requested End Date</Label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Compensating Controls</Label>
              <Textarea
                placeholder="List compensating controls that will mitigate the risk (one per line)..."
                rows={3}
                value={formData.compensatingControls}
                onChange={(e) => setFormData({ ...formData, compensatingControls: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsEditDialogOpen(false);
                setSelectedException(null);
                resetForm();
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button onClick={handleEditException} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Exception"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation AlertDialog */}
      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the exception &quot;{exceptionToDelete?.title}&quot;.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel
              onClick={() => {
                setDeleteDialogOpen(false);
                setExceptionToDelete(null);
              }}
              disabled={isSubmitting}
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteException}
              disabled={isSubmitting}
              className="bg-destructive hover:bg-destructive/90"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

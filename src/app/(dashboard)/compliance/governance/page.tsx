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
  Download,
  FileText,
  Users,
  Calendar,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  AlertTriangle,
  BookOpen,
  UserCheck,
  CalendarDays,
  Building,
  ChevronRight,
  ExternalLink,
  Send,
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
import { Progress } from "@/components/ui/progress";

import {
  policies as initialPolicies,
  committees as initialCommittees,
  meetings as initialMeetings,
  governanceRoles as initialGovernanceRoles,
  policyCategories,
  getPolicyStats,
  getCommitteeStats,
  getGovernanceRoleStats,
  getMeetingsByCommitteeId,
  type Policy,
  type Committee,
  type Meeting,
  type GovernanceRole,
  type PolicyCategory,
} from "@/lib/dummy-data";

function PolicyStatusBadge({ status }: { status: Policy["status"] }) {
  const config = {
    Published: {
      className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
      icon: CheckCircle2,
    },
    "Under Review": {
      className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
      icon: Clock,
    },
    Draft: {
      className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
      icon: FileText,
    },
    Approved: {
      className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
      icon: CheckCircle2,
    },
    Retired: {
      className: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
      icon: XCircle,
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

function MeetingStatusBadge({ status }: { status: Meeting["status"] }) {
  const config = {
    Scheduled: "bg-blue-100 text-blue-700",
    "In Progress": "bg-yellow-100 text-yellow-700",
    Completed: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  return (
    <Badge variant="outline" className={`border-0 ${config[status]}`}>
      {status}
    </Badge>
  );
}

function RoleStatusBadge({ status }: { status: GovernanceRole["status"] }) {
  return (
    <Badge
      variant="outline"
      className={`border-0 ${
        status === "Active"
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
      }`}
    >
      {status}
    </Badge>
  );
}

export default function GovernancePage() {
  // State management for data
  const [policies, setPolicies] = useState<Policy[]>(initialPolicies);
  const [committees, setCommittees] = useState<Committee[]>(initialCommittees);
  const [meetings, setMeetings] = useState<Meeting[]>(initialMeetings);
  const [governanceRoles, setGovernanceRoles] = useState<GovernanceRole[]>(initialGovernanceRoles);

  // UI state
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
  const [selectedCommittee, setSelectedCommittee] = useState<Committee | null>(null);
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);

  // Dialog states
  const [isAddPolicyOpen, setIsAddPolicyOpen] = useState(false);
  const [isEditPolicyOpen, setIsEditPolicyOpen] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState<Policy | null>(null);
  const [isDeletePolicyOpen, setIsDeletePolicyOpen] = useState(false);
  const [deletingPolicy, setDeletingPolicy] = useState<Policy | null>(null);

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state for policy
  const [policyForm, setPolicyForm] = useState({
    policyId: "",
    name: "",
    description: "",
    category: "" as PolicyCategory | "",
    owner: "",
    approver: "",
    effectiveDate: "",
    reviewDate: "",
  });

  // CRUD Handlers
  const handleCreatePolicy = async () => {
    if (!policyForm.policyId || !policyForm.name || !policyForm.category) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const newPolicy: Policy = {
        id: `pol-${policies.length + 1}`,
        policyId: policyForm.policyId,
        name: policyForm.name,
        description: policyForm.description,
        category: policyForm.category as PolicyCategory,
        status: "Draft",
        version: "1.0",
        owner: policyForm.owner,
        approver: policyForm.approver,
        effectiveDate: policyForm.effectiveDate,
        reviewDate: policyForm.reviewDate,
        lastReviewedDate: null,
        documentUrl: `/policies/${policyForm.policyId.toLowerCase()}.pdf`,
        relatedFrameworks: [],
        acknowledgmentRequired: false,
        acknowledgmentRate: 0,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };

      setPolicies([...policies, newPolicy]);
      setIsAddPolicyOpen(false);
      setPolicyForm({
        policyId: "",
        name: "",
        description: "",
        category: "",
        owner: "",
        approver: "",
        effectiveDate: "",
        reviewDate: "",
      });
      toast.success("Policy created successfully");
    } catch (error) {
      toast.error("Failed to create policy");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditPolicy = (policy: Policy) => {
    setEditingPolicy(policy);
    setPolicyForm({
      policyId: policy.policyId,
      name: policy.name,
      description: policy.description,
      category: policy.category,
      owner: policy.owner,
      approver: policy.approver,
      effectiveDate: policy.effectiveDate,
      reviewDate: policy.reviewDate,
    });
    setIsEditPolicyOpen(true);
  };

  const handleUpdatePolicy = async () => {
    if (!editingPolicy) return;

    if (!policyForm.policyId || !policyForm.name || !policyForm.category) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const updatedPolicy: Policy = {
        ...editingPolicy,
        policyId: policyForm.policyId,
        name: policyForm.name,
        description: policyForm.description,
        category: policyForm.category as PolicyCategory,
        owner: policyForm.owner,
        approver: policyForm.approver,
        effectiveDate: policyForm.effectiveDate,
        reviewDate: policyForm.reviewDate,
        updatedAt: new Date().toISOString().split('T')[0],
      };

      setPolicies(policies.map(p => p.id === editingPolicy.id ? updatedPolicy : p));
      setIsEditPolicyOpen(false);
      setEditingPolicy(null);
      setPolicyForm({
        policyId: "",
        name: "",
        description: "",
        category: "",
        owner: "",
        approver: "",
        effectiveDate: "",
        reviewDate: "",
      });
      toast.success("Policy updated successfully");
    } catch (error) {
      toast.error("Failed to update policy");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePolicy = async () => {
    if (!deletingPolicy) return;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setPolicies(policies.filter(p => p.id !== deletingPolicy.id));
      setIsDeletePolicyOpen(false);
      setDeletingPolicy(null);
      toast.success("Policy deleted successfully");
    } catch (error) {
      toast.error("Failed to delete policy");
    } finally {
      setIsSubmitting(false);
    }
  };

  const policyStats = getPolicyStats();
  const committeeStats = getCommitteeStats();
  const roleStats = getGovernanceRoleStats();

  const filteredPolicies = policies.filter((policy) => {
    const matchesSearch =
      policy.name.toLowerCase().includes(search.toLowerCase()) ||
      policy.policyId.toLowerCase().includes(search.toLowerCase()) ||
      policy.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "all" || policy.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || policy.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const upcomingMeetings = meetings
    .filter((m) => m.status === "Scheduled")
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div>
      <PageHeader
        title="Governance"
        description="Manage policies, committees, and governance roles"
      >
        <Dialog open={isAddPolicyOpen} onOpenChange={setIsAddPolicyOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Policy
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Policy</DialogTitle>
              <DialogDescription>
                Create a new governance policy document.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Policy ID <span className="text-red-500">*</span></Label>
                  <Input
                    placeholder="e.g., POL-SEC-001"
                    value={policyForm.policyId}
                    onChange={(e) => setPolicyForm({ ...policyForm, policyId: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Category <span className="text-red-500">*</span></Label>
                  <Select
                    value={policyForm.category}
                    onValueChange={(value) => setPolicyForm({ ...policyForm, category: value as PolicyCategory })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {policyCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label>Policy Name <span className="text-red-500">*</span></Label>
                <Input
                  placeholder="Enter policy name"
                  value={policyForm.name}
                  onChange={(e) => setPolicyForm({ ...policyForm, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Describe the policy purpose and scope..."
                  rows={3}
                  value={policyForm.description}
                  onChange={(e) => setPolicyForm({ ...policyForm, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Owner</Label>
                  <Input
                    placeholder="Policy owner"
                    value={policyForm.owner}
                    onChange={(e) => setPolicyForm({ ...policyForm, owner: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Approver</Label>
                  <Input
                    placeholder="Policy approver"
                    value={policyForm.approver}
                    onChange={(e) => setPolicyForm({ ...policyForm, approver: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label>Effective Date</Label>
                  <Input
                    type="date"
                    value={policyForm.effectiveDate}
                    onChange={(e) => setPolicyForm({ ...policyForm, effectiveDate: e.target.value })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Review Date</Label>
                  <Input
                    type="date"
                    value={policyForm.reviewDate}
                    onChange={(e) => setPolicyForm({ ...policyForm, reviewDate: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => {
                  setIsAddPolicyOpen(false);
                  setPolicyForm({
                    policyId: "",
                    name: "",
                    description: "",
                    category: "",
                    owner: "",
                    approver: "",
                    effectiveDate: "",
                    reviewDate: "",
                  });
                }}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button onClick={handleCreatePolicy} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  "Create Policy"
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PageHeader>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Policies</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{policyStats.total}</div>
            <p className="text-xs text-muted-foreground">
              {policyStats.published} published, {policyStats.draft} draft
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Committees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{committeeStats.active}</div>
            <p className="text-xs text-muted-foreground">
              {committeeStats.totalMembers} total members
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Meetings</CardTitle>
            <CalendarDays className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{committeeStats.upcomingMeetings}</div>
            <p className="text-xs text-muted-foreground">Scheduled</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Governance Roles</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{roleStats.active}</div>
            <p className="text-xs text-muted-foreground">
              {roleStats.vacant > 0 && (
                <span className="text-red-500">{roleStats.vacant} vacant</span>
              )}
              {roleStats.vacant === 0 && "All positions filled"}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="policies" className="space-y-4">
        <TabsList>
          <TabsTrigger value="policies">Policies ({policies.length})</TabsTrigger>
          <TabsTrigger value="committees">Committees ({committees.length})</TabsTrigger>
          <TabsTrigger value="meetings">Meetings ({meetings.length})</TabsTrigger>
          <TabsTrigger value="roles">Roles ({governanceRoles.length})</TabsTrigger>
        </TabsList>

        {/* Policies Tab */}
        <TabsContent value="policies" className="space-y-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search policies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {policyCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Published">Published</SelectItem>
                <SelectItem value="Under Review">Under Review</SelectItem>
                <SelectItem value="Draft">Draft</SelectItem>
                <SelectItem value="Retired">Retired</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Policies requiring review alert */}
          {policyStats.requiresReview > 0 && (
            <div className="flex items-center gap-3 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="font-medium text-yellow-800 dark:text-yellow-200">
                  {policyStats.requiresReview} policies require review
                </p>
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  These policies have review dates within the next 30 days
                </p>
              </div>
            </div>
          )}

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[120px]">ID</TableHead>
                  <TableHead>Policy</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Version</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Review Date</TableHead>
                  <TableHead>Acknowledgment</TableHead>
                  <TableHead className="w-[70px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPolicies.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} className="h-24 text-center">
                      No policies found.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredPolicies.map((policy) => (
                    <TableRow key={policy.id}>
                      <TableCell className="font-mono text-sm">
                        {policy.policyId}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{policy.name}</p>
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {policy.description}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{policy.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <PolicyStatusBadge status={policy.status} />
                      </TableCell>
                      <TableCell className="text-sm">v{policy.version}</TableCell>
                      <TableCell className="text-sm">{policy.owner}</TableCell>
                      <TableCell className="text-sm">
                        {policy.reviewDate || "-"}
                      </TableCell>
                      <TableCell>
                        {policy.acknowledgmentRequired ? (
                          <div className="flex items-center gap-2">
                            <Progress
                              value={policy.acknowledgmentRate}
                              className="w-16 h-2"
                            />
                            <span className="text-sm">{policy.acknowledgmentRate}%</span>
                          </div>
                        ) : (
                          <span className="text-sm text-muted-foreground">N/A</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setSelectedPolicy(policy)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Download className="mr-2 h-4 w-4" />
                              Download
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Send className="mr-2 h-4 w-4" />
                              Send for Acknowledgment
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleEditPolicy(policy)}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              className="text-destructive"
                              onClick={() => {
                                setDeletingPolicy(policy);
                                setIsDeletePolicyOpen(true);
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
              Showing {filteredPolicies.length} of {policies.length} policies
            </p>
          </div>
        </TabsContent>

        {/* Committees Tab */}
        <TabsContent value="committees" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {committees.map((committee) => (
              <Card
                key={committee.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedCommittee(committee)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{committee.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {committee.description}
                      </CardDescription>
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        committee.status === "Active"
                          ? "bg-green-100 text-green-700 border-0"
                          : "bg-gray-100 text-gray-700 border-0"
                      }
                    >
                      {committee.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{committee.members.length} members</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{committee.meetingFrequency} meetings</span>
                    </div>
                    {committee.nextMeeting && (
                      <div className="flex items-center gap-2 text-sm text-blue-600">
                        <Clock className="h-4 w-4" />
                        <span>Next: {committee.nextMeeting}</span>
                      </div>
                    )}
                    <Separator />
                    <div className="text-sm">
                      <p className="text-muted-foreground">Chairperson</p>
                      <p className="font-medium">{committee.chairperson}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Meetings Tab */}
        <TabsContent value="meetings" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Upcoming Meetings */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Meetings</CardTitle>
                <CardDescription>Next scheduled meetings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingMeetings.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No upcoming meetings
                    </p>
                  ) : (
                    upcomingMeetings.slice(0, 5).map((meeting) => (
                      <div
                        key={meeting.id}
                        className="flex items-start gap-3 p-3 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors"
                        onClick={() => setSelectedMeeting(meeting)}
                      >
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded">
                          <CalendarDays className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm truncate">{meeting.title}</p>
                          <p className="text-xs text-muted-foreground">
                            {meeting.committeeName}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {meeting.date} at {meeting.time}
                          </p>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* All Meetings Table */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">All Meetings</CardTitle>
                <CardDescription>Committee meeting history and schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Meeting</TableHead>
                        <TableHead>Committee</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[70px]"></TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {meetings.map((meeting) => (
                        <TableRow key={meeting.id}>
                          <TableCell>
                            <p className="font-medium">{meeting.title}</p>
                            <p className="text-sm text-muted-foreground">
                              {meeting.location}
                            </p>
                          </TableCell>
                          <TableCell className="text-sm">
                            {meeting.committeeName}
                          </TableCell>
                          <TableCell className="text-sm">
                            {meeting.date}
                            <br />
                            <span className="text-muted-foreground">
                              {meeting.time}
                            </span>
                          </TableCell>
                          <TableCell>
                            <MeetingStatusBadge status={meeting.status} />
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setSelectedMeeting(meeting)}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Roles Tab */}
        <TabsContent value="roles" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {governanceRoles.map((role) => (
              <Card key={role.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <CardTitle className="text-lg">{role.title}</CardTitle>
                    <RoleStatusBadge status={role.status} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <UserCheck className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {role.status === "Vacant" ? (
                          <span className="text-red-500">Position Vacant</span>
                        ) : (
                          role.holder
                        )}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building className="h-4 w-4" />
                      <span>{role.department}</span>
                    </div>
                    <Separator />
                    <div>
                      <p className="text-sm font-medium mb-2">Key Responsibilities:</p>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {role.responsibilities.slice(0, 3).map((resp, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <ChevronRight className="h-3 w-3 mt-1 flex-shrink-0" />
                            <span className="line-clamp-1">{resp}</span>
                          </li>
                        ))}
                        {role.responsibilities.length > 3 && (
                          <li className="text-xs text-primary">
                            +{role.responsibilities.length - 3} more
                          </li>
                        )}
                      </ul>
                    </div>
                    <Separator />
                    <div className="text-sm">
                      <span className="text-muted-foreground">Reports to: </span>
                      <span className="font-medium">{role.reportingTo}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Policy Detail Dialog */}
      <Dialog open={!!selectedPolicy} onOpenChange={() => setSelectedPolicy(null)}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          {selectedPolicy && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="outline" className="font-mono">
                    {selectedPolicy.policyId}
                  </Badge>
                  <PolicyStatusBadge status={selectedPolicy.status} />
                  <Badge variant="outline">v{selectedPolicy.version}</Badge>
                </div>
                <DialogTitle>{selectedPolicy.name}</DialogTitle>
                <DialogDescription>{selectedPolicy.description}</DialogDescription>
              </DialogHeader>
              <Separator />
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Category</Label>
                    <p className="font-medium">{selectedPolicy.category}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Owner</Label>
                    <p className="font-medium">{selectedPolicy.owner}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Approver</Label>
                    <p className="font-medium">{selectedPolicy.approver}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Effective Date</Label>
                    <p className="font-medium">{selectedPolicy.effectiveDate || "Not set"}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Review Date</Label>
                    <p className="font-medium">{selectedPolicy.reviewDate || "Not set"}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Last Reviewed</Label>
                    <p className="font-medium">{selectedPolicy.lastReviewedDate || "Never"}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <Label className="text-muted-foreground">Related Frameworks</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedPolicy.relatedFrameworks.map((fw) => (
                      <Badge key={fw} variant="outline">
                        {fw}
                      </Badge>
                    ))}
                  </div>
                </div>
                {selectedPolicy.acknowledgmentRequired && (
                  <>
                    <Separator />
                    <div>
                      <Label className="text-muted-foreground">Acknowledgment Status</Label>
                      <div className="mt-2 space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Employee Acknowledgment Rate</span>
                          <span className="font-medium">{selectedPolicy.acknowledgmentRate}%</span>
                        </div>
                        <Progress value={selectedPolicy.acknowledgmentRate} className="h-2" />
                      </div>
                    </div>
                  </>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedPolicy(null)}>
                  Close
                </Button>
                <Button>
                  <Download className="mr-2 h-4 w-4" />
                  Download Policy
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Committee Detail Dialog */}
      <Dialog open={!!selectedCommittee} onOpenChange={() => setSelectedCommittee(null)}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          {selectedCommittee && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant="outline"
                    className={
                      selectedCommittee.status === "Active"
                        ? "bg-green-100 text-green-700 border-0"
                        : "bg-gray-100 text-gray-700 border-0"
                    }
                  >
                    {selectedCommittee.status}
                  </Badge>
                  <Badge variant="outline">{selectedCommittee.meetingFrequency}</Badge>
                </div>
                <DialogTitle>{selectedCommittee.name}</DialogTitle>
                <DialogDescription>{selectedCommittee.description}</DialogDescription>
              </DialogHeader>
              <Separator />
              <div className="grid gap-4 py-4">
                <div>
                  <Label className="text-muted-foreground">Purpose</Label>
                  <p className="mt-1 text-sm">{selectedCommittee.purpose}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Chairperson</Label>
                    <p className="font-medium">{selectedCommittee.chairperson}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Secretary</Label>
                    <p className="font-medium">{selectedCommittee.secretary}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <Label className="text-muted-foreground">
                    Members ({selectedCommittee.members.length})
                  </Label>
                  <div className="mt-2 space-y-2">
                    {selectedCommittee.members.map((member, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2 border rounded"
                      >
                        <div>
                          <p className="font-medium text-sm">{member.name}</p>
                          <p className="text-xs text-muted-foreground">{member.department}</p>
                        </div>
                        <Badge variant="outline">{member.role}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
                {selectedCommittee.nextMeeting && (
                  <>
                    <Separator />
                    <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <CalendarDays className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-800 dark:text-blue-200">
                          Next Meeting
                        </p>
                        <p className="text-sm text-blue-700 dark:text-blue-300">
                          {selectedCommittee.nextMeeting}
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedCommittee(null)}>
                  Close
                </Button>
                <Button>
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Meeting
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Meeting Detail Dialog */}
      <Dialog open={!!selectedMeeting} onOpenChange={() => setSelectedMeeting(null)}>
        <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
          {selectedMeeting && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <MeetingStatusBadge status={selectedMeeting.status} />
                  <Badge variant="outline">{selectedMeeting.duration}</Badge>
                </div>
                <DialogTitle>{selectedMeeting.title}</DialogTitle>
                <DialogDescription>{selectedMeeting.committeeName}</DialogDescription>
              </DialogHeader>
              <Separator />
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-muted-foreground">Date & Time</Label>
                    <p className="font-medium">
                      {selectedMeeting.date} at {selectedMeeting.time}
                    </p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Location</Label>
                    <p className="font-medium">{selectedMeeting.location}</p>
                  </div>
                </div>
                <Separator />
                <div>
                  <Label className="text-muted-foreground">Agenda</Label>
                  <ul className="mt-2 space-y-2">
                    {selectedMeeting.agenda.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="font-medium text-muted-foreground">{idx + 1}.</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Label className="text-muted-foreground">
                    Attendees ({selectedMeeting.attendees.length})
                  </Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedMeeting.attendees.map((attendee) => (
                      <Badge key={attendee} variant="outline">
                        {attendee}
                      </Badge>
                    ))}
                  </div>
                </div>
                {selectedMeeting.decisions.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <Label className="text-muted-foreground">Decisions Made</Label>
                      <ul className="mt-2 space-y-2">
                        {selectedMeeting.decisions.map((decision, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                            {decision}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}
                {selectedMeeting.actionItems.length > 0 && (
                  <>
                    <Separator />
                    <div>
                      <Label className="text-muted-foreground">Action Items</Label>
                      <div className="mt-2 space-y-2">
                        {selectedMeeting.actionItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between p-2 border rounded"
                          >
                            <div>
                              <p className="text-sm">{item.description}</p>
                              <p className="text-xs text-muted-foreground">
                                {item.assignee} • Due: {item.dueDate}
                              </p>
                            </div>
                            <Badge
                              variant="outline"
                              className={
                                item.status === "Completed"
                                  ? "bg-green-100 text-green-700 border-0"
                                  : item.status === "Overdue"
                                  ? "bg-red-100 text-red-700 border-0"
                                  : item.status === "In Progress"
                                  ? "bg-yellow-100 text-yellow-700 border-0"
                                  : "bg-gray-100 text-gray-700 border-0"
                              }
                            >
                              {item.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedMeeting(null)}>
                  Close
                </Button>
                {selectedMeeting.minutesUrl && (
                  <Button>
                    <Download className="mr-2 h-4 w-4" />
                    Download Minutes
                  </Button>
                )}
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Policy Dialog */}
      <Dialog open={isEditPolicyOpen} onOpenChange={setIsEditPolicyOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Edit Policy</DialogTitle>
            <DialogDescription>
              Update the policy information.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Policy ID <span className="text-red-500">*</span></Label>
                <Input
                  placeholder="e.g., POL-SEC-001"
                  value={policyForm.policyId}
                  onChange={(e) => setPolicyForm({ ...policyForm, policyId: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>Category <span className="text-red-500">*</span></Label>
                <Select
                  value={policyForm.category}
                  onValueChange={(value) => setPolicyForm({ ...policyForm, category: value as PolicyCategory })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {policyCategories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Policy Name <span className="text-red-500">*</span></Label>
              <Input
                placeholder="Enter policy name"
                value={policyForm.name}
                onChange={(e) => setPolicyForm({ ...policyForm, name: e.target.value })}
              />
            </div>
            <div className="grid gap-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the policy purpose and scope..."
                rows={3}
                value={policyForm.description}
                onChange={(e) => setPolicyForm({ ...policyForm, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Owner</Label>
                <Input
                  placeholder="Policy owner"
                  value={policyForm.owner}
                  onChange={(e) => setPolicyForm({ ...policyForm, owner: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>Approver</Label>
                <Input
                  placeholder="Policy approver"
                  value={policyForm.approver}
                  onChange={(e) => setPolicyForm({ ...policyForm, approver: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Effective Date</Label>
                <Input
                  type="date"
                  value={policyForm.effectiveDate}
                  onChange={(e) => setPolicyForm({ ...policyForm, effectiveDate: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label>Review Date</Label>
                <Input
                  type="date"
                  value={policyForm.reviewDate}
                  onChange={(e) => setPolicyForm({ ...policyForm, reviewDate: e.target.value })}
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setIsEditPolicyOpen(false);
                setEditingPolicy(null);
                setPolicyForm({
                  policyId: "",
                  name: "",
                  description: "",
                  category: "",
                  owner: "",
                  approver: "",
                  effectiveDate: "",
                  reviewDate: "",
                });
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdatePolicy} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Policy"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Policy AlertDialog */}
      <AlertDialog open={isDeletePolicyOpen} onOpenChange={setIsDeletePolicyOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the policy{" "}
              <span className="font-semibold">{deletingPolicy?.name}</span> ({deletingPolicy?.policyId}).
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeletePolicy}
              disabled={isSubmitting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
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

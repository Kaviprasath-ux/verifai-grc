"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  Users,
  Shield,
  UsersRound,
  Mail,
  Clock,
  Search,
  MoreHorizontal,
  Eye,
  Edit,
  Trash2,
  Lock,
  Unlock,
  UserX,
  UserCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  KeyRound,
  Smartphone,
  Globe,
  MapPin,
  Phone,
  Building2,
  Briefcase,
  Calendar,
  Activity,
  LogIn,
  FileEdit,
  Download,
  Upload,
  Check,
  Ban,
  Send,
  RefreshCw,
  Loader2,
  Save,
} from "lucide-react";
import {
  organizationUsers as initialUsers,
  userRoles as initialRoles,
  userTeams as initialTeams,
  userInvitations as initialInvitations,
  userActivityLogs,
  getOrganizationUsersStats,
  OrganizationUser,
  UserRole,
  UserTeam,
  UserInvitation,
} from "@/lib/dummy-data";

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: React.ReactNode }> = {
    active: { label: "Active", variant: "default", icon: <CheckCircle2 className="h-3 w-3" /> },
    inactive: { label: "Inactive", variant: "secondary", icon: <XCircle className="h-3 w-3" /> },
    pending: { label: "Pending", variant: "outline", icon: <Clock className="h-3 w-3" /> },
    suspended: { label: "Suspended", variant: "destructive", icon: <UserX className="h-3 w-3" /> },
    locked: { label: "Locked", variant: "destructive", icon: <Lock className="h-3 w-3" /> },
    accepted: { label: "Accepted", variant: "default", icon: <Check className="h-3 w-3" /> },
    expired: { label: "Expired", variant: "secondary", icon: <Clock className="h-3 w-3" /> },
    cancelled: { label: "Cancelled", variant: "outline", icon: <Ban className="h-3 w-3" /> },
  };
  const { label, variant, icon } = config[status] || { label: status, variant: "outline" as const, icon: null };
  return (
    <Badge variant={variant} className="gap-1">
      {icon}
      {label}
    </Badge>
  );
}

// Activity status badge
function ActivityStatusBadge({ status }: { status: string }) {
  const config: Record<string, { variant: "default" | "secondary" | "destructive" | "outline" }> = {
    success: { variant: "default" },
    failure: { variant: "destructive" },
    warning: { variant: "secondary" },
  };
  const { variant } = config[status] || { variant: "outline" as const };
  return (
    <Badge variant={variant} className="capitalize">
      {status}
    </Badge>
  );
}

// Action type badge
function ActionTypeBadge({ actionType }: { actionType: string }) {
  const config: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
    login: { color: "text-blue-700", bg: "bg-blue-100", icon: <LogIn className="h-3 w-3" /> },
    logout: { color: "text-gray-700", bg: "bg-gray-100", icon: <LogIn className="h-3 w-3" /> },
    create: { color: "text-green-700", bg: "bg-green-100", icon: <Plus className="h-3 w-3" /> },
    update: { color: "text-yellow-700", bg: "bg-yellow-100", icon: <FileEdit className="h-3 w-3" /> },
    delete: { color: "text-red-700", bg: "bg-red-100", icon: <Trash2 className="h-3 w-3" /> },
    view: { color: "text-purple-700", bg: "bg-purple-100", icon: <Eye className="h-3 w-3" /> },
    export: { color: "text-cyan-700", bg: "bg-cyan-100", icon: <Download className="h-3 w-3" /> },
    import: { color: "text-indigo-700", bg: "bg-indigo-100", icon: <Upload className="h-3 w-3" /> },
    approve: { color: "text-green-700", bg: "bg-green-100", icon: <Check className="h-3 w-3" /> },
    reject: { color: "text-red-700", bg: "bg-red-100", icon: <XCircle className="h-3 w-3" /> },
  };
  const { color, bg, icon } = config[actionType] || { color: "text-gray-700", bg: "bg-gray-100", icon: null };
  return (
    <Badge variant="outline" className={`${color} ${bg} gap-1 capitalize`}>
      {icon}
      {actionType}
    </Badge>
  );
}

// Team type badge
function TeamTypeBadge({ type }: { type: string }) {
  const config: Record<string, string> = {
    department: "bg-blue-100 text-blue-700",
    project: "bg-green-100 text-green-700",
    functional: "bg-purple-100 text-purple-700",
    "cross-functional": "bg-orange-100 text-orange-700",
  };
  return (
    <Badge variant="outline" className={`${config[type] || ""} capitalize`}>
      {type.replace("-", " ")}
    </Badge>
  );
}

// User initials avatar
function UserAvatar({ firstName, lastName, size = "md" }: { firstName: string; lastName: string; size?: "sm" | "md" | "lg" }) {
  const initials = `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-12 w-12 text-base",
  };
  return (
    <div className={`${sizeClasses[size]} rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium`}>
      {initials}
    </div>
  );
}

// Available permissions
const availablePermissions = [
  "users.view", "users.create", "users.edit", "users.delete",
  "roles.view", "roles.create", "roles.edit", "roles.delete",
  "teams.view", "teams.create", "teams.edit", "teams.delete",
  "risks.view", "risks.create", "risks.edit", "risks.delete", "risks.approve",
  "assets.view", "assets.create", "assets.edit", "assets.delete",
  "compliance.view", "compliance.create", "compliance.edit", "compliance.delete",
  "reports.view", "reports.create", "reports.export",
  "settings.view", "settings.edit",
  "audit.view", "audit.create", "audit.edit",
];

export default function UsersPage() {
  // State for data management (in real app, this would be from API)
  const [users, setUsers] = useState<OrganizationUser[]>(initialUsers);
  const [roles, setRoles] = useState<UserRole[]>(initialRoles);
  const [teams, setTeams] = useState<UserTeam[]>(initialTeams);
  const [invitations, setInvitations] = useState<UserInvitation[]>(initialInvitations);

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate stats dynamically
  const stats = {
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'active').length,
    recentLogins: users.filter(u => u.lastLogin && new Date(u.lastLogin) > new Date(Date.now() - 24 * 60 * 60 * 1000)).length,
    totalRoles: roles.length,
    totalTeams: teams.length,
    pendingInvitations: invitations.filter(i => i.status === 'pending').length,
    mfaEnabledUsers: users.filter(u => u.mfaEnabled).length,
  };

  // Filter states
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Dialog states
  const [selectedUser, setSelectedUser] = useState<OrganizationUser | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<UserTeam | null>(null);

  // Form dialog states
  const [showInviteDialog, setShowInviteDialog] = useState(false);
  const [showEditUserDialog, setShowEditUserDialog] = useState(false);
  const [showRoleDialog, setShowRoleDialog] = useState(false);
  const [showTeamDialog, setShowTeamDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<OrganizationUser | null>(null);
  const [editingRole, setEditingRole] = useState<UserRole | null>(null);
  const [editingTeam, setEditingTeam] = useState<UserTeam | null>(null);

  // Delete confirmation states
  const [userToDelete, setUserToDelete] = useState<OrganizationUser | null>(null);
  const [roleToDelete, setRoleToDelete] = useState<UserRole | null>(null);
  const [teamToDelete, setTeamToDelete] = useState<UserTeam | null>(null);
  const [invitationToCancel, setInvitationToCancel] = useState<UserInvitation | null>(null);

  // Form states
  const [inviteForm, setInviteForm] = useState({ email: "", roleId: "", department: "", message: "" });
  const [userForm, setUserForm] = useState({ firstName: "", lastName: "", email: "", department: "", jobTitle: "", roleId: "", phone: "", location: "", timezone: "", mfaEnabled: false, ssoEnabled: false });
  const [roleForm, setRoleForm] = useState({ name: "", description: "", permissions: [] as string[] });
  const [teamForm, setTeamForm] = useState({ name: "", description: "", type: "department", leaderId: "", members: [] as string[] });

  // Get unique departments
  const departments = [...new Set(users.map((u) => u.department))];

  // Filtered users
  const filteredUsers = users.filter((user) => {
    const matchesStatus = statusFilter === "all" || user.status === statusFilter;
    const matchesRole = roleFilter === "all" || user.roleId === roleFilter;
    const matchesDepartment = departmentFilter === "all" || user.department === departmentFilter;
    const matchesSearch =
      searchQuery === "" ||
      user.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.jobTitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesRole && matchesDepartment && matchesSearch;
  });

  // Get team members
  const getTeamMembers = (memberIds: string[]) => {
    return users.filter((u) => memberIds.includes(u.id));
  };

  // Format relative time
  const formatRelativeTime = (dateString: string | null) => {
    if (!dateString) return "Never";
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  // ===== USER HANDLERS =====
  const handleInviteUser = async () => {
    if (!inviteForm.email || !inviteForm.roleId || !inviteForm.department) {
      toast.error("Please fill in all required fields");
      return;
    }
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      const role = roles.find(r => r.id === inviteForm.roleId);
      const newInvitation: UserInvitation = {
        id: `inv_${Date.now()}`,
        email: inviteForm.email,
        roleId: inviteForm.roleId,
        roleName: role?.name || "",
        department: inviteForm.department,
        invitedBy: "user_1",
        invitedByName: "System Admin",
        status: "pending",
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
        acceptedAt: null,
      };
      setInvitations([newInvitation, ...invitations]);
      setShowInviteDialog(false);
      setInviteForm({ email: "", roleId: "", department: "", message: "" });
      toast.success(`Invitation sent to ${inviteForm.email}`);
    } catch (error) {
      toast.error("Failed to send invitation");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditUser = (user: OrganizationUser) => {
    setEditingUser(user);
    setUserForm({
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      department: user.department,
      jobTitle: user.jobTitle,
      roleId: user.roleId,
      phone: user.phone || "",
      location: user.location,
      timezone: user.timezone,
      mfaEnabled: user.mfaEnabled,
      ssoEnabled: user.ssoEnabled,
    });
    setShowEditUserDialog(true);
  };

  const handleSaveUser = async () => {
    if (!editingUser) return;
    if (!userForm.firstName || !userForm.lastName || !userForm.email) {
      toast.error("Please fill in all required fields");
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const role = roles.find(r => r.id === userForm.roleId);
      setUsers(users.map(u => u.id === editingUser.id ? {
        ...u,
        ...userForm,
        displayName: `${userForm.firstName} ${userForm.lastName}`,
        roleName: role?.name || u.roleName,
        updatedAt: new Date().toISOString(),
      } : u));
      setShowEditUserDialog(false);
      setEditingUser(null);
      toast.success("User updated successfully");
    } catch (error) {
      toast.error("Failed to update user");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!userToDelete) return;
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setUsers(users.filter(u => u.id !== userToDelete.id));
      setUserToDelete(null);
      toast.success(`User ${userToDelete.displayName} deleted`);
    } catch (error) {
      toast.error("Failed to delete user");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuspendUser = async (user: OrganizationUser) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setUsers(users.map(u => u.id === user.id ? { ...u, status: "suspended" as const } : u));
      toast.success(`User ${user.displayName} suspended`);
    } catch (error) {
      toast.error("Failed to suspend user");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleActivateUser = async (user: OrganizationUser) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setUsers(users.map(u => u.id === user.id ? { ...u, status: "active" as const } : u));
      toast.success(`User ${user.displayName} activated`);
    } catch (error) {
      toast.error("Failed to activate user");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUnlockUser = async (user: OrganizationUser) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setUsers(users.map(u => u.id === user.id ? { ...u, status: "active" as const } : u));
      toast.success(`User ${user.displayName} unlocked`);
    } catch (error) {
      toast.error("Failed to unlock user");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== ROLE HANDLERS =====
  const handleCreateRole = () => {
    setEditingRole(null);
    setRoleForm({ name: "", description: "", permissions: [] });
    setShowRoleDialog(true);
  };

  const handleEditRole = (role: UserRole) => {
    setEditingRole(role);
    setRoleForm({
      name: role.name,
      description: role.description,
      permissions: [...role.permissions],
    });
    setShowRoleDialog(true);
  };

  const handleSaveRole = async () => {
    if (!roleForm.name) {
      toast.error("Please enter a role name");
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      if (editingRole) {
        setRoles(roles.map(r => r.id === editingRole.id ? {
          ...r,
          name: roleForm.name,
          description: roleForm.description,
          permissions: roleForm.permissions,
        } : r));
        toast.success("Role updated successfully");
      } else {
        const newRole: UserRole = {
          id: `role_${Date.now()}`,
          name: roleForm.name,
          description: roleForm.description,
          permissions: roleForm.permissions,
          userCount: 0,
          isSystem: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setRoles([...roles, newRole]);
        toast.success("Role created successfully");
      }
      setShowRoleDialog(false);
      setEditingRole(null);
    } catch (error) {
      toast.error("Failed to save role");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRole = async () => {
    if (!roleToDelete) return;
    if (roleToDelete.isSystem) {
      toast.error("Cannot delete system roles");
      return;
    }
    if (roleToDelete.userCount > 0) {
      toast.error("Cannot delete role with assigned users");
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setRoles(roles.filter(r => r.id !== roleToDelete.id));
      setRoleToDelete(null);
      toast.success(`Role ${roleToDelete.name} deleted`);
    } catch (error) {
      toast.error("Failed to delete role");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== TEAM HANDLERS =====
  const handleCreateTeam = () => {
    setEditingTeam(null);
    setTeamForm({ name: "", description: "", type: "department", leaderId: "", members: [] });
    setShowTeamDialog(true);
  };

  const handleEditTeam = (team: UserTeam) => {
    setEditingTeam(team);
    setTeamForm({
      name: team.name,
      description: team.description,
      type: team.type,
      leaderId: team.leaderId,
      members: [...team.members],
    });
    setShowTeamDialog(true);
  };

  const handleSaveTeam = async () => {
    if (!teamForm.name || !teamForm.leaderId) {
      toast.error("Please fill in all required fields");
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const leader = users.find(u => u.id === teamForm.leaderId);
      if (editingTeam) {
        setTeams(teams.map(t => t.id === editingTeam.id ? {
          ...t,
          name: teamForm.name,
          description: teamForm.description,
          type: teamForm.type as "department" | "project" | "functional" | "cross-functional",
          leaderId: teamForm.leaderId,
          leaderName: leader?.displayName || "",
          members: teamForm.members,
          memberCount: teamForm.members.length,
        } : t));
        toast.success("Team updated successfully");
      } else {
        const newTeam: UserTeam = {
          id: `team_${Date.now()}`,
          name: teamForm.name,
          description: teamForm.description,
          type: teamForm.type as "department" | "project" | "functional" | "cross-functional",
          leaderId: teamForm.leaderId,
          leaderName: leader?.displayName || "",
          members: teamForm.members,
          memberCount: teamForm.members.length,
          permissions: [],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setTeams([...teams, newTeam]);
        toast.success("Team created successfully");
      }
      setShowTeamDialog(false);
      setEditingTeam(null);
    } catch (error) {
      toast.error("Failed to save team");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteTeam = async () => {
    if (!teamToDelete) return;
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setTeams(teams.filter(t => t.id !== teamToDelete.id));
      setTeamToDelete(null);
      toast.success(`Team ${teamToDelete.name} deleted`);
    } catch (error) {
      toast.error("Failed to delete team");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== INVITATION HANDLERS =====
  const handleResendInvitation = async (invitation: UserInvitation) => {
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setInvitations(invitations.map(i => i.id === invitation.id ? {
        ...i,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      } : i));
      toast.success(`Invitation resent to ${invitation.email}`);
    } catch (error) {
      toast.error("Failed to resend invitation");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancelInvitation = async () => {
    if (!invitationToCancel) return;
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      setInvitations(invitations.map(i => i.id === invitationToCancel.id ? {
        ...i,
        status: "cancelled" as const,
      } : i));
      setInvitationToCancel(null);
      toast.success("Invitation cancelled");
    } catch (error) {
      toast.error("Failed to cancel invitation");
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePermission = (permission: string) => {
    setRoleForm(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const toggleTeamMember = (userId: string) => {
    setTeamForm(prev => ({
      ...prev,
      members: prev.members.includes(userId)
        ? prev.members.filter(m => m !== userId)
        : [...prev.members, userId]
    }));
  };

  return (
    <div>
      <PageHeader
        title="Users"
        description="Manage organization users, roles, and permissions"
      >
        <Button onClick={() => setShowInviteDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Invite User
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 mb-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activeUsers} active
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Today</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.recentLogins}</div>
            <p className="text-xs text-muted-foreground">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Roles</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRoles}</div>
            <p className="text-xs text-muted-foreground">Defined roles</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Teams</CardTitle>
            <UsersRound className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalTeams}</div>
            <p className="text-xs text-muted-foreground">Active teams</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingInvitations}</div>
            <p className="text-xs text-muted-foreground">Invitations</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-cyan-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">MFA Enabled</CardTitle>
            <KeyRound className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.mfaEnabledUsers}</div>
            <p className="text-xs text-muted-foreground">
              {stats.totalUsers > 0 ? Math.round((stats.mfaEnabledUsers / stats.totalUsers) * 100) : 0}% of users
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="users" className="space-y-4">
        <TabsList>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="teams">Teams</TabsTrigger>
          <TabsTrigger value="invitations">Invitations</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  className="pl-8 w-[250px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                  <SelectItem value="locked">Locked</SelectItem>
                </SelectContent>
              </Select>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {roles.map((role) => (
                    <SelectItem key={role.id} value={role.id}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="text-sm text-muted-foreground">
              Showing {filteredUsers.length} of {users.length} users
            </div>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Security</TableHead>
                  <TableHead>Last Active</TableHead>
                  <TableHead className="w-[80px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <UserAvatar firstName={user.firstName} lastName={user.lastName} />
                        <div>
                          <p className="font-medium">{user.displayName}</p>
                          <p className="text-xs text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{user.roleName}</Badge>
                    </TableCell>
                    <TableCell>{user.department}</TableCell>
                    <TableCell>
                      <StatusBadge status={user.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {user.mfaEnabled && (
                          <Badge variant="outline" className="gap-1 text-green-700 bg-green-50">
                            <Smartphone className="h-3 w-3" />
                            MFA
                          </Badge>
                        )}
                        {user.ssoEnabled && (
                          <Badge variant="outline" className="gap-1 text-blue-700 bg-blue-50">
                            <Globe className="h-3 w-3" />
                            SSO
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {formatRelativeTime(user.lastActivity)}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleEditUser(user)}>
                            <Edit className="h-4 w-4 mr-2" />
                            Edit User
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {user.status === "active" ? (
                            <DropdownMenuItem className="text-orange-600" onClick={() => handleSuspendUser(user)}>
                              <UserX className="h-4 w-4 mr-2" />
                              Suspend User
                            </DropdownMenuItem>
                          ) : user.status === "suspended" ? (
                            <DropdownMenuItem className="text-green-600" onClick={() => handleActivateUser(user)}>
                              <UserCheck className="h-4 w-4 mr-2" />
                              Activate User
                            </DropdownMenuItem>
                          ) : null}
                          {user.status === "locked" && (
                            <DropdownMenuItem className="text-blue-600" onClick={() => handleUnlockUser(user)}>
                              <Unlock className="h-4 w-4 mr-2" />
                              Unlock Account
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive" onClick={() => setUserToDelete(user)}>
                            <Trash2 className="h-4 w-4 mr-2" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Roles Tab */}
        <TabsContent value="roles" className="space-y-4">
          <div className="flex items-center justify-end">
            <Button onClick={handleCreateRole}>
              <Plus className="mr-2 h-4 w-4" />
              Create Role
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {roles.map((role) => (
              <Card
                key={role.id}
                className="cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedRole(role)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      <CardTitle className="text-base">{role.name}</CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      {role.isSystem && (
                        <Badge variant="secondary">System</Badge>
                      )}
                      <Badge variant="outline">{role.userCount} users</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{role.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {role.permissions.slice(0, 4).map((perm, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {perm}
                      </Badge>
                    ))}
                    {role.permissions.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{role.permissions.length - 4} more
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Teams Tab */}
        <TabsContent value="teams" className="space-y-4">
          <div className="flex items-center justify-end">
            <Button onClick={handleCreateTeam}>
              <Plus className="mr-2 h-4 w-4" />
              Create Team
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {teams.map((team) => (
              <Card
                key={team.id}
                className="cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedTeam(team)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <UsersRound className="h-5 w-5 text-primary" />
                        <CardTitle className="text-base">{team.name}</CardTitle>
                      </div>
                      <TeamTypeBadge type={team.type} />
                    </div>
                    <Badge variant="outline">{team.memberCount} members</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{team.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground">Lead:</span>
                      <span className="text-sm font-medium">{team.leaderName}</span>
                    </div>
                    <div className="flex -space-x-2">
                      {getTeamMembers(team.members).slice(0, 4).map((member) => (
                        <UserAvatar
                          key={member.id}
                          firstName={member.firstName}
                          lastName={member.lastName}
                          size="sm"
                        />
                      ))}
                      {team.members.length > 4 && (
                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                          +{team.members.length - 4}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Invitations Tab */}
        <TabsContent value="invitations" className="space-y-4">
          <div className="flex items-center justify-end">
            <Button onClick={() => setShowInviteDialog(true)}>
              <Send className="mr-2 h-4 w-4" />
              Send Invitation
            </Button>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Invited By</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invitations.map((invitation) => (
                  <TableRow key={invitation.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        {invitation.email}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{invitation.roleName}</Badge>
                    </TableCell>
                    <TableCell>{invitation.department}</TableCell>
                    <TableCell>{invitation.invitedByName}</TableCell>
                    <TableCell>
                      <StatusBadge status={invitation.status} />
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(invitation.expiresAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {invitation.status === "pending" && (
                          <>
                            <Button variant="ghost" size="sm" title="Resend" onClick={() => handleResendInvitation(invitation)}>
                              <RefreshCw className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" className="text-destructive" title="Cancel" onClick={() => setInvitationToCancel(invitation)}>
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Activity Tab */}
        <TabsContent value="activity" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>User activity log for the last 7 days</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Resource</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userActivityLogs.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{log.userName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <ActionTypeBadge actionType={log.actionType} />
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{log.resource}</p>
                          {log.resourceId && (
                            <p className="text-xs text-muted-foreground">{log.resourceId}</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="max-w-[300px]">
                        <p className="text-sm text-muted-foreground truncate">{log.details}</p>
                      </TableCell>
                      <TableCell>
                        <ActivityStatusBadge status={log.status} />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatRelativeTime(log.timestamp)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* User Detail Dialog */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-4">
              {selectedUser && (
                <UserAvatar
                  firstName={selectedUser.firstName}
                  lastName={selectedUser.lastName}
                  size="lg"
                />
              )}
              <div>
                <DialogTitle>{selectedUser?.displayName}</DialogTitle>
                <DialogDescription>{selectedUser?.jobTitle}</DialogDescription>
              </div>
              {selectedUser && <StatusBadge status={selectedUser.status} />}
            </div>
          </DialogHeader>
          {selectedUser && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    {selectedUser.email}
                  </div>
                  {selectedUser.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      {selectedUser.phone}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    {selectedUser.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Globe className="h-4 w-4 text-muted-foreground" />
                    {selectedUser.timezone}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    {selectedUser.department}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-muted-foreground" />
                    {selectedUser.roleName}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    Joined {new Date(selectedUser.createdAt).toLocaleDateString()}
                  </div>
                  {selectedUser.manager && (
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      Reports to: {users.find((u) => u.id === selectedUser.manager)?.displayName}
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-2">Security Settings</h4>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Smartphone className={`h-4 w-4 ${selectedUser.mfaEnabled ? "text-green-600" : "text-muted-foreground"}`} />
                    <span className="text-sm">
                      MFA: {selectedUser.mfaEnabled ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className={`h-4 w-4 ${selectedUser.ssoEnabled ? "text-blue-600" : "text-muted-foreground"}`} />
                    <span className="text-sm">
                      SSO: {selectedUser.ssoEnabled ? "Enabled" : "Disabled"}
                    </span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-2">Activity</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Last Login:</span>{" "}
                    {selectedUser.lastLogin ? new Date(selectedUser.lastLogin).toLocaleString() : "Never"}
                  </div>
                  <div>
                    <span className="text-muted-foreground">Last Activity:</span>{" "}
                    {selectedUser.lastActivity ? new Date(selectedUser.lastActivity).toLocaleString() : "Never"}
                  </div>
                </div>
              </div>

              {selectedUser.teams.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="text-sm font-medium mb-2">Teams</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedUser.teams.map((teamId) => {
                        const team = teams.find((t) => t.id === teamId);
                        return team ? (
                          <Badge key={teamId} variant="outline">
                            {team.name}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  </div>
                </>
              )}

              {selectedUser.permissions.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="text-sm font-medium mb-2">Permissions</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedUser.permissions.map((perm, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {perm}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => { setSelectedUser(null); handleEditUser(selectedUser); }}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit User
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Role Detail Dialog */}
      <Dialog open={!!selectedRole} onOpenChange={() => setSelectedRole(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-primary" />
              <DialogTitle>{selectedRole?.name}</DialogTitle>
              {selectedRole?.isSystem && <Badge variant="secondary">System Role</Badge>}
            </div>
            <DialogDescription>{selectedRole?.description}</DialogDescription>
          </DialogHeader>
          {selectedRole && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">{selectedRole.userCount} users</span>
                  <span className="text-muted-foreground">with this role</span>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Permissions ({selectedRole.permissions.length})</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedRole.permissions.map((perm, index) => (
                    <Badge key={index} variant="outline">
                      {perm}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-2">Users with this Role</h4>
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {users
                    .filter((u) => u.roleId === selectedRole.id)
                    .map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-2 border rounded">
                        <div className="flex items-center gap-2">
                          <UserAvatar firstName={user.firstName} lastName={user.lastName} size="sm" />
                          <div>
                            <p className="text-sm font-medium">{user.displayName}</p>
                            <p className="text-xs text-muted-foreground">{user.department}</p>
                          </div>
                        </div>
                        <StatusBadge status={user.status} />
                      </div>
                    ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                {!selectedRole.isSystem && (
                  <>
                    <Button variant="outline" onClick={() => { setSelectedRole(null); handleEditRole(selectedRole); }}>
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Role
                    </Button>
                    <Button variant="destructive" onClick={() => { setSelectedRole(null); setRoleToDelete(selectedRole); }}>
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Team Detail Dialog */}
      <Dialog open={!!selectedTeam} onOpenChange={() => setSelectedTeam(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2">
              <UsersRound className="h-6 w-6 text-primary" />
              <DialogTitle>{selectedTeam?.name}</DialogTitle>
              {selectedTeam && <TeamTypeBadge type={selectedTeam.type} />}
            </div>
            <DialogDescription>{selectedTeam?.description}</DialogDescription>
          </DialogHeader>
          {selectedTeam && (
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Team Lead</p>
                    <p className="font-medium">{selectedTeam.leaderName}</p>
                  </div>
                  <Separator orientation="vertical" className="h-8" />
                  <div>
                    <p className="text-sm text-muted-foreground">Members</p>
                    <p className="font-medium">{selectedTeam.memberCount}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium mb-2">Team Permissions</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedTeam.permissions.map((perm, index) => (
                    <Badge key={index} variant="outline">
                      {perm}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="text-sm font-medium mb-2">Team Members</h4>
                <div className="space-y-2 max-h-[200px] overflow-y-auto">
                  {getTeamMembers(selectedTeam.members).map((member) => (
                    <div key={member.id} className="flex items-center justify-between p-2 border rounded">
                      <div className="flex items-center gap-2">
                        <UserAvatar firstName={member.firstName} lastName={member.lastName} size="sm" />
                        <div>
                          <p className="text-sm font-medium">
                            {member.displayName}
                            {member.id === selectedTeam.leaderId && (
                              <Badge variant="secondary" className="ml-2 text-xs">Lead</Badge>
                            )}
                          </p>
                          <p className="text-xs text-muted-foreground">{member.jobTitle}</p>
                        </div>
                      </div>
                      <StatusBadge status={member.status} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => { setSelectedTeam(null); handleEditTeam(selectedTeam); }}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit Team
                </Button>
                <Button variant="destructive" onClick={() => { setSelectedTeam(null); setTeamToDelete(selectedTeam); }}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Invite User Dialog */}
      <Dialog open={showInviteDialog} onOpenChange={setShowInviteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite User</DialogTitle>
            <DialogDescription>Send an invitation to join the organization</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="invite-email">Email *</Label>
              <Input
                id="invite-email"
                type="email"
                placeholder="user@example.com"
                value={inviteForm.email}
                onChange={(e) => setInviteForm({ ...inviteForm, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="invite-role">Role *</Label>
              <Select value={inviteForm.roleId} onValueChange={(v) => setInviteForm({ ...inviteForm, roleId: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.id} value={role.id}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="invite-dept">Department *</Label>
              <Select value={inviteForm.department} onValueChange={(v) => setInviteForm({ ...inviteForm, department: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="invite-message">Message (optional)</Label>
              <Textarea
                id="invite-message"
                placeholder="Add a personal message..."
                value={inviteForm.message}
                onChange={(e) => setInviteForm({ ...inviteForm, message: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowInviteDialog(false)}>Cancel</Button>
            <Button onClick={handleInviteUser} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Send Invitation
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog open={showEditUserDialog} onOpenChange={setShowEditUserDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
            <DialogDescription>Update user information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="user-first">First Name *</Label>
              <Input
                id="user-first"
                value={userForm.firstName}
                onChange={(e) => setUserForm({ ...userForm, firstName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-last">Last Name *</Label>
              <Input
                id="user-last"
                value={userForm.lastName}
                onChange={(e) => setUserForm({ ...userForm, lastName: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-email">Email *</Label>
              <Input
                id="user-email"
                type="email"
                value={userForm.email}
                onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-phone">Phone</Label>
              <Input
                id="user-phone"
                value={userForm.phone}
                onChange={(e) => setUserForm({ ...userForm, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-job">Job Title</Label>
              <Input
                id="user-job"
                value={userForm.jobTitle}
                onChange={(e) => setUserForm({ ...userForm, jobTitle: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-dept">Department</Label>
              <Select value={userForm.department} onValueChange={(v) => setUserForm({ ...userForm, department: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-role">Role</Label>
              <Select value={userForm.roleId} onValueChange={(v) => setUserForm({ ...userForm, roleId: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.id} value={role.id}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="user-location">Location</Label>
              <Input
                id="user-location"
                value={userForm.location}
                onChange={(e) => setUserForm({ ...userForm, location: e.target.value })}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label>Security Settings</Label>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="user-mfa"
                    checked={userForm.mfaEnabled}
                    onCheckedChange={(c) => setUserForm({ ...userForm, mfaEnabled: !!c })}
                  />
                  <Label htmlFor="user-mfa" className="font-normal">MFA Enabled</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="user-sso"
                    checked={userForm.ssoEnabled}
                    onCheckedChange={(c) => setUserForm({ ...userForm, ssoEnabled: !!c })}
                  />
                  <Label htmlFor="user-sso" className="font-normal">SSO Enabled</Label>
                </div>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditUserDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveUser} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Role Form Dialog */}
      <Dialog open={showRoleDialog} onOpenChange={setShowRoleDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingRole ? "Edit Role" : "Create Role"}</DialogTitle>
            <DialogDescription>Define role name, description, and permissions</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="role-name">Role Name *</Label>
              <Input
                id="role-name"
                value={roleForm.name}
                onChange={(e) => setRoleForm({ ...roleForm, name: e.target.value })}
                placeholder="e.g., Risk Manager"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role-desc">Description</Label>
              <Textarea
                id="role-desc"
                value={roleForm.description}
                onChange={(e) => setRoleForm({ ...roleForm, description: e.target.value })}
                placeholder="Describe what this role can do..."
              />
            </div>
            <div className="space-y-2">
              <Label>Permissions</Label>
              <div className="border rounded-lg p-4 max-h-[200px] overflow-y-auto">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {availablePermissions.map((perm) => (
                    <div key={perm} className="flex items-center gap-2">
                      <Checkbox
                        id={`perm-${perm}`}
                        checked={roleForm.permissions.includes(perm)}
                        onCheckedChange={() => togglePermission(perm)}
                      />
                      <Label htmlFor={`perm-${perm}`} className="text-xs font-normal">{perm}</Label>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{roleForm.permissions.length} permissions selected</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRoleDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveRole} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editingRole ? "Save Changes" : "Create Role"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Team Form Dialog */}
      <Dialog open={showTeamDialog} onOpenChange={setShowTeamDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingTeam ? "Edit Team" : "Create Team"}</DialogTitle>
            <DialogDescription>Define team structure and members</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="team-name">Team Name *</Label>
                <Input
                  id="team-name"
                  value={teamForm.name}
                  onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                  placeholder="e.g., Security Team"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="team-type">Team Type</Label>
                <Select value={teamForm.type} onValueChange={(v) => setTeamForm({ ...teamForm, type: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="department">Department</SelectItem>
                    <SelectItem value="project">Project</SelectItem>
                    <SelectItem value="functional">Functional</SelectItem>
                    <SelectItem value="cross-functional">Cross-Functional</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="team-desc">Description</Label>
              <Textarea
                id="team-desc"
                value={teamForm.description}
                onChange={(e) => setTeamForm({ ...teamForm, description: e.target.value })}
                placeholder="Describe the team's purpose..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="team-leader">Team Lead *</Label>
              <Select value={teamForm.leaderId} onValueChange={(v) => setTeamForm({ ...teamForm, leaderId: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select team lead" />
                </SelectTrigger>
                <SelectContent>
                  {users.filter(u => u.status === 'active').map((user) => (
                    <SelectItem key={user.id} value={user.id}>
                      {user.displayName} - {user.department}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Team Members</Label>
              <div className="border rounded-lg p-4 max-h-[200px] overflow-y-auto">
                <div className="space-y-2">
                  {users.filter(u => u.status === 'active').map((user) => (
                    <div key={user.id} className="flex items-center gap-2">
                      <Checkbox
                        id={`member-${user.id}`}
                        checked={teamForm.members.includes(user.id)}
                        onCheckedChange={() => toggleTeamMember(user.id)}
                      />
                      <Label htmlFor={`member-${user.id}`} className="text-sm font-normal flex items-center gap-2">
                        <UserAvatar firstName={user.firstName} lastName={user.lastName} size="sm" />
                        {user.displayName} - {user.department}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{teamForm.members.length} members selected</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTeamDialog(false)}>Cancel</Button>
            <Button onClick={handleSaveTeam} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editingTeam ? "Save Changes" : "Create Team"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete User Confirmation */}
      <AlertDialog open={!!userToDelete} onOpenChange={() => setUserToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete User</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete {userToDelete?.displayName}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteUser} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Role Confirmation */}
      <AlertDialog open={!!roleToDelete} onOpenChange={() => setRoleToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Role</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the &quot;{roleToDelete?.name}&quot; role? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteRole} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Team Confirmation */}
      <AlertDialog open={!!teamToDelete} onOpenChange={() => setTeamToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Team</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the &quot;{teamToDelete?.name}&quot; team? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteTeam} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Cancel Invitation Confirmation */}
      <AlertDialog open={!!invitationToCancel} onOpenChange={() => setInvitationToCancel(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel Invitation</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to cancel the invitation to {invitationToCancel?.email}?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep</AlertDialogCancel>
            <AlertDialogAction onClick={handleCancelInvitation} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Cancel Invitation
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

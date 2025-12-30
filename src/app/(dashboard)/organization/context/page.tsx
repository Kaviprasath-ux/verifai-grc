"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  Plus,
  Building2,
  Globe,
  Users,
  Target,
  Shield,
  LayoutGrid,
  TrendingUp,
  TrendingDown,
  Minus,
  ArrowUpRight,
  ArrowDownRight,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Eye,
  Edit,
  Calendar,
  Mail,
  Phone,
  User,
  Briefcase,
  Scale,
  Lightbulb,
  AlertCircle,
  ChevronRight,
  Zap,
  ThumbsUp,
  ThumbsDown,
  Loader2,
  Trash2,
} from "lucide-react";
import {
  internalContextFactors,
  externalContextFactors,
  stakeholders,
  strategicObjectives,
  riskAppetiteStatements,
  swotItems,
  getOrganizationContextStats,
  InternalContextFactor,
  ExternalContextFactor,
  Stakeholder,
  StrategicObjective,
  RiskAppetiteStatement,
  SwotItem,
} from "@/lib/dummy-data";

// Category icons mapping
const internalCategoryIcons: Record<string, React.ReactNode> = {
  governance: <Scale className="h-4 w-4" />,
  culture: <Users className="h-4 w-4" />,
  capabilities: <Zap className="h-4 w-4" />,
  resources: <Briefcase className="h-4 w-4" />,
  information_systems: <LayoutGrid className="h-4 w-4" />,
  processes: <Target className="h-4 w-4" />,
};

const externalCategoryIcons: Record<string, React.ReactNode> = {
  regulatory: <Scale className="h-4 w-4" />,
  legal: <Briefcase className="h-4 w-4" />,
  economic: <TrendingUp className="h-4 w-4" />,
  technological: <Zap className="h-4 w-4" />,
  social: <Users className="h-4 w-4" />,
  competitive: <Target className="h-4 w-4" />,
  environmental: <Globe className="h-4 w-4" />,
  political: <Building2 className="h-4 w-4" />,
};

// Status badge component
function StatusBadge({ status }: { status: string }) {
  const config: Record<string, { label: string; variant: "default" | "secondary" | "destructive" | "outline"; icon: React.ReactNode }> = {
    current: { label: "Current", variant: "default", icon: <CheckCircle2 className="h-3 w-3" /> },
    planned: { label: "Planned", variant: "secondary", icon: <Clock className="h-3 w-3" /> },
    under_review: { label: "Under Review", variant: "outline", icon: <Eye className="h-3 w-3" /> },
    active: { label: "Active", variant: "default", icon: <CheckCircle2 className="h-3 w-3" /> },
    emerging: { label: "Emerging", variant: "secondary", icon: <TrendingUp className="h-3 w-3" /> },
    declining: { label: "Declining", variant: "outline", icon: <TrendingDown className="h-3 w-3" /> },
    not_started: { label: "Not Started", variant: "outline", icon: <Clock className="h-3 w-3" /> },
    in_progress: { label: "In Progress", variant: "secondary", icon: <ArrowRight className="h-3 w-3" /> },
    on_track: { label: "On Track", variant: "default", icon: <CheckCircle2 className="h-3 w-3" /> },
    at_risk: { label: "At Risk", variant: "destructive", icon: <AlertTriangle className="h-3 w-3" /> },
    completed: { label: "Completed", variant: "default", icon: <CheckCircle2 className="h-3 w-3" /> },
    inactive: { label: "Inactive", variant: "outline", icon: <XCircle className="h-3 w-3" /> },
    prospective: { label: "Prospective", variant: "secondary", icon: <Eye className="h-3 w-3" /> },
    addressed: { label: "Addressed", variant: "default", icon: <CheckCircle2 className="h-3 w-3" /> },
    monitoring: { label: "Monitoring", variant: "secondary", icon: <Eye className="h-3 w-3" /> },
  };
  const { label, variant, icon } = config[status] || { label: status, variant: "outline" as const, icon: null };
  return (
    <Badge variant={variant} className="gap-1">
      {icon}
      {label}
    </Badge>
  );
}

// Impact badge component
function ImpactBadge({ impact, level }: { impact: string; level?: string }) {
  const impactConfig: Record<string, { icon: React.ReactNode; color: string }> = {
    positive: { icon: <ThumbsUp className="h-3 w-3" />, color: "text-green-600" },
    negative: { icon: <ThumbsDown className="h-3 w-3" />, color: "text-red-600" },
    neutral: { icon: <Minus className="h-3 w-3" />, color: "text-gray-600" },
  };
  const levelConfig: Record<string, string> = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };
  const { icon, color } = impactConfig[impact] || { icon: null, color: "text-gray-600" };
  const levelClass = level ? levelConfig[level] : "";

  return (
    <div className="flex items-center gap-2">
      <span className={`flex items-center gap-1 ${color}`}>
        {icon}
        <span className="capitalize">{impact}</span>
      </span>
      {level && (
        <Badge variant="outline" className={levelClass}>
          {level.charAt(0).toUpperCase() + level.slice(1)}
        </Badge>
      )}
    </div>
  );
}

// Trend badge component
function TrendBadge({ trend }: { trend: string }) {
  const config: Record<string, { icon: React.ReactNode; color: string }> = {
    increasing: { icon: <TrendingUp className="h-3 w-3" />, color: "text-red-600" },
    stable: { icon: <Minus className="h-3 w-3" />, color: "text-gray-600" },
    decreasing: { icon: <TrendingDown className="h-3 w-3" />, color: "text-green-600" },
  };
  const { icon, color } = config[trend] || { icon: null, color: "text-gray-600" };
  return (
    <span className={`flex items-center gap-1 ${color}`}>
      {icon}
      <span className="capitalize">{trend}</span>
    </span>
  );
}

// Priority badge component
function PriorityBadge({ priority }: { priority: string }) {
  const config: Record<string, { variant: "default" | "secondary" | "destructive" | "outline" }> = {
    low: { variant: "outline" },
    medium: { variant: "secondary" },
    high: { variant: "default" },
    critical: { variant: "destructive" },
  };
  const { variant } = config[priority] || { variant: "outline" as const };
  return (
    <Badge variant={variant} className="capitalize">
      {priority}
    </Badge>
  );
}

// Appetite level badge
function AppetiteBadge({ level }: { level: string }) {
  const config: Record<string, { color: string; bg: string }> = {
    averse: { color: "text-red-700", bg: "bg-red-100" },
    minimal: { color: "text-orange-700", bg: "bg-orange-100" },
    cautious: { color: "text-yellow-700", bg: "bg-yellow-100" },
    open: { color: "text-blue-700", bg: "bg-blue-100" },
    hungry: { color: "text-green-700", bg: "bg-green-100" },
  };
  const { color, bg } = config[level] || { color: "text-gray-700", bg: "bg-gray-100" };
  return (
    <Badge variant="outline" className={`${color} ${bg} capitalize`}>
      {level}
    </Badge>
  );
}

// Exposure badge
function ExposureBadge({ exposure }: { exposure: string }) {
  const config: Record<string, { variant: "default" | "secondary" | "destructive" | "outline"; icon: React.ReactNode }> = {
    within: { variant: "default", icon: <CheckCircle2 className="h-3 w-3" /> },
    approaching: { variant: "secondary", icon: <AlertTriangle className="h-3 w-3" /> },
    exceeding: { variant: "destructive", icon: <XCircle className="h-3 w-3" /> },
  };
  const { variant, icon } = config[exposure] || { variant: "outline" as const, icon: null };
  return (
    <Badge variant={variant} className="gap-1 capitalize">
      {icon}
      {exposure.replace("_", " ")}
    </Badge>
  );
}

// Influence/Interest badge
function LevelBadge({ level, label }: { level: string; label: string }) {
  const config: Record<string, string> = {
    low: "bg-green-100 text-green-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };
  return (
    <div className="flex items-center gap-1">
      <span className="text-xs text-muted-foreground">{label}:</span>
      <Badge variant="outline" className={config[level]}>
        {level.charAt(0).toUpperCase() + level.slice(1)}
      </Badge>
    </div>
  );
}

// SWOT type badge
function SwotTypeBadge({ type }: { type: string }) {
  const config: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
    strength: { color: "text-green-700", bg: "bg-green-100", icon: <ThumbsUp className="h-3 w-3" /> },
    weakness: { color: "text-red-700", bg: "bg-red-100", icon: <ThumbsDown className="h-3 w-3" /> },
    opportunity: { color: "text-blue-700", bg: "bg-blue-100", icon: <Lightbulb className="h-3 w-3" /> },
    threat: { color: "text-orange-700", bg: "bg-orange-100", icon: <AlertCircle className="h-3 w-3" /> },
  };
  const { color, bg, icon } = config[type] || { color: "text-gray-700", bg: "bg-gray-100", icon: null };
  return (
    <Badge variant="outline" className={`${color} ${bg} gap-1 capitalize`}>
      {icon}
      {type}
    </Badge>
  );
}

export default function ContextPage() {
  // Data states
  const [internalFactorsData, setInternalFactorsData] = useState<InternalContextFactor[]>(internalContextFactors);
  const [externalFactorsData, setExternalFactorsData] = useState<ExternalContextFactor[]>(externalContextFactors);
  const [stakeholdersData, setStakeholdersData] = useState<Stakeholder[]>(stakeholders);
  const [objectivesData, setObjectivesData] = useState<StrategicObjective[]>(strategicObjectives);
  const [appetiteData, setAppetiteData] = useState<RiskAppetiteStatement[]>(riskAppetiteStatements);
  const [swotData, setSwotData] = useState<SwotItem[]>(swotItems);

  const stats = getOrganizationContextStats();

  // Filter states
  const [internalCategoryFilter, setInternalCategoryFilter] = useState<string>("all");
  const [externalCategoryFilter, setExternalCategoryFilter] = useState<string>("all");
  const [stakeholderTypeFilter, setStakeholderTypeFilter] = useState<string>("all");
  const [objectiveStatusFilter, setObjectiveStatusFilter] = useState<string>("all");
  const [swotTypeFilter, setSwotTypeFilter] = useState<string>("all");

  // Detail dialog states
  const [selectedInternalFactor, setSelectedInternalFactor] = useState<InternalContextFactor | null>(null);
  const [selectedExternalFactor, setSelectedExternalFactor] = useState<ExternalContextFactor | null>(null);
  const [selectedStakeholder, setSelectedStakeholder] = useState<Stakeholder | null>(null);
  const [selectedObjective, setSelectedObjective] = useState<StrategicObjective | null>(null);
  const [selectedAppetite, setSelectedAppetite] = useState<RiskAppetiteStatement | null>(null);
  const [selectedSwot, setSelectedSwot] = useState<SwotItem | null>(null);

  // Create/Edit dialog states
  const [createInternalDialogOpen, setCreateInternalDialogOpen] = useState(false);
  const [editInternalFactor, setEditInternalFactor] = useState<InternalContextFactor | null>(null);
  const [createExternalDialogOpen, setCreateExternalDialogOpen] = useState(false);
  const [editExternalFactor, setEditExternalFactor] = useState<ExternalContextFactor | null>(null);
  const [createStakeholderDialogOpen, setCreateStakeholderDialogOpen] = useState(false);
  const [editStakeholder, setEditStakeholder] = useState<Stakeholder | null>(null);
  const [createObjectiveDialogOpen, setCreateObjectiveDialogOpen] = useState(false);
  const [editObjective, setEditObjective] = useState<StrategicObjective | null>(null);
  const [createAppetiteDialogOpen, setCreateAppetiteDialogOpen] = useState(false);
  const [editAppetite, setEditAppetite] = useState<RiskAppetiteStatement | null>(null);
  const [createSwotDialogOpen, setCreateSwotDialogOpen] = useState(false);
  const [editSwot, setEditSwot] = useState<SwotItem | null>(null);

  // Delete confirmation states
  const [deleteInternalId, setDeleteInternalId] = useState<string | null>(null);
  const [deleteExternalId, setDeleteExternalId] = useState<string | null>(null);
  const [deleteStakeholderId, setDeleteStakeholderId] = useState<string | null>(null);
  const [deleteObjectiveId, setDeleteObjectiveId] = useState<string | null>(null);
  const [deleteAppetiteId, setDeleteAppetiteId] = useState<string | null>(null);
  const [deleteSwotId, setDeleteSwotId] = useState<string | null>(null);

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false);

  // CRUD Handlers - Internal Factors
  const handleCreateInternalFactor = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const formData = new FormData(e.currentTarget);
      const newFactor: InternalContextFactor = {
        id: `internal-${Date.now()}`,
        name: formData.get("name") as string,
        category: formData.get("category") as string,
        description: formData.get("description") as string,
        details: formData.get("details") as string,
        impact: formData.get("impact") as "positive" | "negative" | "neutral",
        impactLevel: formData.get("impactLevel") as "low" | "medium" | "high",
        status: formData.get("status") as string,
        lastReviewed: new Date().toISOString(),
        reviewedBy: "Current User",
        relatedRisks: [],
      };

      setInternalFactorsData([...internalFactorsData, newFactor]);
      setCreateInternalDialogOpen(false);
      toast.success("Internal factor created successfully");
    } catch (error) {
      toast.error("Failed to create internal factor");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateInternalFactor = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editInternalFactor) return;

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const formData = new FormData(e.currentTarget);
      const updatedFactor: InternalContextFactor = {
        ...editInternalFactor,
        name: formData.get("name") as string,
        category: formData.get("category") as string,
        description: formData.get("description") as string,
        details: formData.get("details") as string,
        impact: formData.get("impact") as "positive" | "negative" | "neutral",
        impactLevel: formData.get("impactLevel") as "low" | "medium" | "high",
        status: formData.get("status") as string,
      };

      setInternalFactorsData(internalFactorsData.map(f =>
        f.id === editInternalFactor.id ? updatedFactor : f
      ));
      setEditInternalFactor(null);
      toast.success("Internal factor updated successfully");
    } catch (error) {
      toast.error("Failed to update internal factor");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteInternalFactor = async () => {
    if (!deleteInternalId) return;

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setInternalFactorsData(internalFactorsData.filter(f => f.id !== deleteInternalId));
      setDeleteInternalId(null);
      toast.success("Internal factor deleted successfully");
    } catch (error) {
      toast.error("Failed to delete internal factor");
    } finally {
      setIsSubmitting(false);
    }
  };

  // CRUD Handlers - Stakeholders
  const handleCreateStakeholder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const formData = new FormData(e.currentTarget);
      const newStakeholder: Stakeholder = {
        id: `stakeholder-${Date.now()}`,
        name: formData.get("name") as string,
        type: formData.get("type") as "internal" | "external",
        category: formData.get("category") as string,
        description: formData.get("description") as string,
        primaryContact: formData.get("primaryContact") as string,
        contactEmail: formData.get("contactEmail") as string,
        influence: formData.get("influence") as "low" | "medium" | "high",
        interest: formData.get("interest") as "low" | "medium" | "high",
        communicationFrequency: formData.get("communicationFrequency") as string,
        status: formData.get("status") as string,
        interests: [],
        requirements: [],
        engagementStrategy: formData.get("engagementStrategy") as string,
        lastEngagement: new Date().toISOString(),
      };

      setStakeholdersData([...stakeholdersData, newStakeholder]);
      setCreateStakeholderDialogOpen(false);
      toast.success("Stakeholder created successfully");
    } catch (error) {
      toast.error("Failed to create stakeholder");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteStakeholder = async () => {
    if (!deleteStakeholderId) return;

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setStakeholdersData(stakeholdersData.filter(s => s.id !== deleteStakeholderId));
      setDeleteStakeholderId(null);
      toast.success("Stakeholder deleted successfully");
    } catch (error) {
      toast.error("Failed to delete stakeholder");
    } finally {
      setIsSubmitting(false);
    }
  };

  // CRUD Handlers - SWOT Items
  const handleCreateSwotItem = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const formData = new FormData(e.currentTarget);
      const newSwotItem: SwotItem = {
        id: `swot-${Date.now()}`,
        type: formData.get("type") as "strength" | "weakness" | "opportunity" | "threat",
        category: formData.get("category") as string,
        title: formData.get("title") as string,
        description: formData.get("description") as string,
        impact: formData.get("impact") as "low" | "medium" | "high",
        status: formData.get("status") as string,
        actionItems: [],
        relatedObjectives: [],
      };

      setSwotData([...swotData, newSwotItem]);
      setCreateSwotDialogOpen(false);
      toast.success("SWOT item created successfully");
    } catch (error) {
      toast.error("Failed to create SWOT item");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteSwotItem = async () => {
    if (!deleteSwotId) return;

    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      setSwotData(swotData.filter(s => s.id !== deleteSwotId));
      setDeleteSwotId(null);
      toast.success("SWOT item deleted successfully");
    } catch (error) {
      toast.error("Failed to delete SWOT item");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filtered data
  const filteredInternalFactors = internalFactorsData.filter(
    (f) => internalCategoryFilter === "all" || f.category === internalCategoryFilter
  );

  const filteredExternalFactors = externalFactorsData.filter(
    (f) => externalCategoryFilter === "all" || f.category === externalCategoryFilter
  );

  const filteredStakeholders = stakeholdersData.filter(
    (s) => stakeholderTypeFilter === "all" || s.type === stakeholderTypeFilter
  );

  const filteredObjectives = objectivesData.filter(
    (o) => objectiveStatusFilter === "all" || o.status === objectiveStatusFilter
  );

  const filteredSwotItems = swotData.filter(
    (s) => swotTypeFilter === "all" || s.type === swotTypeFilter
  );

  // Get unique categories
  const internalCategories = [...new Set(internalFactorsData.map((f) => f.category))];
  const externalCategories = [...new Set(externalFactorsData.map((f) => f.category))];

  return (
    <div>
      <PageHeader
        title="Organization Context"
        description="Define your organization's internal and external context, stakeholders, and strategic objectives"
      >
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Context
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6 mb-6">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Internal Factors</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.internalFactors}</div>
            <p className="text-xs text-muted-foreground">Across 6 categories</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">External Factors</CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.externalFactors}</div>
            <p className="text-xs text-muted-foreground">Across 8 categories</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stakeholders</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStakeholders}</div>
            <p className="text-xs text-muted-foreground">
              {stats.internalStakeholders} internal, {stats.externalStakeholders} external
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Strategic Objectives</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalObjectives}</div>
            <p className="text-xs text-muted-foreground">
              {stats.objectivesOnTrack} on track, {stats.objectivesAtRisk} at risk
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Risk Appetite</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.riskAppetiteCount}</div>
            <p className="text-xs text-muted-foreground">
              {stats.appetiteWithinTolerance} within tolerance
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-cyan-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">SWOT Items</CardTitle>
            <LayoutGrid className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.swotStrengths + stats.swotWeaknesses + stats.swotOpportunities + stats.swotThreats}</div>
            <p className="text-xs text-muted-foreground">
              S:{stats.swotStrengths} W:{stats.swotWeaknesses} O:{stats.swotOpportunities} T:{stats.swotThreats}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-7">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="internal">Internal</TabsTrigger>
          <TabsTrigger value="external">External</TabsTrigger>
          <TabsTrigger value="stakeholders">Stakeholders</TabsTrigger>
          <TabsTrigger value="objectives">Objectives</TabsTrigger>
          <TabsTrigger value="appetite">Risk Appetite</TabsTrigger>
          <TabsTrigger value="swot">SWOT</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Internal Context Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  Internal Context Summary
                </CardTitle>
                <CardDescription>Key internal factors by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {internalCategories.map((category) => {
                    const categoryFactors = internalContextFactors.filter((f) => f.category === category);
                    const positiveCount = categoryFactors.filter((f) => f.impact === "positive").length;
                    const negativeCount = categoryFactors.filter((f) => f.impact === "negative").length;
                    return (
                      <div key={category} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {internalCategoryIcons[category]}
                          <span className="capitalize">{category.replace("_", " ")}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="bg-green-50 text-green-700">
                            +{positiveCount}
                          </Badge>
                          <Badge variant="outline" className="bg-red-50 text-red-700">
                            -{negativeCount}
                          </Badge>
                          <span className="text-sm text-muted-foreground">{categoryFactors.length} total</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* External Context Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5" />
                  External Context Summary
                </CardTitle>
                <CardDescription>Key external factors by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {externalCategories.slice(0, 6).map((category) => {
                    const categoryFactors = externalContextFactors.filter((f) => f.category === category);
                    const increasingCount = categoryFactors.filter((f) => f.trend === "increasing").length;
                    return (
                      <div key={category} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {externalCategoryIcons[category]}
                          <span className="capitalize">{category}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {increasingCount > 0 && (
                            <Badge variant="outline" className="bg-orange-50 text-orange-700">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              {increasingCount}
                            </Badge>
                          )}
                          <span className="text-sm text-muted-foreground">{categoryFactors.length} factors</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Strategic Objectives Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Strategic Objectives
                </CardTitle>
                <CardDescription>Progress towards key objectives</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {strategicObjectives.slice(0, 5).map((objective) => (
                    <div key={objective.id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium truncate max-w-[200px]">{objective.name}</span>
                        <StatusBadge status={objective.status} />
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={objective.progress} className="h-2 flex-1" />
                        <span className="text-sm text-muted-foreground w-10">{objective.progress}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Risk Appetite Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Risk Appetite Status
                </CardTitle>
                <CardDescription>Current exposure vs tolerance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {riskAppetiteStatements.map((appetite) => (
                    <div key={appetite.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{appetite.category}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <AppetiteBadge level={appetite.appetiteLevel} />
                        <ExposureBadge exposure={appetite.currentExposure} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* SWOT Summary */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LayoutGrid className="h-5 w-5" />
                SWOT Analysis Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                  <h4 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                    <ThumbsUp className="h-4 w-4" />
                    Strengths ({stats.swotStrengths})
                  </h4>
                  <div className="space-y-1">
                    {swotItems.filter((s) => s.type === "strength").slice(0, 3).map((item) => (
                      <p key={item.id} className="text-sm text-green-700">{item.title}</p>
                    ))}
                  </div>
                </div>
                <div className="p-4 border rounded-lg bg-red-50 border-red-200">
                  <h4 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                    <ThumbsDown className="h-4 w-4" />
                    Weaknesses ({stats.swotWeaknesses})
                  </h4>
                  <div className="space-y-1">
                    {swotItems.filter((s) => s.type === "weakness").slice(0, 3).map((item) => (
                      <p key={item.id} className="text-sm text-red-700">{item.title}</p>
                    ))}
                  </div>
                </div>
                <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                  <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                    <Lightbulb className="h-4 w-4" />
                    Opportunities ({stats.swotOpportunities})
                  </h4>
                  <div className="space-y-1">
                    {swotItems.filter((s) => s.type === "opportunity").slice(0, 3).map((item) => (
                      <p key={item.id} className="text-sm text-blue-700">{item.title}</p>
                    ))}
                  </div>
                </div>
                <div className="p-4 border rounded-lg bg-orange-50 border-orange-200">
                  <h4 className="font-semibold text-orange-800 mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Threats ({stats.swotThreats})
                  </h4>
                  <div className="space-y-1">
                    {swotItems.filter((s) => s.type === "threat").slice(0, 3).map((item) => (
                      <p key={item.id} className="text-sm text-orange-700">{item.title}</p>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Internal Context Tab */}
        <TabsContent value="internal" className="space-y-4">
          <div className="flex items-center justify-between">
            <Select value={internalCategoryFilter} onValueChange={setInternalCategoryFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {internalCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category.replace("_", " ").charAt(0).toUpperCase() + category.replace("_", " ").slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button onClick={() => setCreateInternalDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Factor
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredInternalFactors.map((factor) => (
              <Card
                key={factor.id}
                className="hover:border-primary transition-colors"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {internalCategoryIcons[factor.category]}
                      <Badge variant="outline" className="capitalize">
                        {factor.category.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={factor.status} />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setEditInternalFactor(factor)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteInternalId(factor.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-base mt-2">{factor.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{factor.description}</p>
                  <div className="flex items-center justify-between">
                    <ImpactBadge impact={factor.impact} level={factor.impactLevel} />
                    <span className="text-xs text-muted-foreground">
                      Reviewed: {new Date(factor.lastReviewed).toLocaleDateString()}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* External Context Tab */}
        <TabsContent value="external" className="space-y-4">
          <div className="flex items-center justify-between">
            <Select value={externalCategoryFilter} onValueChange={setExternalCategoryFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {externalCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Factor
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredExternalFactors.map((factor) => (
              <Card
                key={factor.id}
                className="cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedExternalFactor(factor)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {externalCategoryIcons[factor.category]}
                      <Badge variant="outline" className="capitalize">
                        {factor.category}
                      </Badge>
                    </div>
                    <StatusBadge status={factor.status} />
                  </div>
                  <CardTitle className="text-base mt-2">{factor.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{factor.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <ImpactBadge impact={factor.impact} level={factor.impactLevel} />
                      <TrendBadge trend={factor.trend} />
                    </div>
                    <Badge variant="outline" className="capitalize text-xs">
                      {factor.timeframe.replace("_", " ")}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Stakeholders Tab */}
        <TabsContent value="stakeholders" className="space-y-4">
          <div className="flex items-center justify-between">
            <Select value={stakeholderTypeFilter} onValueChange={setStakeholderTypeFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stakeholders</SelectItem>
                <SelectItem value="internal">Internal</SelectItem>
                <SelectItem value="external">External</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => setCreateStakeholderDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Stakeholder
            </Button>
          </div>

          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Stakeholder</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Influence/Interest</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-[100px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredStakeholders.map((stakeholder) => (
                  <TableRow key={stakeholder.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium">{stakeholder.name}</p>
                        <p className="text-xs text-muted-foreground">{stakeholder.primaryContact}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={stakeholder.type === "internal" ? "default" : "secondary"} className="capitalize">
                        {stakeholder.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="capitalize">{stakeholder.category}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1">
                        <LevelBadge level={stakeholder.influence} label="Inf" />
                        <LevelBadge level={stakeholder.interest} label="Int" />
                      </div>
                    </TableCell>
                    <TableCell className="capitalize">{stakeholder.communicationFrequency.replace("_", " ")}</TableCell>
                    <TableCell>
                      <StatusBadge status={stakeholder.status} />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedStakeholder(stakeholder)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDeleteStakeholderId(stakeholder.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        {/* Strategic Objectives Tab */}
        <TabsContent value="objectives" className="space-y-4">
          <div className="flex items-center justify-between">
            <Select value={objectiveStatusFilter} onValueChange={setObjectiveStatusFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="not_started">Not Started</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="on_track">On Track</SelectItem>
                <SelectItem value="at_risk">At Risk</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Objective
            </Button>
          </div>

          <div className="grid gap-4">
            {filteredObjectives.map((objective) => (
              <Card
                key={objective.id}
                className="cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedObjective(objective)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="capitalize">{objective.category}</Badge>
                        <PriorityBadge priority={objective.priority} />
                      </div>
                      <CardTitle className="text-lg">{objective.name}</CardTitle>
                      <CardDescription className="mt-1">{objective.description}</CardDescription>
                    </div>
                    <StatusBadge status={objective.status} />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-muted-foreground">Progress</span>
                          <span className="text-sm font-medium">{objective.progress}%</span>
                        </div>
                        <Progress value={objective.progress} className="h-2" />
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Target Date</p>
                        <p className="text-sm font-medium">{new Date(objective.targetDate).toLocaleDateString()}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-muted-foreground">Owner</p>
                        <p className="text-sm font-medium">{objective.owner}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {objective.kpis.slice(0, 3).map((kpi, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {kpi.name}: {kpi.current} / {kpi.target}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Risk Appetite Tab */}
        <TabsContent value="appetite" className="space-y-4">
          <div className="flex items-center justify-end">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Statement
            </Button>
          </div>

          <div className="grid gap-4">
            {riskAppetiteStatements.map((appetite) => (
              <Card
                key={appetite.id}
                className="cursor-pointer hover:border-primary transition-colors"
                onClick={() => setSelectedAppetite(appetite)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Shield className="h-4 w-4" />
                        <span className="font-semibold">{appetite.category}</span>
                      </div>
                      <CardTitle className="text-base font-normal italic">
                        &ldquo;{appetite.statement}&rdquo;
                      </CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      <AppetiteBadge level={appetite.appetiteLevel} />
                      <ExposureBadge exposure={appetite.currentExposure} />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">{appetite.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {appetite.metrics.slice(0, 2).map((metric, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {metric.name}: {metric.current}
                        </Badge>
                      ))}
                    </div>
                    <div className="text-right text-xs text-muted-foreground">
                      <p>Approved by: {appetite.approvedBy}</p>
                      <p>Next Review: {new Date(appetite.nextReviewDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* SWOT Analysis Tab */}
        <TabsContent value="swot" className="space-y-4">
          <div className="flex items-center justify-between">
            <Select value={swotTypeFilter} onValueChange={setSwotTypeFilter}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="strength">Strengths</SelectItem>
                <SelectItem value="weakness">Weaknesses</SelectItem>
                <SelectItem value="opportunity">Opportunities</SelectItem>
                <SelectItem value="threat">Threats</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={() => setCreateSwotDialogOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Item
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredSwotItems.map((item) => (
              <Card
                key={item.id}
                className="hover:border-primary transition-colors"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <SwotTypeBadge type={item.type} />
                    <div className="flex items-center gap-2">
                      <StatusBadge status={item.status} />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteSwotId(item.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardTitle className="text-base mt-2">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{item.category}</Badge>
                    <Badge
                      variant="outline"
                      className={
                        item.impact === "high"
                          ? "bg-red-50 text-red-700"
                          : item.impact === "medium"
                          ? "bg-yellow-50 text-yellow-700"
                          : "bg-green-50 text-green-700"
                      }
                    >
                      {item.impact.charAt(0).toUpperCase() + item.impact.slice(1)} Impact
                    </Badge>
                  </div>
                  {item.actionItems.length > 0 && (
                    <div className="mt-3 pt-3 border-t">
                      <p className="text-xs text-muted-foreground mb-1">Action Items:</p>
                      <div className="flex flex-wrap gap-1">
                        {item.actionItems.slice(0, 2).map((action, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {action}
                          </Badge>
                        ))}
                        {item.actionItems.length > 2 && (
                          <Badge variant="secondary" className="text-xs">
                            +{item.actionItems.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Internal Factor Detail Dialog */}
      <Dialog open={!!selectedInternalFactor} onOpenChange={() => setSelectedInternalFactor(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              {selectedInternalFactor && internalCategoryIcons[selectedInternalFactor.category]}
              <Badge variant="outline" className="capitalize">
                {selectedInternalFactor?.category.replace("_", " ")}
              </Badge>
              {selectedInternalFactor && <StatusBadge status={selectedInternalFactor.status} />}
            </div>
            <DialogTitle>{selectedInternalFactor?.name}</DialogTitle>
            <DialogDescription>{selectedInternalFactor?.description}</DialogDescription>
          </DialogHeader>
          {selectedInternalFactor && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Details</h4>
                <p className="text-sm text-muted-foreground">{selectedInternalFactor.details}</p>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Impact Assessment</h4>
                  <ImpactBadge impact={selectedInternalFactor.impact} level={selectedInternalFactor.impactLevel} />
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Review Information</h4>
                  <p className="text-sm text-muted-foreground">
                    Last Reviewed: {new Date(selectedInternalFactor.lastReviewed).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Reviewed By: {selectedInternalFactor.reviewedBy}
                  </p>
                </div>
              </div>
              {selectedInternalFactor.relatedRisks.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="text-sm font-medium mb-2">Related Risks</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedInternalFactor.relatedRisks.map((risk) => (
                        <Badge key={risk} variant="outline">
                          {risk}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* External Factor Detail Dialog */}
      <Dialog open={!!selectedExternalFactor} onOpenChange={() => setSelectedExternalFactor(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              {selectedExternalFactor && externalCategoryIcons[selectedExternalFactor.category]}
              <Badge variant="outline" className="capitalize">
                {selectedExternalFactor?.category}
              </Badge>
              {selectedExternalFactor && <StatusBadge status={selectedExternalFactor.status} />}
            </div>
            <DialogTitle>{selectedExternalFactor?.name}</DialogTitle>
            <DialogDescription>{selectedExternalFactor?.description}</DialogDescription>
          </DialogHeader>
          {selectedExternalFactor && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Details</h4>
                <p className="text-sm text-muted-foreground">{selectedExternalFactor.details}</p>
              </div>
              <Separator />
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Impact</h4>
                  <ImpactBadge impact={selectedExternalFactor.impact} level={selectedExternalFactor.impactLevel} />
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Trend</h4>
                  <TrendBadge trend={selectedExternalFactor.trend} />
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Timeframe</h4>
                  <Badge variant="outline" className="capitalize">
                    {selectedExternalFactor.timeframe.replace("_", " ")}
                  </Badge>
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-2">Review Information</h4>
                <p className="text-sm text-muted-foreground">
                  Last Reviewed: {new Date(selectedExternalFactor.lastReviewed).toLocaleDateString()} by {selectedExternalFactor.reviewedBy}
                </p>
              </div>
              {selectedExternalFactor.relatedRisks.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="text-sm font-medium mb-2">Related Risks</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedExternalFactor.relatedRisks.map((risk) => (
                        <Badge key={risk} variant="outline">
                          {risk}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </>
              )}
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Stakeholder Detail Dialog */}
      <Dialog open={!!selectedStakeholder} onOpenChange={() => setSelectedStakeholder(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={selectedStakeholder?.type === "internal" ? "default" : "secondary"} className="capitalize">
                {selectedStakeholder?.type}
              </Badge>
              <Badge variant="outline" className="capitalize">
                {selectedStakeholder?.category}
              </Badge>
              {selectedStakeholder && <StatusBadge status={selectedStakeholder.status} />}
            </div>
            <DialogTitle>{selectedStakeholder?.name}</DialogTitle>
            <DialogDescription>{selectedStakeholder?.description}</DialogDescription>
          </DialogHeader>
          {selectedStakeholder && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Influence & Interest</h4>
                  <div className="space-y-2">
                    <LevelBadge level={selectedStakeholder.influence} label="Influence" />
                    <LevelBadge level={selectedStakeholder.interest} label="Interest" />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Contact Information</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    {selectedStakeholder.primaryContact && (
                      <p className="flex items-center gap-2">
                        <User className="h-3 w-3" />
                        {selectedStakeholder.primaryContact}
                      </p>
                    )}
                    {selectedStakeholder.contactEmail && (
                      <p className="flex items-center gap-2">
                        <Mail className="h-3 w-3" />
                        {selectedStakeholder.contactEmail}
                      </p>
                    )}
                    <p className="flex items-center gap-2">
                      <Calendar className="h-3 w-3" />
                      {selectedStakeholder.communicationFrequency.replace("_", " ")} communication
                    </p>
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-2">Interests</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStakeholder.interests.map((interest, index) => (
                    <Badge key={index} variant="outline">
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium mb-2">Requirements</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedStakeholder.requirements.map((req, index) => (
                    <Badge key={index} variant="secondary">
                      {req}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-2">Engagement Strategy</h4>
                <p className="text-sm text-muted-foreground">{selectedStakeholder.engagementStrategy}</p>
              </div>
              {selectedStakeholder.lastEngagement && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Last Engagement</h4>
                  <p className="text-sm text-muted-foreground">
                    {new Date(selectedStakeholder.lastEngagement).toLocaleDateString()}
                  </p>
                </div>
              )}
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Strategic Objective Detail Dialog */}
      <Dialog open={!!selectedObjective} onOpenChange={() => setSelectedObjective(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="capitalize">{selectedObjective?.category}</Badge>
              {selectedObjective && <PriorityBadge priority={selectedObjective.priority} />}
              {selectedObjective && <StatusBadge status={selectedObjective.status} />}
            </div>
            <DialogTitle>{selectedObjective?.name}</DialogTitle>
            <DialogDescription>{selectedObjective?.description}</DialogDescription>
          </DialogHeader>
          {selectedObjective && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm font-medium">{selectedObjective.progress}%</span>
                  </div>
                  <Progress value={selectedObjective.progress} className="h-3" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium mb-1">Owner</h4>
                  <p className="text-sm text-muted-foreground">{selectedObjective.owner}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-1">Target Date</h4>
                  <p className="text-sm text-muted-foreground">
                    {new Date(selectedObjective.targetDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-2">Key Performance Indicators</h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>KPI</TableHead>
                      <TableHead>Current</TableHead>
                      <TableHead>Target</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedObjective.kpis.map((kpi, index) => (
                      <TableRow key={index}>
                        <TableCell>{kpi.name}</TableCell>
                        <TableCell>{kpi.current}</TableCell>
                        <TableCell>{kpi.target}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {selectedObjective.relatedRisks.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Related Risks</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedObjective.relatedRisks.map((risk) => (
                      <Badge key={risk} variant="outline">
                        {risk}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              {selectedObjective.relatedInitiatives.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium mb-2">Related Initiatives</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedObjective.relatedInitiatives.map((initiative, index) => (
                      <Badge key={index} variant="secondary">
                        {initiative}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Risk Appetite Detail Dialog */}
      <Dialog open={!!selectedAppetite} onOpenChange={() => setSelectedAppetite(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              <Shield className="h-5 w-5" />
              <span className="font-semibold">{selectedAppetite?.category}</span>
              {selectedAppetite && <AppetiteBadge level={selectedAppetite.appetiteLevel} />}
              {selectedAppetite && <ExposureBadge exposure={selectedAppetite.currentExposure} />}
            </div>
            <DialogTitle className="text-base font-normal italic">
              &ldquo;{selectedAppetite?.statement}&rdquo;
            </DialogTitle>
          </DialogHeader>
          {selectedAppetite && (
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium mb-2">Description</h4>
                <p className="text-sm text-muted-foreground">{selectedAppetite.description}</p>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-2">Tolerance Threshold</h4>
                <p className="text-sm text-muted-foreground">{selectedAppetite.toleranceThreshold}</p>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-2">Metrics</h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Metric</TableHead>
                      <TableHead>Threshold</TableHead>
                      <TableHead>Current</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {selectedAppetite.metrics.map((metric, index) => (
                      <TableRow key={index}>
                        <TableCell>{metric.name}</TableCell>
                        <TableCell>{metric.threshold}</TableCell>
                        <TableCell>{metric.current}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Separator />
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium mb-1">Approved By</h4>
                  <p className="text-sm text-muted-foreground">{selectedAppetite.approvedBy}</p>
                  <p className="text-xs text-muted-foreground">
                    on {new Date(selectedAppetite.approvedDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-1">Next Review</h4>
                  <p className="text-sm text-muted-foreground">
                    {new Date(selectedAppetite.nextReviewDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* SWOT Item Detail Dialog */}
      <Dialog open={!!selectedSwot} onOpenChange={() => setSelectedSwot(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <div className="flex items-center gap-2 mb-2">
              {selectedSwot && <SwotTypeBadge type={selectedSwot.type} />}
              {selectedSwot && <StatusBadge status={selectedSwot.status} />}
            </div>
            <DialogTitle>{selectedSwot?.title}</DialogTitle>
            <DialogDescription>{selectedSwot?.description}</DialogDescription>
          </DialogHeader>
          {selectedSwot && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Category</h4>
                  <Badge variant="outline">{selectedSwot.category}</Badge>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Impact Level</h4>
                  <Badge
                    variant="outline"
                    className={
                      selectedSwot.impact === "high"
                        ? "bg-red-50 text-red-700"
                        : selectedSwot.impact === "medium"
                        ? "bg-yellow-50 text-yellow-700"
                        : "bg-green-50 text-green-700"
                    }
                  >
                    {selectedSwot.impact.charAt(0).toUpperCase() + selectedSwot.impact.slice(1)}
                  </Badge>
                </div>
              </div>
              {selectedSwot.actionItems.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="text-sm font-medium mb-2">Action Items</h4>
                    <ul className="space-y-2">
                      {selectedSwot.actionItems.map((action, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <ChevronRight className="h-4 w-4" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
              {selectedSwot.relatedObjectives.length > 0 && (
                <>
                  <Separator />
                  <div>
                    <h4 className="text-sm font-medium mb-2">Related Objectives</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedSwot.relatedObjectives.map((objective) => {
                        const obj = strategicObjectives.find((o) => o.id === objective);
                        return (
                          <Badge key={objective} variant="secondary">
                            {obj?.name || objective}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline">
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create/Edit Internal Factor Dialog */}
      <Dialog open={createInternalDialogOpen || !!editInternalFactor} onOpenChange={(open) => {
        if (!open) {
          setCreateInternalDialogOpen(false);
          setEditInternalFactor(null);
        }
      }}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editInternalFactor ? "Edit" : "Create"} Internal Factor</DialogTitle>
            <DialogDescription>
              {editInternalFactor ? "Update" : "Add"} an internal context factor that impacts your organization.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={editInternalFactor ? handleUpdateInternalFactor : handleCreateInternalFactor}>
            <div className="space-y-4">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Factor name"
                    defaultValue={editInternalFactor?.name}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select name="category" defaultValue={editInternalFactor?.category || "governance"} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="governance">Governance</SelectItem>
                        <SelectItem value="culture">Culture</SelectItem>
                        <SelectItem value="capabilities">Capabilities</SelectItem>
                        <SelectItem value="resources">Resources</SelectItem>
                        <SelectItem value="information_systems">Information Systems</SelectItem>
                        <SelectItem value="processes">Processes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select name="status" defaultValue={editInternalFactor?.status || "current"} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="current">Current</SelectItem>
                        <SelectItem value="planned">Planned</SelectItem>
                        <SelectItem value="under_review">Under Review</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Brief description"
                    defaultValue={editInternalFactor?.description}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="details">Details</Label>
                  <Textarea
                    id="details"
                    name="details"
                    placeholder="Detailed information"
                    defaultValue={editInternalFactor?.details}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="impact">Impact</Label>
                    <Select name="impact" defaultValue={editInternalFactor?.impact || "positive"} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select impact" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="positive">Positive</SelectItem>
                        <SelectItem value="negative">Negative</SelectItem>
                        <SelectItem value="neutral">Neutral</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="impactLevel">Impact Level</Label>
                    <Select name="impactLevel" defaultValue={editInternalFactor?.impactLevel || "medium"} required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setCreateInternalDialogOpen(false);
                  setEditInternalFactor(null);
                }}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editInternalFactor ? "Update" : "Create"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Create Stakeholder Dialog */}
      <Dialog open={createStakeholderDialogOpen} onOpenChange={setCreateStakeholderDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create Stakeholder</DialogTitle>
            <DialogDescription>
              Add a new stakeholder to track engagement and requirements.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateStakeholder}>
            <div className="space-y-4">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stakeholder-name">Name</Label>
                  <Input
                    id="stakeholder-name"
                    name="name"
                    placeholder="Stakeholder name"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Type</Label>
                    <Select name="type" defaultValue="internal" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="internal">Internal</SelectItem>
                        <SelectItem value="external">External</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stakeholder-category">Category</Label>
                    <Input
                      id="stakeholder-category"
                      name="category"
                      placeholder="e.g., Executive, Customer"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stakeholder-description">Description</Label>
                  <Textarea
                    id="stakeholder-description"
                    name="description"
                    placeholder="Brief description"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="primaryContact">Primary Contact</Label>
                    <Input
                      id="primaryContact"
                      name="primaryContact"
                      placeholder="Contact person"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Email</Label>
                    <Input
                      id="contactEmail"
                      name="contactEmail"
                      type="email"
                      placeholder="email@example.com"
                      required
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="influence">Influence</Label>
                    <Select name="influence" defaultValue="medium" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select influence" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="interest">Interest</Label>
                    <Select name="interest" defaultValue="medium" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="communicationFrequency">Communication Frequency</Label>
                    <Select name="communicationFrequency" defaultValue="monthly" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select frequency" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="quarterly">Quarterly</SelectItem>
                        <SelectItem value="as_needed">As Needed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="stakeholder-status">Status</Label>
                    <Select name="status" defaultValue="active" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="inactive">Inactive</SelectItem>
                        <SelectItem value="prospective">Prospective</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="engagementStrategy">Engagement Strategy</Label>
                  <Textarea
                    id="engagementStrategy"
                    name="engagementStrategy"
                    placeholder="Describe the engagement approach"
                    required
                  />
                </div>
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateStakeholderDialogOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Create SWOT Item Dialog */}
      <Dialog open={createSwotDialogOpen} onOpenChange={setCreateSwotDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Create SWOT Item</DialogTitle>
            <DialogDescription>
              Add a new strength, weakness, opportunity, or threat to your SWOT analysis.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateSwotItem}>
            <div className="space-y-4">
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="swot-type">Type</Label>
                    <Select name="type" defaultValue="strength" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="strength">Strength</SelectItem>
                        <SelectItem value="weakness">Weakness</SelectItem>
                        <SelectItem value="opportunity">Opportunity</SelectItem>
                        <SelectItem value="threat">Threat</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="swot-category">Category</Label>
                    <Input
                      id="swot-category"
                      name="category"
                      placeholder="e.g., Operations, Market"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="swot-title">Title</Label>
                  <Input
                    id="swot-title"
                    name="title"
                    placeholder="Item title"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="swot-description">Description</Label>
                  <Textarea
                    id="swot-description"
                    name="description"
                    placeholder="Detailed description"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="swot-impact">Impact</Label>
                    <Select name="impact" defaultValue="medium" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select impact" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="swot-status">Status</Label>
                    <Select name="status" defaultValue="active" required>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="addressed">Addressed</SelectItem>
                        <SelectItem value="monitoring">Monitoring</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCreateSwotDialogOpen(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Internal Factor Confirmation */}
      <AlertDialog open={!!deleteInternalId} onOpenChange={() => setDeleteInternalId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Internal Factor</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this internal factor? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteInternalFactor}
              disabled={isSubmitting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete Stakeholder Confirmation */}
      <AlertDialog open={!!deleteStakeholderId} onOpenChange={() => setDeleteStakeholderId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Stakeholder</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this stakeholder? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteStakeholder}
              disabled={isSubmitting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Delete SWOT Item Confirmation */}
      <AlertDialog open={!!deleteSwotId} onOpenChange={() => setDeleteSwotId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete SWOT Item</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this SWOT item? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteSwotItem}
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

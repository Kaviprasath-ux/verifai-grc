"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Layers,
  FileText,
  History,
  Shield,
  Lock,
  Globe,
  Building,
  AlertTriangle,
  Eye,
  Edit,
  CheckCircle2,
  Clock,
  XCircle,
  ArrowRight,
  ChevronRight,
  Users,
  Calendar,
  Settings,
  FileCheck,
  ShieldCheck,
  ShieldAlert,
  Database,
  CircleMinus,
  Circle,
  CirclePlus,
  Scale,
  Trash2,
  Loader2,
} from "lucide-react";
import {
  classificationSchemes as initialClassificationSchemes,
  classificationPolicies,
  classificationActivities,
  getClassificationStats,
  assets,
  ClassificationScheme,
  ClassificationLevel,
  ClassificationPolicy,
  ClassificationActivity,
} from "@/lib/dummy-data";

// Status badge for policies
function PolicyStatusBadge({ status }: { status: ClassificationPolicy["status"] }) {
  const config = {
    Active: { className: "bg-green-100 text-green-800", icon: CheckCircle2 },
    Draft: { className: "bg-gray-100 text-gray-800", icon: FileText },
    "Under Review": { className: "bg-yellow-100 text-yellow-800", icon: Clock },
    Archived: { className: "bg-red-100 text-red-800", icon: XCircle },
  };
  const { className, icon: Icon } = config[status];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {status}
    </Badge>
  );
}

// Scheme status badge
function SchemeStatusBadge({ status }: { status: ClassificationScheme["status"] }) {
  const config = {
    Active: "bg-green-100 text-green-800",
    Draft: "bg-yellow-100 text-yellow-800",
    Archived: "bg-gray-100 text-gray-800",
  };
  return (
    <Badge variant="outline" className={config[status]}>
      {status}
    </Badge>
  );
}

// Scheme type badge
function SchemeTypeBadge({ type }: { type: ClassificationScheme["type"] }) {
  const config = {
    Data: { className: "bg-blue-100 text-blue-800", icon: Database },
    Asset: { className: "bg-purple-100 text-purple-800", icon: Shield },
    Information: { className: "bg-cyan-100 text-cyan-800", icon: FileText },
    Custom: { className: "bg-gray-100 text-gray-800", icon: Settings },
  };
  const { className, icon: Icon } = config[type];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {type}
    </Badge>
  );
}

// Action badge for activities
function ActionBadge({ action }: { action: ClassificationActivity["action"] }) {
  const config = {
    Classified: { className: "bg-green-100 text-green-800", icon: Plus },
    Reclassified: { className: "bg-blue-100 text-blue-800", icon: ArrowRight },
    Reviewed: { className: "bg-gray-100 text-gray-800", icon: Eye },
    Declassified: { className: "bg-yellow-100 text-yellow-800", icon: CircleMinus },
  };
  const { className, icon: Icon } = config[action];
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {action}
    </Badge>
  );
}

// Level badge with color
function LevelBadge({ level, color }: { level: string; color: string }) {
  const colorMap: Record<string, string> = {
    green: "bg-green-100 text-green-800 border-green-300",
    blue: "bg-blue-100 text-blue-800 border-blue-300",
    yellow: "bg-yellow-100 text-yellow-800 border-yellow-300",
    orange: "bg-orange-100 text-orange-800 border-orange-300",
    red: "bg-red-100 text-red-800 border-red-300",
    gray: "bg-gray-100 text-gray-800 border-gray-300",
  };
  return (
    <Badge variant="outline" className={colorMap[color] || colorMap.gray}>
      {level}
    </Badge>
  );
}

// Get icon component for level
function getLevelIcon(iconName: string) {
  const icons: Record<string, typeof Globe> = {
    Globe: Globe,
    Building: Building,
    Lock: Lock,
    ShieldAlert: ShieldAlert,
    CircleMinus: CircleMinus,
    Circle: Circle,
    CirclePlus: CirclePlus,
    AlertTriangle: AlertTriangle,
    FileText: FileText,
    Eye: Eye,
    Scale: Scale,
  };
  return icons[iconName] || Shield;
}

// Format date
function formatDate(dateStr: string | null): string {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// Format datetime
function formatDateTime(dateStr: string): string {
  return new Date(dateStr).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Classification Level Card
function LevelCard({ level, onClick }: { level: ClassificationLevel; onClick: () => void }) {
  const Icon = getLevelIcon(level.icon);
  const colorMap: Record<string, { bg: string; border: string; text: string }> = {
    green: { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
    blue: { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
    yellow: { bg: "bg-yellow-50", border: "border-yellow-200", text: "text-yellow-700" },
    orange: { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
    red: { bg: "bg-red-50", border: "border-red-200", text: "text-red-700" },
    gray: { bg: "bg-gray-50", border: "border-gray-200", text: "text-gray-700" },
  };
  const colors = colorMap[level.color] || colorMap.gray;

  return (
    <div
      className={`p-4 rounded-lg border-2 ${colors.border} ${colors.bg} cursor-pointer hover:shadow-md transition-shadow`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-full ${colors.bg} ${colors.text}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <h4 className={`font-semibold ${colors.text}`}>Level {level.level}: {level.name}</h4>
          </div>
        </div>
        <ChevronRight className="h-4 w-4 text-muted-foreground" />
      </div>
      <p className="text-sm text-muted-foreground mb-3">{level.description}</p>
      <div className="flex flex-wrap gap-2 text-xs">
        {level.encryptionRequired && (
          <Badge variant="secondary" className="text-xs">
            <Lock className="mr-1 h-3 w-3" />
            Encryption
          </Badge>
        )}
        {level.dlpEnabled && (
          <Badge variant="secondary" className="text-xs">
            <ShieldCheck className="mr-1 h-3 w-3" />
            DLP
          </Badge>
        )}
      </div>
    </div>
  );
}

// Scheme Card
function SchemeCard({
  scheme,
  onViewDetails,
  onEdit,
  onDelete,
}: {
  scheme: ClassificationScheme;
  onViewDetails: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{scheme.name}</CardTitle>
            <CardDescription>{scheme.description}</CardDescription>
          </div>
          <div className="flex flex-col gap-1 items-end">
            <SchemeStatusBadge status={scheme.status} />
            <SchemeTypeBadge type={scheme.type} />
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label className="text-muted-foreground text-xs">Classification Levels</Label>
          <div className="flex gap-2 flex-wrap">
            {scheme.levels.length > 0 ? (
              scheme.levels.map((level) => (
                <LevelBadge key={level.id} level={level.name} color={level.color} />
              ))
            ) : (
              <span className="text-sm text-muted-foreground">No levels defined</span>
            )}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <Label className="text-muted-foreground text-xs">Owner</Label>
            <p>{scheme.owner}</p>
          </div>
          <div>
            <Label className="text-muted-foreground text-xs">Next Review</Label>
            <p>{formatDate(scheme.nextReviewDate)}</p>
          </div>
        </div>
        <div>
          <Label className="text-muted-foreground text-xs">Applicable To</Label>
          <div className="flex flex-wrap gap-1 mt-1">
            {scheme.applicableTo.map((item) => (
              <Badge key={item} variant="secondary" className="text-xs">
                {item}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-3 border-t flex gap-2">
        <Button variant="outline" className="flex-1" onClick={onViewDetails}>
          <Eye className="mr-2 h-4 w-4" />
          View
        </Button>
        <Button variant="outline" size="icon" onClick={onEdit}>
          <Edit className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="icon" onClick={onDelete}>
          <Trash2 className="h-4 w-4" />
        </Button>
      </CardFooter>
    </Card>
  );
}

export default function AssetClassificationPage() {
  const stats = getClassificationStats();

  // State management
  const [classificationSchemes, setClassificationSchemes] = useState<ClassificationScheme[]>(initialClassificationSchemes);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedScheme, setSelectedScheme] = useState<ClassificationScheme | null>(null);
  const [showSchemeDialog, setShowSchemeDialog] = useState(false);
  const [selectedLevel, setSelectedLevel] = useState<ClassificationLevel | null>(null);
  const [showLevelDialog, setShowLevelDialog] = useState(false);
  const [selectedPolicy, setSelectedPolicy] = useState<ClassificationPolicy | null>(null);
  const [showPolicyDialog, setShowPolicyDialog] = useState(false);

  // Create/Edit dialog state
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [editingScheme, setEditingScheme] = useState<ClassificationScheme | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Delete confirmation state
  const [schemeToDelete, setSchemeToDelete] = useState<ClassificationScheme | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "Data" as ClassificationScheme["type"],
    status: "Draft" as ClassificationScheme["status"],
    applicableTo: [] as string[],
    owner: "",
  });

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      type: "Data",
      status: "Draft",
      applicableTo: [],
      owner: "",
    });
    setEditingScheme(null);
  };

  // Open create dialog
  const handleCreate = () => {
    resetForm();
    setShowCreateDialog(true);
  };

  // Open edit dialog
  const handleEdit = (scheme: ClassificationScheme) => {
    setEditingScheme(scheme);
    setFormData({
      name: scheme.name,
      description: scheme.description,
      type: scheme.type,
      status: scheme.status,
      applicableTo: scheme.applicableTo,
      owner: scheme.owner,
    });
    setShowCreateDialog(true);
  };

  // Handle form submit (Create/Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      if (editingScheme) {
        // Update existing scheme
        const updatedScheme: ClassificationScheme = {
          ...editingScheme,
          ...formData,
          updatedAt: new Date().toISOString(),
        };

        setClassificationSchemes(prev =>
          prev.map(scheme => scheme.id === editingScheme.id ? updatedScheme : scheme)
        );

        toast.success("Classification scheme updated successfully");
      } else {
        // Create new scheme
        const newScheme: ClassificationScheme = {
          id: `cs-${Date.now()}`,
          ...formData,
          levels: [], // Start with empty levels, can be added later
          lastReviewDate: new Date().toISOString(),
          nextReviewDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(), // 1 year from now
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        setClassificationSchemes(prev => [...prev, newScheme]);
        toast.success("Classification scheme created successfully");
      }

      setShowCreateDialog(false);
      resetForm();
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle delete
  const handleDeleteClick = (scheme: ClassificationScheme) => {
    setSchemeToDelete(scheme);
    setShowDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    if (!schemeToDelete) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setClassificationSchemes(prev =>
        prev.filter(scheme => scheme.id !== schemeToDelete.id)
      );

      toast.success("Classification scheme deleted successfully");
      setShowDeleteDialog(false);
      setSchemeToDelete(null);
    } catch (error) {
      toast.error("Failed to delete classification scheme");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter policies
  const filteredPolicies = classificationPolicies.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter activities
  const filteredActivities = classificationActivities.filter((a) =>
    a.assetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.performedBy.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate distribution percentages
  const totalClassified = Object.values(stats.assetClassificationDistribution).reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Asset Classification"
        description="Define and manage classification schemes, levels, and policies"
      >
        <Button onClick={handleCreate}>
          <Plus className="mr-2 h-4 w-4" />
          Create Scheme
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Classification Schemes</CardTitle>
            <Layers className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalSchemes}</div>
            <p className="text-xs text-muted-foreground">{stats.activeSchemes} active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Policies</CardTitle>
            <FileCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalPolicies}</div>
            <p className="text-xs text-muted-foreground">
              {stats.activePolicies} active, {stats.policiesUnderReview} under review
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Exceptions</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalExceptions}</div>
            <p className="text-xs text-muted-foreground">Active policy exceptions</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Recent Activities</CardTitle>
            <History className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.recentActivities}</div>
            <p className="text-xs text-muted-foreground">Classification changes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Classified Assets</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalClassified}</div>
            <p className="text-xs text-muted-foreground">{stats.unclassifiedAssets} unclassified</p>
          </CardContent>
        </Card>
      </div>

      {/* Distribution Charts */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Data Classification Distribution</CardTitle>
            <CardDescription>Assets by classification level</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(stats.assetClassificationDistribution).map(([level, count]) => {
              const percentage = totalClassified > 0 ? (count / totalClassified) * 100 : 0;
              const colorMap: Record<string, string> = {
                Public: "bg-green-500",
                Internal: "bg-blue-500",
                Confidential: "bg-orange-500",
                Restricted: "bg-red-500",
              };
              return (
                <div key={level} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded ${colorMap[level]}`} />
                      {level}
                    </span>
                    <span className="text-muted-foreground">{count} assets ({percentage.toFixed(0)}%)</span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              );
            })}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Asset Criticality Distribution</CardTitle>
            <CardDescription>Assets by criticality level</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {Object.entries(stats.assetCriticalityDistribution).map(([level, count]) => {
              const percentage = totalClassified > 0 ? (count / totalClassified) * 100 : 0;
              const colorMap: Record<string, string> = {
                Low: "bg-green-500",
                Medium: "bg-yellow-500",
                High: "bg-orange-500",
                Critical: "bg-red-500",
              };
              return (
                <div key={level} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded ${colorMap[level]}`} />
                      {level}
                    </span>
                    <span className="text-muted-foreground">{count} assets ({percentage.toFixed(0)}%)</span>
                  </div>
                  <Progress value={percentage} className="h-2" />
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="schemes" className="space-y-4">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="schemes">
              <Layers className="mr-2 h-4 w-4" />
              Schemes ({classificationSchemes.length})
            </TabsTrigger>
            <TabsTrigger value="policies">
              <FileText className="mr-2 h-4 w-4" />
              Policies ({classificationPolicies.length})
            </TabsTrigger>
            <TabsTrigger value="activities">
              <History className="mr-2 h-4 w-4" />
              Activities ({classificationActivities.length})
            </TabsTrigger>
          </TabsList>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Schemes Tab */}
        <TabsContent value="schemes" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {classificationSchemes.map((scheme) => (
              <SchemeCard
                key={scheme.id}
                scheme={scheme}
                onViewDetails={() => {
                  setSelectedScheme(scheme);
                  setShowSchemeDialog(true);
                }}
                onEdit={() => handleEdit(scheme)}
                onDelete={() => handleDeleteClick(scheme)}
              />
            ))}
          </div>
        </TabsContent>

        {/* Policies Tab */}
        <TabsContent value="policies" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Classification Policies</CardTitle>
                  <CardDescription>Organizational policies governing classification and handling</CardDescription>
                </div>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Policy
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Policy Name</TableHead>
                    <TableHead>Scheme</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Version</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead>Effective Date</TableHead>
                    <TableHead>Review Date</TableHead>
                    <TableHead>Exceptions</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPolicies.map((policy) => (
                    <TableRow key={policy.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{policy.name}</div>
                          <div className="text-xs text-muted-foreground">{policy.description}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{policy.schemeName}</Badge>
                      </TableCell>
                      <TableCell>
                        <PolicyStatusBadge status={policy.status} />
                      </TableCell>
                      <TableCell className="font-mono text-sm">{policy.version}</TableCell>
                      <TableCell>{policy.owner}</TableCell>
                      <TableCell className="text-sm">{formatDate(policy.effectiveDate)}</TableCell>
                      <TableCell className="text-sm">{formatDate(policy.reviewDate)}</TableCell>
                      <TableCell>
                        {policy.exceptions > 0 ? (
                          <Badge variant="outline" className="bg-yellow-50 text-yellow-700">
                            {policy.exceptions}
                          </Badge>
                        ) : (
                          <span className="text-muted-foreground">-</span>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedPolicy(policy);
                              setShowPolicyDialog(true);
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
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

        {/* Activities Tab */}
        <TabsContent value="activities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Classification Activities</CardTitle>
              <CardDescription>Recent classification changes and reviews</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Asset</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Classification Change</TableHead>
                    <TableHead>Performed By</TableHead>
                    <TableHead>Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredActivities.map((activity) => (
                    <TableRow key={activity.id}>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDateTime(activity.timestamp)}
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{activity.assetName}</div>
                        <div className="text-xs text-muted-foreground font-mono">{activity.assetId}</div>
                      </TableCell>
                      <TableCell>
                        <ActionBadge action={activity.action} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {activity.previousLevel ? (
                            <>
                              <LevelBadge
                                level={activity.previousLevel}
                                color={
                                  activity.previousLevel === "Restricted" ? "red" :
                                  activity.previousLevel === "Confidential" ? "orange" :
                                  activity.previousLevel === "Internal" ? "blue" : "green"
                                }
                              />
                              <ArrowRight className="h-3 w-3 text-muted-foreground" />
                            </>
                          ) : null}
                          <LevelBadge
                            level={activity.newLevel}
                            color={
                              activity.newLevel === "Restricted" ? "red" :
                              activity.newLevel === "Confidential" ? "orange" :
                              activity.newLevel === "Internal" ? "blue" : "green"
                            }
                          />
                        </div>
                      </TableCell>
                      <TableCell>{activity.performedBy}</TableCell>
                      <TableCell className="max-w-xs">
                        <p className="text-sm text-muted-foreground truncate" title={activity.reason}>
                          {activity.reason}
                        </p>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Scheme Detail Dialog */}
      <Dialog open={showSchemeDialog} onOpenChange={setShowSchemeDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Classification Scheme Details</DialogTitle>
            <DialogDescription>View scheme configuration and classification levels</DialogDescription>
          </DialogHeader>
          {selectedScheme ? (
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{selectedScheme.name}</h3>
                      <p className="text-muted-foreground">{selectedScheme.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <SchemeStatusBadge status={selectedScheme.status} />
                      <SchemeTypeBadge type={selectedScheme.type} />
                    </div>
                  </div>
                </div>

                {/* Metadata */}
                <div className="grid grid-cols-4 gap-4 text-sm">
                  <div>
                    <Label className="text-muted-foreground">Owner</Label>
                    <p>{selectedScheme.owner}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Last Review</Label>
                    <p>{formatDate(selectedScheme.lastReviewDate)}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Next Review</Label>
                    <p>{formatDate(selectedScheme.nextReviewDate)}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Levels</Label>
                    <p>{selectedScheme.levels.length} levels defined</p>
                  </div>
                </div>

                {/* Applicable To */}
                <div>
                  <Label className="text-muted-foreground">Applicable To</Label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedScheme.applicableTo.map((item) => (
                      <Badge key={item} variant="secondary">
                        {item}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Classification Levels */}
                <div>
                  <Label className="text-muted-foreground mb-3 block">Classification Levels</Label>
                  <div className="grid gap-3">
                    {selectedScheme.levels.map((level) => (
                      <LevelCard
                        key={level.id}
                        level={level}
                        onClick={() => {
                          setSelectedLevel(level);
                          setShowLevelDialog(true);
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </ScrollArea>
          ) : null}
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowSchemeDialog(false)}>
              Close
            </Button>
            <Button onClick={() => {
              if (selectedScheme) {
                handleEdit(selectedScheme);
                setShowSchemeDialog(false);
              }
            }}>
              <Edit className="mr-2 h-4 w-4" />
              Edit Scheme
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Level Detail Dialog */}
      <Dialog open={showLevelDialog} onOpenChange={setShowLevelDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Classification Level Details</DialogTitle>
            <DialogDescription>View handling requirements and access controls</DialogDescription>
          </DialogHeader>
          {selectedLevel ? (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center gap-4">
                {(() => {
                  const Icon = getLevelIcon(selectedLevel.icon);
                  const colorMap: Record<string, string> = {
                    green: "bg-green-100 text-green-700",
                    blue: "bg-blue-100 text-blue-700",
                    yellow: "bg-yellow-100 text-yellow-700",
                    orange: "bg-orange-100 text-orange-700",
                    red: "bg-red-100 text-red-700",
                    gray: "bg-gray-100 text-gray-700",
                  };
                  return (
                    <div className={`p-3 rounded-lg ${colorMap[selectedLevel.color]}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                  );
                })()}
                <div>
                  <h3 className="text-lg font-semibold">Level {selectedLevel.level}: {selectedLevel.name}</h3>
                  <p className="text-muted-foreground">{selectedLevel.description}</p>
                </div>
              </div>

              {/* Requirements */}
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-muted-foreground">Handling Requirements</Label>
                  <ul className="mt-2 space-y-1">
                    {selectedLevel.handlingRequirements.map((req, idx) => (
                      <li key={idx} className="text-sm flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <Label className="text-muted-foreground">Access Controls</Label>
                  <ul className="mt-2 space-y-1">
                    {selectedLevel.accessControls.map((ctrl, idx) => (
                      <li key={idx} className="text-sm flex items-start gap-2">
                        <Shield className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        {ctrl}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technical Controls */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Retention Period</Label>
                  <p>{selectedLevel.retentionPeriod}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Disposal Method</Label>
                  <p>{selectedLevel.disposalMethod}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Encryption Required</Label>
                  <p>{selectedLevel.encryptionRequired ? "Yes" : "No"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">DLP Enabled</Label>
                  <p>{selectedLevel.dlpEnabled ? "Yes" : "No"}</p>
                </div>
              </div>

              {/* Examples */}
              <div>
                <Label className="text-muted-foreground">Examples</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedLevel.examples.map((example) => (
                    <Badge key={example} variant="secondary">
                      {example}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLevelDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Policy Detail Dialog */}
      <Dialog open={showPolicyDialog} onOpenChange={setShowPolicyDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Policy Details</DialogTitle>
            <DialogDescription>View policy configuration and scope</DialogDescription>
          </DialogHeader>
          {selectedPolicy ? (
            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedPolicy.name}</h3>
                    <p className="text-muted-foreground">{selectedPolicy.description}</p>
                  </div>
                  <PolicyStatusBadge status={selectedPolicy.status} />
                </div>
              </div>

              {/* Metadata */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label className="text-muted-foreground">Version</Label>
                  <p className="font-mono">{selectedPolicy.version}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Classification Scheme</Label>
                  <p>{selectedPolicy.schemeName}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Owner</Label>
                  <p>{selectedPolicy.owner}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Approved By</Label>
                  <p>{selectedPolicy.approvedBy || "-"}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Effective Date</Label>
                  <p>{formatDate(selectedPolicy.effectiveDate)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Review Date</Label>
                  <p>{formatDate(selectedPolicy.reviewDate)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Approval Date</Label>
                  <p>{formatDate(selectedPolicy.approvalDate)}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Exceptions</Label>
                  <p>{selectedPolicy.exceptions > 0 ? `${selectedPolicy.exceptions} active` : "None"}</p>
                </div>
              </div>

              {/* Scope */}
              <div>
                <Label className="text-muted-foreground">Scope</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {selectedPolicy.scope.map((item) => (
                    <Badge key={item} variant="secondary">
                      <Users className="mr-1 h-3 w-3" />
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Timestamps */}
              <div className="text-xs text-muted-foreground border-t pt-4">
                <div className="flex justify-between">
                  <span>Created: {formatDate(selectedPolicy.createdAt)}</span>
                  <span>Last Updated: {formatDate(selectedPolicy.updatedAt)}</span>
                </div>
              </div>
            </div>
          ) : null}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowPolicyDialog(false)}>
              Close
            </Button>
            <Button>
              <Edit className="mr-2 h-4 w-4" />
              Edit Policy
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create/Edit Classification Scheme Dialog */}
      <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingScheme ? "Edit" : "Create"} Classification Scheme</DialogTitle>
            <DialogDescription>
              {editingScheme
                ? "Update the classification scheme details below."
                : "Define a new classification scheme for your organization."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="grid gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Scheme Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Data Classification Scheme"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Input
                    id="description"
                    placeholder="Brief description of this classification scheme"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Type *</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(value) => setFormData({ ...formData, type: value as ClassificationScheme["type"] })}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger id="type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Data">Data</SelectItem>
                        <SelectItem value="Asset">Asset</SelectItem>
                        <SelectItem value="Information">Information</SelectItem>
                        <SelectItem value="Custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="status">Status *</Label>
                    <Select
                      value={formData.status}
                      onValueChange={(value) => setFormData({ ...formData, status: value as ClassificationScheme["status"] })}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger id="status">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Draft">Draft</SelectItem>
                        <SelectItem value="Archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="owner">Owner *</Label>
                  <Input
                    id="owner"
                    placeholder="e.g., John Smith"
                    value={formData.owner}
                    onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="applicableTo">Applicable To *</Label>
                  <Input
                    id="applicableTo"
                    placeholder="Enter comma-separated values (e.g., Data, Documents, Databases)"
                    value={formData.applicableTo.join(", ")}
                    onChange={(e) => setFormData({
                      ...formData,
                      applicableTo: e.target.value.split(",").map(s => s.trim()).filter(Boolean)
                    })}
                    required
                    disabled={isSubmitting}
                  />
                  <p className="text-xs text-muted-foreground">
                    Separate multiple items with commas
                  </p>
                </div>
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setShowCreateDialog(false);
                  resetForm();
                }}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    {editingScheme ? "Updating..." : "Creating..."}
                  </>
                ) : (
                  <>
                    {editingScheme ? "Update Scheme" : "Create Scheme"}
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the classification scheme "{schemeToDelete?.name}".
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              disabled={isSubmitting}
              className="bg-red-600 hover:bg-red-700"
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

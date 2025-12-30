"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Database,
  FolderTree,
  Shield,
  Server,
  AlertTriangle,
  Bug,
  Building2,
  MapPin,
  TrendingUp,
  TrendingDown,
  Lock,
  Eye,
  Pencil,
  Users,
  Mail,
  Globe,
  Clock,
  Loader2,
  Trash2,
} from "lucide-react";
import {
  riskCategories,
  controlCategories,
  assetTypes,
  threats,
  vulnerabilities,
  departments,
  locations,
  impactLevels,
  likelihoodLevels,
  dataClassifications,
  threatCategories,
  vulnerabilityCategories,
  getMasterDataStats,
  type RiskCategory,
  type ControlCategory,
  type AssetType,
  type Threat,
  type Vulnerability,
  type Department,
  type Location,
  type ImpactLevel,
  type LikelihoodLevel,
  type DataClassification,
} from "@/lib/dummy-data";

// Status badge component
function StatusBadge({ status }: { status: "Active" | "Inactive" }) {
  return (
    <Badge
      variant="outline"
      className={
        status === "Active"
          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
          : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
      }
    >
      {status}
    </Badge>
  );
}

// Severity badge component
function SeverityBadge({ severity }: { severity: string }) {
  const styles: Record<string, string> = {
    Critical: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
    High: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300",
    Medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300",
    Low: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
    Informational: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  };
  return (
    <Badge variant="outline" className={styles[severity] || styles.Low}>
      {severity}
    </Badge>
  );
}

// Likelihood badge component
function LikelihoodBadge({ likelihood }: { likelihood: string }) {
  const styles: Record<string, string> = {
    "Almost Certain": "bg-red-100 text-red-800",
    Likely: "bg-orange-100 text-orange-800",
    Possible: "bg-yellow-100 text-yellow-800",
    Unlikely: "bg-blue-100 text-blue-800",
    Rare: "bg-green-100 text-green-800",
  };
  return (
    <Badge variant="outline" className={styles[likelihood] || "bg-gray-100 text-gray-800"}>
      {likelihood}
    </Badge>
  );
}

// Control type badge component
function ControlTypeBadge({ type }: { type: "Preventive" | "Detective" | "Corrective" }) {
  const styles = {
    Preventive: "bg-blue-100 text-blue-800",
    Detective: "bg-purple-100 text-purple-800",
    Corrective: "bg-orange-100 text-orange-800",
  };
  return (
    <Badge variant="outline" className={styles[type]}>
      {type}
    </Badge>
  );
}

// Asset category badge component
function AssetCategoryBadge({ category }: { category: string }) {
  const styles: Record<string, string> = {
    Hardware: "bg-blue-100 text-blue-800",
    Software: "bg-purple-100 text-purple-800",
    Data: "bg-orange-100 text-orange-800",
    People: "bg-green-100 text-green-800",
    Services: "bg-cyan-100 text-cyan-800",
    Facilities: "bg-pink-100 text-pink-800",
  };
  return (
    <Badge variant="outline" className={styles[category] || "bg-gray-100 text-gray-800"}>
      {category}
    </Badge>
  );
}

// Location type badge component
function LocationTypeBadge({ type }: { type: string }) {
  const styles: Record<string, string> = {
    Headquarters: "bg-purple-100 text-purple-800",
    Office: "bg-blue-100 text-blue-800",
    "Data Center": "bg-orange-100 text-orange-800",
    Warehouse: "bg-green-100 text-green-800",
    Remote: "bg-gray-100 text-gray-800",
  };
  return (
    <Badge variant="outline" className={styles[type] || "bg-gray-100 text-gray-800"}>
      {type}
    </Badge>
  );
}

// Data classification badge component
function ClassificationBadge({ level, name }: { level: number; name: string }) {
  const styles: Record<number, string> = {
    1: "bg-green-100 text-green-800",
    2: "bg-blue-100 text-blue-800",
    3: "bg-orange-100 text-orange-800",
    4: "bg-red-100 text-red-800",
  };
  return (
    <Badge variant="outline" className={styles[level] || "bg-gray-100 text-gray-800"}>
      {name}
    </Badge>
  );
}

// Form data type
type FormData = {
  type: string;
  code: string;
  name: string;
  description: string;
  status: "Active" | "Inactive";
  // Additional fields based on type
  category?: string;
  level?: number;
  parentId?: string;
  type2?: string; // For control type
  severity?: string;
  cvssScore?: string;
  headName?: string;
  headEmail?: string;
  location?: string;
  locationType?: string;
  address?: string;
  city?: string;
  country?: string;
  timezone?: string;
  source?: string;
  likelihood?: string;
};

export default function MasterDataPage() {
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("risk-categories");
  const [selectedItem, setSelectedItem] = useState<unknown>(null);
  const [detailType, setDetailType] = useState<string>("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [itemToDelete, setItemToDelete] = useState<{ id: string; name: string; type: string } | null>(null);

  // State management for all master data
  const [localRiskCategories, setLocalRiskCategories] = useState(riskCategories);
  const [localControlCategories, setLocalControlCategories] = useState(controlCategories);
  const [localAssetTypes, setLocalAssetTypes] = useState(assetTypes);
  const [localThreats, setLocalThreats] = useState(threats);
  const [localVulnerabilities, setLocalVulnerabilities] = useState(vulnerabilities);
  const [localDepartments, setLocalDepartments] = useState(departments);
  const [localLocations, setLocalLocations] = useState(locations);

  // Form state
  const [formData, setFormData] = useState<FormData>({
    type: "",
    code: "",
    name: "",
    description: "",
    status: "Active",
  });

  const stats = getMasterDataStats();

  // Reset form data
  const resetForm = () => {
    setFormData({
      type: "",
      code: "",
      name: "",
      description: "",
      status: "Active",
    });
  };

  // Open add dialog
  const openAddDialog = () => {
    resetForm();
    setFormData((prev) => ({ ...prev, type: activeTab }));
    setIsAddDialogOpen(true);
  };

  // Open edit dialog
  const openEditDialog = (item: any, type: string) => {
    setFormData({
      type,
      code: item.code || "",
      name: item.name || "",
      description: item.description || "",
      status: item.status || "Active",
      category: item.category || "",
      level: item.level || 1,
      type2: item.type || "",
      severity: item.severity || "",
      cvssScore: item.cvssScore?.toString() || "",
      headName: item.headName || "",
      headEmail: item.headEmail || "",
      location: item.location || "",
      locationType: item.type || "",
      address: item.address || "",
      city: item.city || "",
      country: item.country || "",
      timezone: item.timezone || "",
      source: item.source || "",
      likelihood: item.likelihood || "",
    });
    setSelectedItem(item);
    setDetailType(type);
    setIsEditDialogOpen(true);
  };

  // Handle create
  const handleCreate = async () => {
    if (!formData.name || !formData.code) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newItem = {
        id: `new-${Date.now()}`,
        code: formData.code,
        name: formData.name,
        description: formData.description,
        status: formData.status,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      // Add to appropriate state based on type
      switch (formData.type) {
        case "risk-categories":
          setLocalRiskCategories([
            ...localRiskCategories,
            { ...newItem, level: formData.level || 1, riskCount: 0 } as RiskCategory,
          ]);
          break;
        case "control-categories":
          setLocalControlCategories([
            ...localControlCategories,
            {
              ...newItem,
              type: (formData.type2 as "Preventive" | "Detective" | "Corrective") || "Preventive",
              controlCount: 0,
            } as ControlCategory,
          ]);
          break;
        case "asset-types":
          setLocalAssetTypes([
            ...localAssetTypes,
            { ...newItem, category: formData.category || "Hardware", assetCount: 0 } as AssetType,
          ]);
          break;
        case "threats":
          setLocalThreats([
            ...localThreats,
            {
              ...newItem,
              threatId: formData.code,
              category: formData.category || "Cyber Security",
              source: (formData.source as "External" | "Internal" | "Environmental") || "External",
              likelihood: formData.likelihood || "Possible",
              mitigatingControls: 0,
            } as Threat,
          ]);
          break;
        case "vulnerabilities":
          setLocalVulnerabilities([
            ...localVulnerabilities,
            {
              ...newItem,
              vulnId: formData.code,
              category: formData.category || "Software",
              severity: formData.severity || "Medium",
              cvssScore: formData.cvssScore ? parseFloat(formData.cvssScore) : null,
              affectedAssets: 0,
            } as Vulnerability,
          ]);
          break;
        case "departments":
          setLocalDepartments([
            ...localDepartments,
            {
              ...newItem,
              headName: formData.headName || "",
              headEmail: formData.headEmail || "",
              location: formData.location || "",
              employeeCount: 0,
            } as Department,
          ]);
          break;
        case "locations":
          setLocalLocations([
            ...localLocations,
            {
              ...newItem,
              type: formData.locationType || "Office",
              address: formData.address || "",
              city: formData.city || "",
              country: formData.country || "",
              timezone: formData.timezone || "",
              employeeCount: 0,
            } as Location,
          ]);
          break;
      }

      toast.success("Item created successfully");
      setIsAddDialogOpen(false);
      resetForm();
    } catch (error) {
      toast.error("Failed to create item");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle update
  const handleUpdate = async () => {
    if (!formData.name || !formData.code) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      const itemId = (selectedItem as any).id;

      // Update appropriate state based on type
      switch (formData.type) {
        case "risk-category":
          setLocalRiskCategories(
            localRiskCategories.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    code: formData.code,
                    name: formData.name,
                    description: formData.description,
                    status: formData.status,
                    level: formData.level || item.level,
                    updatedAt: new Date().toISOString(),
                  }
                : item
            )
          );
          break;
        case "control-category":
          setLocalControlCategories(
            localControlCategories.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    code: formData.code,
                    name: formData.name,
                    description: formData.description,
                    status: formData.status,
                    type: (formData.type2 as any) || item.type,
                    updatedAt: new Date().toISOString(),
                  }
                : item
            )
          );
          break;
        case "asset-type":
          setLocalAssetTypes(
            localAssetTypes.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    code: formData.code,
                    name: formData.name,
                    description: formData.description,
                    status: formData.status,
                    category: formData.category || item.category,
                    updatedAt: new Date().toISOString(),
                  }
                : item
            )
          );
          break;
        case "threat":
          setLocalThreats(
            localThreats.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    threatId: formData.code,
                    name: formData.name,
                    description: formData.description,
                    status: formData.status,
                    category: formData.category || item.category,
                    source: (formData.source as any) || item.source,
                    likelihood: formData.likelihood || item.likelihood,
                    updatedAt: new Date().toISOString(),
                  }
                : item
            )
          );
          break;
        case "vulnerability":
          setLocalVulnerabilities(
            localVulnerabilities.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    vulnId: formData.code,
                    name: formData.name,
                    description: formData.description,
                    status: formData.status,
                    category: formData.category || item.category,
                    severity: formData.severity || item.severity,
                    cvssScore: formData.cvssScore ? parseFloat(formData.cvssScore) : item.cvssScore,
                    updatedAt: new Date().toISOString(),
                  }
                : item
            )
          );
          break;
        case "department":
          setLocalDepartments(
            localDepartments.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    code: formData.code,
                    name: formData.name,
                    description: formData.description,
                    status: formData.status,
                    headName: formData.headName || item.headName,
                    headEmail: formData.headEmail || item.headEmail,
                    location: formData.location || item.location,
                    updatedAt: new Date().toISOString(),
                  }
                : item
            )
          );
          break;
        case "location":
          setLocalLocations(
            localLocations.map((item) =>
              item.id === itemId
                ? {
                    ...item,
                    code: formData.code,
                    name: formData.name,
                    type: formData.locationType || item.type,
                    address: formData.address || item.address,
                    city: formData.city || item.city,
                    country: formData.country || item.country,
                    timezone: formData.timezone || item.timezone,
                    status: formData.status,
                    updatedAt: new Date().toISOString(),
                  }
                : item
            )
          );
          break;
      }

      toast.success("Item updated successfully");
      setIsEditDialogOpen(false);
      resetForm();
      setSelectedItem(null);
      setDetailType("");
    } catch (error) {
      toast.error("Failed to update item");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Open delete dialog
  const openDeleteDialog = (id: string, name: string, type: string) => {
    setItemToDelete({ id, name, type });
    setIsDeleteDialogOpen(true);
  };

  // Handle delete
  const handleDelete = async () => {
    if (!itemToDelete) return;

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      // Remove from appropriate state based on type
      switch (itemToDelete.type) {
        case "risk-category":
          setLocalRiskCategories(localRiskCategories.filter((item) => item.id !== itemToDelete.id));
          break;
        case "control-category":
          setLocalControlCategories(localControlCategories.filter((item) => item.id !== itemToDelete.id));
          break;
        case "asset-type":
          setLocalAssetTypes(localAssetTypes.filter((item) => item.id !== itemToDelete.id));
          break;
        case "threat":
          setLocalThreats(localThreats.filter((item) => item.id !== itemToDelete.id));
          break;
        case "vulnerability":
          setLocalVulnerabilities(localVulnerabilities.filter((item) => item.id !== itemToDelete.id));
          break;
        case "department":
          setLocalDepartments(localDepartments.filter((item) => item.id !== itemToDelete.id));
          break;
        case "location":
          setLocalLocations(localLocations.filter((item) => item.id !== itemToDelete.id));
          break;
      }

      toast.success("Item deleted successfully");
      setIsDeleteDialogOpen(false);
      setItemToDelete(null);
    } catch (error) {
      toast.error("Failed to delete item");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter function for each data type
  const filterBySearch = <T extends { name: string; description?: string; code?: string }>(
    items: T[]
  ): T[] => {
    if (!search) return items;
    const searchLower = search.toLowerCase();
    return items.filter(
      (item) =>
        item.name.toLowerCase().includes(searchLower) ||
        (item.description && item.description.toLowerCase().includes(searchLower)) ||
        (item.code && item.code.toLowerCase().includes(searchLower))
    );
  };

  const openDetail = (item: unknown, type: string) => {
    setSelectedItem(item);
    setDetailType(type);
  };

  const closeDetail = () => {
    setSelectedItem(null);
    setDetailType("");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Master Data"
        description="Manage compliance master data and reference tables"
      >
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4 lg:grid-cols-8">
        <Card>
          <CardContent className="p-4 text-center">
            <FolderTree className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-2xl font-bold">{stats.riskCategories}</p>
            <p className="text-xs text-muted-foreground">Risk Categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Shield className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-2xl font-bold">{stats.controlCategories}</p>
            <p className="text-xs text-muted-foreground">Control Categories</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Server className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-2xl font-bold">{stats.assetTypes}</p>
            <p className="text-xs text-muted-foreground">Asset Types</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <AlertTriangle className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-2xl font-bold">{stats.threats}</p>
            <p className="text-xs text-muted-foreground">Threats</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Bug className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-2xl font-bold">{stats.vulnerabilities}</p>
            <p className="text-xs text-muted-foreground">Vulnerabilities</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Building2 className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-2xl font-bold">{stats.departments}</p>
            <p className="text-xs text-muted-foreground">Departments</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <MapPin className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-2xl font-bold">{stats.locations}</p>
            <p className="text-xs text-muted-foreground">Locations</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Database className="h-5 w-5 mx-auto mb-1 text-muted-foreground" />
            <p className="text-2xl font-bold">{stats.totalItems}</p>
            <p className="text-xs text-muted-foreground">Total Items</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search master data..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="flex-wrap h-auto gap-1">
          <TabsTrigger value="risk-categories">Risk Categories</TabsTrigger>
          <TabsTrigger value="control-categories">Control Categories</TabsTrigger>
          <TabsTrigger value="asset-types">Asset Types</TabsTrigger>
          <TabsTrigger value="threats">Threats</TabsTrigger>
          <TabsTrigger value="vulnerabilities">Vulnerabilities</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="locations">Locations</TabsTrigger>
          <TabsTrigger value="risk-matrix">Risk Matrix</TabsTrigger>
          <TabsTrigger value="data-classification">Data Classification</TabsTrigger>
        </TabsList>

        {/* Risk Categories Tab */}
        <TabsContent value="risk-categories">
          <Card>
            <CardHeader>
              <CardTitle>Risk Categories</CardTitle>
              <CardDescription>Hierarchical categorization of risk types</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Risks</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterBySearch(localRiskCategories).map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-mono">{category.code}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {category.level === 2 && <span className="text-muted-foreground">└─</span>}
                          <span className="font-medium">{category.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{category.description}</TableCell>
                      <TableCell>
                        <Badge variant="outline">Level {category.level}</Badge>
                      </TableCell>
                      <TableCell>{category.riskCount}</TableCell>
                      <TableCell>
                        <StatusBadge status={category.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDetail(category, "risk-category")}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(category, "risk-category")}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(category.id, category.name, "risk-category")}
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Control Categories Tab */}
        <TabsContent value="control-categories">
          <Card>
            <CardHeader>
              <CardTitle>Control Categories</CardTitle>
              <CardDescription>Categories for organizing security controls</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Controls</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterBySearch(localControlCategories).map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-mono">{category.code}</TableCell>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell className="max-w-xs truncate">{category.description}</TableCell>
                      <TableCell>
                        <ControlTypeBadge type={category.type} />
                      </TableCell>
                      <TableCell>{category.controlCount}</TableCell>
                      <TableCell>
                        <StatusBadge status={category.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDetail(category, "control-category")}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(category, "control-category")}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(category.id, category.name, "control-category")}
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Asset Types Tab */}
        <TabsContent value="asset-types">
          <Card>
            <CardHeader>
              <CardTitle>Asset Types</CardTitle>
              <CardDescription>Classification of IT and business assets</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Assets</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterBySearch(localAssetTypes).map((assetType) => (
                    <TableRow key={assetType.id}>
                      <TableCell className="font-mono">{assetType.code}</TableCell>
                      <TableCell className="font-medium">{assetType.name}</TableCell>
                      <TableCell className="max-w-xs truncate">{assetType.description}</TableCell>
                      <TableCell>
                        <AssetCategoryBadge category={assetType.category} />
                      </TableCell>
                      <TableCell>{assetType.assetCount}</TableCell>
                      <TableCell>
                        <StatusBadge status={assetType.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDetail(assetType, "asset-type")}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(assetType, "asset-type")}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(assetType.id, assetType.name, "asset-type")}
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Threats Tab */}
        <TabsContent value="threats">
          <Card>
            <CardHeader>
              <CardTitle>Threat Library</CardTitle>
              <CardDescription>Catalog of potential threats to the organization</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Likelihood</TableHead>
                    <TableHead>Controls</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterBySearch(localThreats).map((threat) => (
                    <TableRow key={threat.id}>
                      <TableCell className="font-mono">{threat.threatId}</TableCell>
                      <TableCell className="font-medium">{threat.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{threat.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={
                            threat.source === "External"
                              ? "bg-red-100 text-red-800"
                              : threat.source === "Internal"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-blue-100 text-blue-800"
                          }
                        >
                          {threat.source}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <LikelihoodBadge likelihood={threat.likelihood} />
                      </TableCell>
                      <TableCell>{threat.mitigatingControls}</TableCell>
                      <TableCell>
                        <StatusBadge status={threat.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDetail(threat, "threat")}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(threat, "threat")}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(threat.id, threat.name, "threat")}
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Vulnerabilities Tab */}
        <TabsContent value="vulnerabilities">
          <Card>
            <CardHeader>
              <CardTitle>Vulnerability Library</CardTitle>
              <CardDescription>Catalog of known vulnerabilities and weaknesses</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>CVSS</TableHead>
                    <TableHead>Affected</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterBySearch(localVulnerabilities).map((vuln) => (
                    <TableRow key={vuln.id}>
                      <TableCell className="font-mono">{vuln.vulnId}</TableCell>
                      <TableCell className="font-medium">{vuln.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{vuln.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <SeverityBadge severity={vuln.severity} />
                      </TableCell>
                      <TableCell>
                        {vuln.cvssScore !== null ? (
                          <span
                            className={`font-medium ${
                              vuln.cvssScore >= 9
                                ? "text-red-600"
                                : vuln.cvssScore >= 7
                                ? "text-orange-600"
                                : vuln.cvssScore >= 4
                                ? "text-yellow-600"
                                : "text-green-600"
                            }`}
                          >
                            {vuln.cvssScore.toFixed(1)}
                          </span>
                        ) : (
                          "-"
                        )}
                      </TableCell>
                      <TableCell>{vuln.affectedAssets}</TableCell>
                      <TableCell>
                        <StatusBadge status={vuln.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDetail(vuln, "vulnerability")}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(vuln, "vulnerability")}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(vuln.id, vuln.name, "vulnerability")}
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Departments Tab */}
        <TabsContent value="departments">
          <Card>
            <CardHeader>
              <CardTitle>Departments</CardTitle>
              <CardDescription>Organizational departments and business units</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Head</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Employees</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterBySearch(localDepartments).map((dept) => (
                    <TableRow key={dept.id}>
                      <TableCell className="font-mono">{dept.code}</TableCell>
                      <TableCell className="font-medium">{dept.name}</TableCell>
                      <TableCell className="max-w-xs truncate">{dept.description}</TableCell>
                      <TableCell>{dept.headName}</TableCell>
                      <TableCell>{dept.location}</TableCell>
                      <TableCell>{dept.employeeCount}</TableCell>
                      <TableCell>
                        <StatusBadge status={dept.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDetail(dept, "department")}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(dept, "department")}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(dept.id, dept.name, "department")}
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Locations Tab */}
        <TabsContent value="locations">
          <Card>
            <CardHeader>
              <CardTitle>Locations</CardTitle>
              <CardDescription>Physical locations and facilities</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Country</TableHead>
                    <TableHead>Timezone</TableHead>
                    <TableHead>Employees</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-[80px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filterBySearch(localLocations).map((loc) => (
                    <TableRow key={loc.id}>
                      <TableCell className="font-mono">{loc.code}</TableCell>
                      <TableCell className="font-medium">{loc.name}</TableCell>
                      <TableCell>
                        <LocationTypeBadge type={loc.type} />
                      </TableCell>
                      <TableCell>{loc.city}</TableCell>
                      <TableCell>{loc.country}</TableCell>
                      <TableCell className="text-xs">{loc.timezone}</TableCell>
                      <TableCell>{loc.employeeCount}</TableCell>
                      <TableCell>
                        <StatusBadge status={loc.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDetail(loc, "location")}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openEditDialog(loc, "location")}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(loc.id, loc.name, "location")}
                          >
                            <Trash2 className="h-4 w-4" />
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

        {/* Risk Matrix Tab */}
        <TabsContent value="risk-matrix">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Impact Levels */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Impact Levels
                </CardTitle>
                <CardDescription>Criteria for assessing risk impact</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {impactLevels.map((level) => (
                    <div
                      key={level.id}
                      className="border rounded-lg p-4 cursor-pointer hover:bg-muted/50"
                      onClick={() => openDetail(level, "impact")}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded ${
                              level.level === 1
                                ? "bg-green-500"
                                : level.level === 2
                                ? "bg-yellow-500"
                                : level.level === 3
                                ? "bg-orange-500"
                                : level.level === 4
                                ? "bg-red-500"
                                : "bg-red-900"
                            }`}
                          />
                          <span className="font-medium">
                            {level.level}. {level.name}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{level.description}</p>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">Financial:</span>
                          <p className="font-medium">{level.financialImpact}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Operational:</span>
                          <p className="font-medium">{level.operationalImpact}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Reputational:</span>
                          <p className="font-medium">{level.reputationalImpact}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Likelihood Levels */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="h-5 w-5" />
                  Likelihood Levels
                </CardTitle>
                <CardDescription>Criteria for assessing risk probability</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {likelihoodLevels.map((level) => (
                    <div
                      key={level.id}
                      className="border rounded-lg p-4 cursor-pointer hover:bg-muted/50"
                      onClick={() => openDetail(level, "likelihood")}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded ${
                              level.level === 1
                                ? "bg-green-500"
                                : level.level === 2
                                ? "bg-yellow-500"
                                : level.level === 3
                                ? "bg-orange-500"
                                : level.level === 4
                                ? "bg-red-500"
                                : "bg-red-900"
                            }`}
                          />
                          <span className="font-medium">
                            {level.level}. {level.name}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{level.description}</p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-muted-foreground">Probability:</span>
                          <p className="font-medium">{level.probability}</p>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Frequency:</span>
                          <p className="font-medium">{level.frequency}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Risk Matrix Visualization */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Risk Matrix</CardTitle>
                <CardDescription>5x5 risk assessment matrix</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <div className="min-w-[500px]">
                    <div className="flex">
                      <div className="w-24" />
                      <div className="flex-1 grid grid-cols-5 text-center text-xs font-medium mb-1">
                        {impactLevels.map((level) => (
                          <div key={level.id}>{level.name}</div>
                        ))}
                      </div>
                    </div>
                    <div className="flex">
                      <div className="w-24 text-xs font-medium text-center flex items-center justify-center">
                        Impact →
                      </div>
                      <div className="flex-1" />
                    </div>
                    {likelihoodLevels
                      .slice()
                      .reverse()
                      .map((likelihood) => (
                        <div key={likelihood.id} className="flex items-center">
                          <div className="w-24 text-xs text-right pr-2 font-medium">
                            {likelihood.name}
                          </div>
                          <div className="flex-1 grid grid-cols-5 gap-1">
                            {impactLevels.map((impact) => {
                              const score = likelihood.level * impact.level;
                              let bgColor = "bg-green-500";
                              if (score >= 15) bgColor = "bg-red-600";
                              else if (score >= 10) bgColor = "bg-red-500";
                              else if (score >= 6) bgColor = "bg-orange-500";
                              else if (score >= 3) bgColor = "bg-yellow-500";
                              return (
                                <div
                                  key={`${likelihood.id}-${impact.id}`}
                                  className={`${bgColor} h-12 rounded flex items-center justify-center text-white font-bold text-sm`}
                                >
                                  {score}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    <div className="flex mt-2">
                      <div className="w-24 text-xs font-medium text-center">↑ Likelihood</div>
                      <div className="flex-1" />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-4 mt-4 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded bg-green-500" />
                    <span>Low (1-2)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded bg-yellow-500" />
                    <span>Medium (3-5)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded bg-orange-500" />
                    <span>High (6-14)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded bg-red-500" />
                    <span>Very High (15-19)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-4 h-4 rounded bg-red-600" />
                    <span>Critical (20-25)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Data Classification Tab */}
        <TabsContent value="data-classification">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="h-5 w-5" />
                Data Classification Levels
              </CardTitle>
              <CardDescription>
                Data classification scheme for information protection
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {dataClassifications.map((classification) => (
                  <Card
                    key={classification.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => openDetail(classification, "classification")}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded ${
                              classification.level === 1
                                ? "bg-green-500"
                                : classification.level === 2
                                ? "bg-blue-500"
                                : classification.level === 3
                                ? "bg-orange-500"
                                : "bg-red-500"
                            }`}
                          />
                          Level {classification.level}: {classification.name}
                        </CardTitle>
                        <StatusBadge status={classification.status} />
                      </div>
                      <CardDescription>{classification.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">
                            Handling Requirements:
                          </p>
                          <ul className="text-sm space-y-1">
                            {classification.handlingRequirements.map((req, idx) => (
                              <li key={idx} className="flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">
                            Examples:
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {classification.examples.map((example, idx) => (
                              <Badge key={idx} variant="secondary" className="text-xs">
                                {example}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Detail Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={closeDetail}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <ScrollArea className="max-h-[calc(90vh-60px)]">
            {detailType === "risk-category" && selectedItem ? (
              <div>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <FolderTree className="h-5 w-5" />
                    {(selectedItem as RiskCategory).name}
                  </DialogTitle>
                  <DialogDescription>Risk Category Details</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Code</Label>
                      <p className="font-mono">{(selectedItem as RiskCategory).code}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Level</Label>
                      <p>Level {(selectedItem as RiskCategory).level}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Status</Label>
                      <div className="mt-1">
                        <StatusBadge status={(selectedItem as RiskCategory).status} />
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Associated Risks</Label>
                      <p>{(selectedItem as RiskCategory).riskCount} risks</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Description</Label>
                    <p>{(selectedItem as RiskCategory).description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Created</Label>
                      <p>{new Date((selectedItem as RiskCategory).createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Last Updated</Label>
                      <p>{new Date((selectedItem as RiskCategory).updatedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {detailType === "threat" && selectedItem ? (
              <div>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    {(selectedItem as Threat).name}
                  </DialogTitle>
                  <DialogDescription>{(selectedItem as Threat).threatId}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Category</Label>
                      <div className="mt-1">
                        <Badge variant="outline">{(selectedItem as Threat).category}</Badge>
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Source</Label>
                      <div className="mt-1">
                        <Badge variant="outline">{(selectedItem as Threat).source}</Badge>
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Likelihood</Label>
                      <div className="mt-1">
                        <LikelihoodBadge likelihood={(selectedItem as Threat).likelihood} />
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Mitigating Controls</Label>
                      <p>{(selectedItem as Threat).mitigatingControls} controls</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Description</Label>
                    <p>{(selectedItem as Threat).description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Status</Label>
                      <div className="mt-1">
                        <StatusBadge status={(selectedItem as Threat).status} />
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Last Updated</Label>
                      <p>{new Date((selectedItem as Threat).updatedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {detailType === "vulnerability" && selectedItem ? (
              <div>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Bug className="h-5 w-5" />
                    {(selectedItem as Vulnerability).name}
                  </DialogTitle>
                  <DialogDescription>{(selectedItem as Vulnerability).vulnId}</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Category</Label>
                      <div className="mt-1">
                        <Badge variant="outline">{(selectedItem as Vulnerability).category}</Badge>
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Severity</Label>
                      <div className="mt-1">
                        <SeverityBadge severity={(selectedItem as Vulnerability).severity} />
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">CVSS Score</Label>
                      <p className="text-xl font-bold">
                        {(selectedItem as Vulnerability).cvssScore?.toFixed(1) || "N/A"}
                      </p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Affected Assets</Label>
                      <p>{(selectedItem as Vulnerability).affectedAssets} assets</p>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Description</Label>
                    <p>{(selectedItem as Vulnerability).description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Status</Label>
                      <div className="mt-1">
                        <StatusBadge status={(selectedItem as Vulnerability).status} />
                      </div>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Last Updated</Label>
                      <p>{new Date((selectedItem as Vulnerability).updatedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {detailType === "department" && selectedItem ? (
              <div>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Building2 className="h-5 w-5" />
                    {(selectedItem as Department).name}
                  </DialogTitle>
                  <DialogDescription>Department Details</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Code</Label>
                      <p className="font-mono">{(selectedItem as Department).code}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Status</Label>
                      <div className="mt-1">
                        <StatusBadge status={(selectedItem as Department).status} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Description</Label>
                    <p>{(selectedItem as Department).description}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-muted-foreground">Department Head</Label>
                        <p>{(selectedItem as Department).headName}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-muted-foreground">Email</Label>
                        <p className="text-sm">{(selectedItem as Department).headEmail}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-muted-foreground">Location</Label>
                        <p>{(selectedItem as Department).location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-muted-foreground">Employees</Label>
                        <p>{(selectedItem as Department).employeeCount}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {detailType === "location" && selectedItem ? (
              <div>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    {(selectedItem as Location).name}
                  </DialogTitle>
                  <DialogDescription>Location Details</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Code</Label>
                      <p className="font-mono">{(selectedItem as Location).code}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Type</Label>
                      <div className="mt-1">
                        <LocationTypeBadge type={(selectedItem as Location).type} />
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Address</Label>
                    <p>{(selectedItem as Location).address}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-muted-foreground">City</Label>
                        <p>{(selectedItem as Location).city}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-muted-foreground">Country</Label>
                        <p>{(selectedItem as Location).country}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-muted-foreground">Timezone</Label>
                        <p className="text-sm">{(selectedItem as Location).timezone}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <Label className="text-muted-foreground">Employees</Label>
                        <p>{(selectedItem as Location).employeeCount}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Status</Label>
                    <div className="mt-1">
                      <StatusBadge status={(selectedItem as Location).status} />
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            {detailType === "classification" && selectedItem ? (
              <div>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Lock className="h-5 w-5" />
                    Level {(selectedItem as DataClassification).level}:{" "}
                    {(selectedItem as DataClassification).name}
                  </DialogTitle>
                  <DialogDescription>Data Classification Details</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div>
                    <Label className="text-muted-foreground">Description</Label>
                    <p>{(selectedItem as DataClassification).description}</p>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Handling Requirements</Label>
                    <ul className="mt-2 space-y-2">
                      {(selectedItem as DataClassification).handlingRequirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <div className="w-2 h-2 rounded-full bg-primary mt-2" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Examples</Label>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {(selectedItem as DataClassification).examples.map((example, idx) => (
                        <Badge key={idx} variant="secondary">
                          {example}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-muted-foreground">Status</Label>
                    <div className="mt-1">
                      <StatusBadge status={(selectedItem as DataClassification).status} />
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </ScrollArea>
        </DialogContent>
      </Dialog>

      {/* Add Item Dialog */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Add Master Data Item</DialogTitle>
            <DialogDescription>Add a new item to the selected master data category</DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[calc(90vh-120px)]">
            <div className="grid gap-4 py-4 pr-4">
              <div className="space-y-2">
                <Label htmlFor="add-type">Item Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => setFormData({ ...formData, type: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="risk-categories">Risk Category</SelectItem>
                    <SelectItem value="control-categories">Control Category</SelectItem>
                    <SelectItem value="asset-types">Asset Type</SelectItem>
                    <SelectItem value="threats">Threat</SelectItem>
                    <SelectItem value="vulnerabilities">Vulnerability</SelectItem>
                    <SelectItem value="departments">Department</SelectItem>
                    <SelectItem value="locations">Location</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="add-code">Code *</Label>
                  <Input
                    id="add-code"
                    placeholder="Enter code"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="add-name">Name *</Label>
                  <Input
                    id="add-name"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="add-description">Description</Label>
                <Textarea
                  id="add-description"
                  placeholder="Enter description"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              {/* Conditional fields based on type */}
              {formData.type === "risk-categories" && (
                <div className="space-y-2">
                  <Label htmlFor="add-level">Level</Label>
                  <Select
                    value={formData.level?.toString()}
                    onValueChange={(value) => setFormData({ ...formData, level: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Level 1</SelectItem>
                      <SelectItem value="2">Level 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.type === "control-categories" && (
                <div className="space-y-2">
                  <Label htmlFor="add-control-type">Control Type</Label>
                  <Select
                    value={formData.type2}
                    onValueChange={(value) => setFormData({ ...formData, type2: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select control type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Preventive">Preventive</SelectItem>
                      <SelectItem value="Detective">Detective</SelectItem>
                      <SelectItem value="Corrective">Corrective</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.type === "asset-types" && (
                <div className="space-y-2">
                  <Label htmlFor="add-category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Hardware">Hardware</SelectItem>
                      <SelectItem value="Software">Software</SelectItem>
                      <SelectItem value="Data">Data</SelectItem>
                      <SelectItem value="People">People</SelectItem>
                      <SelectItem value="Services">Services</SelectItem>
                      <SelectItem value="Facilities">Facilities</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.type === "threats" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="add-threat-category">Category</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => setFormData({ ...formData, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {threatCategories.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="add-source">Source</Label>
                      <Select
                        value={formData.source}
                        onValueChange={(value) => setFormData({ ...formData, source: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select source" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="External">External</SelectItem>
                          <SelectItem value="Internal">Internal</SelectItem>
                          <SelectItem value="Environmental">Environmental</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-likelihood">Likelihood</Label>
                    <Select
                      value={formData.likelihood}
                      onValueChange={(value) => setFormData({ ...formData, likelihood: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select likelihood" />
                      </SelectTrigger>
                      <SelectContent>
                        {likelihoodLevels.map((level) => (
                          <SelectItem key={level.id} value={level.name}>
                            {level.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {formData.type === "vulnerabilities" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="add-vuln-category">Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {vulnerabilityCategories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-severity">Severity</Label>
                    <Select
                      value={formData.severity}
                      onValueChange={(value) => setFormData({ ...formData, severity: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Informational">Informational</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="add-cvss">CVSS Score</Label>
                    <Input
                      id="add-cvss"
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      placeholder="0.0 - 10.0"
                      value={formData.cvssScore}
                      onChange={(e) => setFormData({ ...formData, cvssScore: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {formData.type === "departments" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="add-head-name">Department Head</Label>
                    <Input
                      id="add-head-name"
                      placeholder="Enter head name"
                      value={formData.headName}
                      onChange={(e) => setFormData({ ...formData, headName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-head-email">Head Email</Label>
                    <Input
                      id="add-head-email"
                      type="email"
                      placeholder="Enter email"
                      value={formData.headEmail}
                      onChange={(e) => setFormData({ ...formData, headEmail: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="add-dept-location">Location</Label>
                    <Input
                      id="add-dept-location"
                      placeholder="Enter location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {formData.type === "locations" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="add-location-type">Location Type</Label>
                    <Select
                      value={formData.locationType}
                      onValueChange={(value) => setFormData({ ...formData, locationType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Headquarters">Headquarters</SelectItem>
                        <SelectItem value="Office">Office</SelectItem>
                        <SelectItem value="Data Center">Data Center</SelectItem>
                        <SelectItem value="Warehouse">Warehouse</SelectItem>
                        <SelectItem value="Remote">Remote</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-address">Address</Label>
                    <Input
                      id="add-address"
                      placeholder="Enter address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="add-city">City</Label>
                      <Input
                        id="add-city"
                        placeholder="Enter city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="add-country">Country</Label>
                      <Input
                        id="add-country"
                        placeholder="Enter country"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="add-timezone">Timezone</Label>
                    <Input
                      id="add-timezone"
                      placeholder="e.g., America/New_York"
                      value={formData.timezone}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="add-status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData({ ...formData, status: value as "Active" | "Inactive" })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddDialogOpen(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleCreate} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Item"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Item Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Edit Master Data Item</DialogTitle>
            <DialogDescription>Update the selected master data item</DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[calc(90vh-120px)]">
            <div className="grid gap-4 py-4 pr-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-code">Code *</Label>
                  <Input
                    id="edit-code"
                    placeholder="Enter code"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-name">Name *</Label>
                  <Input
                    id="edit-name"
                    placeholder="Enter name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-description">Description</Label>
                <Textarea
                  id="edit-description"
                  placeholder="Enter description"
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              {/* Conditional fields based on type */}
              {formData.type === "risk-category" && (
                <div className="space-y-2">
                  <Label htmlFor="edit-level">Level</Label>
                  <Select
                    value={formData.level?.toString()}
                    onValueChange={(value) => setFormData({ ...formData, level: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Level 1</SelectItem>
                      <SelectItem value="2">Level 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.type === "control-category" && (
                <div className="space-y-2">
                  <Label htmlFor="edit-control-type">Control Type</Label>
                  <Select
                    value={formData.type2}
                    onValueChange={(value) => setFormData({ ...formData, type2: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select control type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Preventive">Preventive</SelectItem>
                      <SelectItem value="Detective">Detective</SelectItem>
                      <SelectItem value="Corrective">Corrective</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.type === "asset-type" && (
                <div className="space-y-2">
                  <Label htmlFor="edit-category">Category</Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => setFormData({ ...formData, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Hardware">Hardware</SelectItem>
                      <SelectItem value="Software">Software</SelectItem>
                      <SelectItem value="Data">Data</SelectItem>
                      <SelectItem value="People">People</SelectItem>
                      <SelectItem value="Services">Services</SelectItem>
                      <SelectItem value="Facilities">Facilities</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.type === "threat" && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-threat-category">Category</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => setFormData({ ...formData, category: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {threatCategories.map((cat) => (
                            <SelectItem key={cat} value={cat}>
                              {cat}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-source">Source</Label>
                      <Select
                        value={formData.source}
                        onValueChange={(value) => setFormData({ ...formData, source: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select source" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="External">External</SelectItem>
                          <SelectItem value="Internal">Internal</SelectItem>
                          <SelectItem value="Environmental">Environmental</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-likelihood">Likelihood</Label>
                    <Select
                      value={formData.likelihood}
                      onValueChange={(value) => setFormData({ ...formData, likelihood: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select likelihood" />
                      </SelectTrigger>
                      <SelectContent>
                        {likelihoodLevels.map((level) => (
                          <SelectItem key={level.id} value={level.name}>
                            {level.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {formData.type === "vulnerability" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-vuln-category">Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData({ ...formData, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {vulnerabilityCategories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-severity">Severity</Label>
                    <Select
                      value={formData.severity}
                      onValueChange={(value) => setFormData({ ...formData, severity: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Critical">Critical</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Informational">Informational</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="edit-cvss">CVSS Score</Label>
                    <Input
                      id="edit-cvss"
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      placeholder="0.0 - 10.0"
                      value={formData.cvssScore}
                      onChange={(e) => setFormData({ ...formData, cvssScore: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {formData.type === "department" && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="edit-head-name">Department Head</Label>
                    <Input
                      id="edit-head-name"
                      placeholder="Enter head name"
                      value={formData.headName}
                      onChange={(e) => setFormData({ ...formData, headName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-head-email">Head Email</Label>
                    <Input
                      id="edit-head-email"
                      type="email"
                      placeholder="Enter email"
                      value={formData.headEmail}
                      onChange={(e) => setFormData({ ...formData, headEmail: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label htmlFor="edit-dept-location">Location</Label>
                    <Input
                      id="edit-dept-location"
                      placeholder="Enter location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    />
                  </div>
                </div>
              )}

              {formData.type === "location" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="edit-location-type">Location Type</Label>
                    <Select
                      value={formData.locationType}
                      onValueChange={(value) => setFormData({ ...formData, locationType: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Headquarters">Headquarters</SelectItem>
                        <SelectItem value="Office">Office</SelectItem>
                        <SelectItem value="Data Center">Data Center</SelectItem>
                        <SelectItem value="Warehouse">Warehouse</SelectItem>
                        <SelectItem value="Remote">Remote</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-address">Address</Label>
                    <Input
                      id="edit-address"
                      placeholder="Enter address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="edit-city">City</Label>
                      <Input
                        id="edit-city"
                        placeholder="Enter city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="edit-country">Country</Label>
                      <Input
                        id="edit-country"
                        placeholder="Enter country"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="edit-timezone">Timezone</Label>
                    <Input
                      id="edit-timezone"
                      placeholder="e.g., America/New_York"
                      value={formData.timezone}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                    />
                  </div>
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    setFormData({ ...formData, status: value as "Active" | "Inactive" })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsEditDialogOpen(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button onClick={handleUpdate} disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Item"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete <strong>{itemToDelete?.name}</strong>. This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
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

"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { toast } from "sonner";
import {
  Plus,
  Search,
  Filter,
  Server,
  Monitor,
  Laptop,
  Smartphone,
  Network,
  HardDrive,
  AppWindow,
  Database,
  Cloud,
  FileText,
  Building2,
  Users,
  Eye,
  Edit,
  Trash2,
  AlertTriangle,
  Shield,
  Calendar,
  DollarSign,
  MapPin,
  User,
  Tag,
  Download,
  Upload,
  Loader2,
} from "lucide-react";
import {
  assets as initialAssets,
  assetTypes,
  assetCategories,
  departments,
  getAssetStats,
  Asset,
  AssetStatus,
  AssetCriticality,
  AssetClassificationLevel,
} from "@/lib/dummy-data";

// Status badge
function StatusBadge({ status }: { status: AssetStatus }) {
  const config: Record<AssetStatus, string> = {
    Active: "bg-green-100 text-green-800",
    Inactive: "bg-gray-100 text-gray-800",
    "Under Maintenance": "bg-yellow-100 text-yellow-800",
    Retired: "bg-red-100 text-red-800",
    "Pending Disposal": "bg-orange-100 text-orange-800",
  };
  return (
    <Badge variant="outline" className={config[status]}>
      {status}
    </Badge>
  );
}

// Criticality badge
function CriticalityBadge({ criticality }: { criticality: AssetCriticality }) {
  const config: Record<AssetCriticality, string> = {
    Critical: "bg-red-100 text-red-800",
    High: "bg-orange-100 text-orange-800",
    Medium: "bg-yellow-100 text-yellow-800",
    Low: "bg-green-100 text-green-800",
  };
  return (
    <Badge variant="outline" className={config[criticality]}>
      {criticality}
    </Badge>
  );
}

// Classification badge
function ClassificationBadge({ classification }: { classification: AssetClassificationLevel }) {
  const config: Record<AssetClassificationLevel, string> = {
    Public: "bg-green-100 text-green-800",
    Internal: "bg-blue-100 text-blue-800",
    Confidential: "bg-yellow-100 text-yellow-800",
    Restricted: "bg-red-100 text-red-800",
  };
  return (
    <Badge variant="outline" className={config[classification]}>
      {classification}
    </Badge>
  );
}

// Category badge
function CategoryBadge({ category }: { category: string }) {
  const config: Record<string, { className: string; icon: typeof Server }> = {
    Hardware: { className: "bg-blue-100 text-blue-800", icon: Server },
    Software: { className: "bg-purple-100 text-purple-800", icon: AppWindow },
    Data: { className: "bg-cyan-100 text-cyan-800", icon: Database },
    People: { className: "bg-green-100 text-green-800", icon: Users },
    Services: { className: "bg-orange-100 text-orange-800", icon: Cloud },
    Facilities: { className: "bg-gray-100 text-gray-800", icon: Building2 },
  };
  const { className, icon: Icon } = config[category] || config.Hardware;
  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {category}
    </Badge>
  );
}

// Get icon for asset type
function getAssetIcon(typeName: string) {
  const icons: Record<string, typeof Server> = {
    Server: Server,
    Workstation: Monitor,
    Laptop: Laptop,
    "Mobile Device": Smartphone,
    "Network Equipment": Network,
    Storage: HardDrive,
    Application: AppWindow,
    Database: Database,
    "Operating System": Monitor,
    "Cloud Service": Cloud,
    "Personal Data": FileText,
    "Financial Data": DollarSign,
    "Intellectual Property": Shield,
    Facility: Building2,
    Employee: Users,
    Contractor: Users,
  };
  return icons[typeName] || Server;
}

// Format currency
function formatCurrency(value: number | null): string {
  if (value === null) return "-";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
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

export default function AssetInventoryPage() {
  // State management for assets data
  const [assets, setAssets] = useState<Asset[]>(initialAssets);

  // Loading states
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [criticalityFilter, setCriticalityFilter] = useState<string>("all");
  const [classificationFilter, setClassificationFilter] = useState<string>("all");

  // Dialog states
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [showDetailDialog, setShowDetailDialog] = useState(false);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);

  // Delete confirmation
  const [assetToDelete, setAssetToDelete] = useState<Asset | null>(null);

  // Form state
  const [assetForm, setAssetForm] = useState({
    name: "",
    description: "",
    assetTypeId: "",
    status: "Active" as AssetStatus,
    criticality: "Medium" as AssetCriticality,
    classification: "Internal" as AssetClassificationLevel,
    ownerId: "",
    departmentId: "",
    locationId: "",
    vendor: "",
    serialNumber: "",
    purchaseDate: "",
    purchaseCost: "",
    warrantyExpiry: "",
    licenseExpiry: "",
    ipAddress: "",
    hostname: "",
    operatingSystem: "",
    version: "",
    licenseType: "",
    tags: "",
    notes: "",
  });

  // Calculate stats dynamically from current assets
  const stats = useMemo(() => {
    const totalAssets = assets.length;
    const activeAssets = assets.filter(a => a.status === 'Active').length;
    const criticalAssets = assets.filter(a => a.criticality === 'Critical').length;
    const highRiskAssets = assets.filter(a => a.criticality === 'High').length;
    const totalValue = assets.reduce((sum, a) => sum + (a.purchaseCost || 0), 0);
    const byCategory = assets.reduce((acc, a) => {
      acc[a.assetTypeCategory] = (acc[a.assetTypeCategory] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const now = new Date();
    const threeMonthsFromNow = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
    const expiringLicenses = assets.filter(a => a.licenseExpiry && new Date(a.licenseExpiry) <= threeMonthsFromNow && new Date(a.licenseExpiry) > now).length;
    const expiringWarranties = assets.filter(a => a.warrantyExpiry && new Date(a.warrantyExpiry) <= threeMonthsFromNow && new Date(a.warrantyExpiry) > now).length;

    return {
      totalAssets,
      activeAssets,
      criticalAssets,
      highRiskAssets,
      totalValue,
      byCategory,
      expiringLicenses,
      expiringWarranties,
    };
  }, [assets]);

  // Filter assets
  const filteredAssets = useMemo(() => {
    return assets.filter((asset) => {
      const matchesSearch =
        asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.assetId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.departmentName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === "all" || asset.assetTypeCategory === categoryFilter;
      const matchesStatus = statusFilter === "all" || asset.status === statusFilter;
      const matchesCriticality = criticalityFilter === "all" || asset.criticality === criticalityFilter;
      const matchesClassification = classificationFilter === "all" || asset.classification === classificationFilter;
      return matchesSearch && matchesCategory && matchesStatus && matchesCriticality && matchesClassification;
    });
  }, [searchTerm, categoryFilter, statusFilter, criticalityFilter, classificationFilter]);

  // Group assets by category for summary
  const assetsByCategory = useMemo(() => {
    return filteredAssets.reduce((acc, asset) => {
      acc[asset.assetTypeCategory] = (acc[asset.assetTypeCategory] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }, [filteredAssets]);

  // ===== CRUD HANDLERS =====

  // Helper to reset form
  const resetForm = () => {
    setAssetForm({
      name: "",
      description: "",
      assetTypeId: "",
      status: "Active" as AssetStatus,
      criticality: "Medium" as AssetCriticality,
      classification: "Internal" as AssetClassificationLevel,
      ownerId: "",
      departmentId: "",
      locationId: "",
      vendor: "",
      serialNumber: "",
      purchaseDate: "",
      purchaseCost: "",
      warrantyExpiry: "",
      licenseExpiry: "",
      ipAddress: "",
      hostname: "",
      operatingSystem: "",
      version: "",
      licenseType: "",
      tags: "",
      notes: "",
    });
  };

  // Create Asset Handler
  const handleCreateAsset = async () => {
    if (!assetForm.name || !assetForm.assetTypeId || !assetForm.ownerId || !assetForm.departmentId) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const assetType = assetTypes.find(t => t.id === assetForm.assetTypeId);
      const department = departments.find(d => d.id === assetForm.departmentId);
      const owner = {
        id: assetForm.ownerId,
        name: assetForm.ownerId === "user-1" ? "Sarah Johnson" : assetForm.ownerId === "user-2" ? "John Smith" : assetForm.ownerId === "user-3" ? "David Miller" : "Lisa Williams",
        email: assetForm.ownerId === "user-1" ? "sarah.johnson@company.com" : assetForm.ownerId === "user-2" ? "john.smith@company.com" : assetForm.ownerId === "user-3" ? "david.miller@company.com" : "lisa.williams@company.com",
      };

      const newAsset: Asset = {
        id: `ast-${Date.now()}`,
        assetId: `AST-${assetType?.category.substring(0, 3).toUpperCase()}-${String(assets.length + 1).padStart(3, '0')}`,
        name: assetForm.name,
        description: assetForm.description,
        assetTypeId: assetForm.assetTypeId,
        assetTypeName: assetType?.name || "",
        assetTypeCategory: assetType?.category as Asset["assetTypeCategory"] || "Hardware",
        status: assetForm.status,
        criticality: assetForm.criticality,
        classification: assetForm.classification,
        ownerId: owner.id,
        ownerName: owner.name,
        ownerEmail: owner.email,
        departmentId: assetForm.departmentId,
        departmentName: department?.name || "",
        locationId: assetForm.locationId || "loc-1",
        locationName: assetForm.locationId === "loc-1" ? "Headquarters" : assetForm.locationId === "loc-2" ? "Branch Office A" : assetForm.locationId === "loc-3" ? "Primary Data Center" : "DR Site",
        vendor: assetForm.vendor || null,
        serialNumber: assetForm.serialNumber || null,
        purchaseDate: assetForm.purchaseDate || null,
        purchaseCost: assetForm.purchaseCost ? parseFloat(assetForm.purchaseCost) : null,
        warrantyExpiry: assetForm.warrantyExpiry || null,
        lastAuditDate: null,
        nextAuditDate: null,
        ipAddress: assetForm.ipAddress || null,
        macAddress: null,
        hostname: assetForm.hostname || null,
        operatingSystem: assetForm.operatingSystem || null,
        version: assetForm.version || null,
        licenseType: assetForm.licenseType || null,
        licenseExpiry: assetForm.licenseExpiry || null,
        associatedRisks: 0,
        associatedControls: 0,
        tags: assetForm.tags ? assetForm.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
        notes: assetForm.notes || null,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      setAssets([newAsset, ...assets]);
      setShowAddDialog(false);
      resetForm();
      toast.success(`Asset "${assetForm.name}" created successfully`);
    } catch (error) {
      toast.error("Failed to create asset");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Edit Asset Handler
  const handleEditAsset = (asset: Asset) => {
    setEditingAsset(asset);
    setAssetForm({
      name: asset.name,
      description: asset.description,
      assetTypeId: asset.assetTypeId,
      status: asset.status,
      criticality: asset.criticality,
      classification: asset.classification,
      ownerId: asset.ownerId,
      departmentId: asset.departmentId,
      locationId: asset.locationId,
      vendor: asset.vendor || "",
      serialNumber: asset.serialNumber || "",
      purchaseDate: asset.purchaseDate || "",
      purchaseCost: asset.purchaseCost?.toString() || "",
      warrantyExpiry: asset.warrantyExpiry || "",
      licenseExpiry: asset.licenseExpiry || "",
      ipAddress: asset.ipAddress || "",
      hostname: asset.hostname || "",
      operatingSystem: asset.operatingSystem || "",
      version: asset.version || "",
      licenseType: asset.licenseType || "",
      tags: asset.tags.join(', '),
      notes: asset.notes || "",
    });
    setShowEditDialog(true);
  };

  // Update Asset Handler
  const handleUpdateAsset = async () => {
    if (!editingAsset) return;
    if (!assetForm.name || !assetForm.assetTypeId || !assetForm.ownerId || !assetForm.departmentId) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const assetType = assetTypes.find(t => t.id === assetForm.assetTypeId);
      const department = departments.find(d => d.id === assetForm.departmentId);
      const owner = {
        id: assetForm.ownerId,
        name: assetForm.ownerId === "user-1" ? "Sarah Johnson" : assetForm.ownerId === "user-2" ? "John Smith" : assetForm.ownerId === "user-3" ? "David Miller" : "Lisa Williams",
        email: assetForm.ownerId === "user-1" ? "sarah.johnson@company.com" : assetForm.ownerId === "user-2" ? "john.smith@company.com" : assetForm.ownerId === "user-3" ? "david.miller@company.com" : "lisa.williams@company.com",
      };

      setAssets(assets.map(a => a.id === editingAsset.id ? {
        ...a,
        name: assetForm.name,
        description: assetForm.description,
        assetTypeId: assetForm.assetTypeId,
        assetTypeName: assetType?.name || a.assetTypeName,
        assetTypeCategory: assetType?.category as Asset["assetTypeCategory"] || a.assetTypeCategory,
        status: assetForm.status,
        criticality: assetForm.criticality,
        classification: assetForm.classification,
        ownerId: owner.id,
        ownerName: owner.name,
        ownerEmail: owner.email,
        departmentId: assetForm.departmentId,
        departmentName: department?.name || a.departmentName,
        locationId: assetForm.locationId || a.locationId,
        locationName: assetForm.locationId === "loc-1" ? "Headquarters" : assetForm.locationId === "loc-2" ? "Branch Office A" : assetForm.locationId === "loc-3" ? "Primary Data Center" : a.locationName,
        vendor: assetForm.vendor || null,
        serialNumber: assetForm.serialNumber || null,
        purchaseDate: assetForm.purchaseDate || null,
        purchaseCost: assetForm.purchaseCost ? parseFloat(assetForm.purchaseCost) : null,
        warrantyExpiry: assetForm.warrantyExpiry || null,
        ipAddress: assetForm.ipAddress || null,
        hostname: assetForm.hostname || null,
        operatingSystem: assetForm.operatingSystem || null,
        version: assetForm.version || null,
        licenseType: assetForm.licenseType || null,
        licenseExpiry: assetForm.licenseExpiry || null,
        tags: assetForm.tags ? assetForm.tags.split(',').map(t => t.trim()).filter(Boolean) : [],
        notes: assetForm.notes || null,
        updatedAt: new Date().toISOString(),
      } : a));

      setShowEditDialog(false);
      setEditingAsset(null);
      resetForm();
      toast.success(`Asset "${assetForm.name}" updated successfully`);
    } catch (error) {
      toast.error("Failed to update asset");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete Asset Handler
  const handleDeleteAsset = async () => {
    if (!assetToDelete) return;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setAssets(assets.filter(a => a.id !== assetToDelete.id));
      setAssetToDelete(null);
      toast.success(`Asset "${assetToDelete.name}" deleted successfully`);
    } catch (error) {
      toast.error("Failed to delete asset");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Asset Inventory"
        description="Manage and track organizational assets"
      >
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Import
          </Button>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Asset
          </Button>
        </div>
      </PageHeader>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalAssets}</div>
            <p className="text-xs text-muted-foreground">{stats.activeAssets} active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Critical Assets</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.criticalAssets}</div>
            <p className="text-xs text-muted-foreground">{stats.highRiskAssets} high risk</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatCurrency(stats.totalValue)}</div>
            <p className="text-xs text-muted-foreground">Tracked assets</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Hardware</CardTitle>
            <Monitor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.byCategory.Hardware || 0}</div>
            <p className="text-xs text-muted-foreground">Physical devices</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Software</CardTitle>
            <AppWindow className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.byCategory.Software || 0}</div>
            <p className="text-xs text-muted-foreground">Apps & databases</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Expiring</CardTitle>
            <Calendar className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.expiringLicenses + stats.expiringWarranties}</div>
            <p className="text-xs text-muted-foreground">Within 3 months</p>
          </CardContent>
        </Card>
      </div>

      {/* Filter Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
            <div className="lg:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search assets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {assetCategories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
                <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                <SelectItem value="Retired">Retired</SelectItem>
                <SelectItem value="Pending Disposal">Pending Disposal</SelectItem>
              </SelectContent>
            </Select>
            <Select value={criticalityFilter} onValueChange={setCriticalityFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Criticality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Criticality</SelectItem>
                <SelectItem value="Critical">Critical</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
              </SelectContent>
            </Select>
            <Select value={classificationFilter} onValueChange={setClassificationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Classification" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classifications</SelectItem>
                <SelectItem value="Public">Public</SelectItem>
                <SelectItem value="Internal">Internal</SelectItem>
                <SelectItem value="Confidential">Confidential</SelectItem>
                <SelectItem value="Restricted">Restricted</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Assets Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Assets ({filteredAssets.length})</CardTitle>
              <CardDescription>
                Showing {filteredAssets.length} of {assets.length} assets
              </CardDescription>
            </div>
            <div className="flex gap-2 text-sm text-muted-foreground">
              {Object.entries(assetsByCategory).map(([cat, count]) => (
                <Badge key={cat} variant="secondary">
                  {cat}: {count}
                </Badge>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Criticality</TableHead>
                <TableHead>Classification</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAssets.map((asset) => {
                const Icon = getAssetIcon(asset.assetTypeName);
                return (
                  <TableRow key={asset.id}>
                    <TableCell className="font-mono text-sm">{asset.assetId}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{asset.name}</div>
                          <div className="text-xs text-muted-foreground">{asset.assetTypeName}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <CategoryBadge category={asset.assetTypeCategory} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={asset.status} />
                    </TableCell>
                    <TableCell>
                      <CriticalityBadge criticality={asset.criticality} />
                    </TableCell>
                    <TableCell>
                      <ClassificationBadge classification={asset.classification} />
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">{asset.ownerName}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground">{asset.departmentName}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-muted-foreground">{asset.locationName}</div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedAsset(asset);
                            setShowDetailDialog(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditAsset(asset)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-red-600"
                          onClick={() => setAssetToDelete(asset)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {filteredAssets.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          No assets match your search criteria
        </div>
      )}

      {/* Asset Detail Dialog */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Asset Details</DialogTitle>
            <DialogDescription>Complete asset information and metadata</DialogDescription>
          </DialogHeader>
          {selectedAsset ? (
            <ScrollArea className="flex-1 pr-4">
              <div className="space-y-6">
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{selectedAsset.name}</h3>
                      <p className="text-sm text-muted-foreground font-mono">{selectedAsset.assetId}</p>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                      <StatusBadge status={selectedAsset.status} />
                      <CriticalityBadge criticality={selectedAsset.criticality} />
                    </div>
                  </div>
                  <p className="text-muted-foreground">{selectedAsset.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <CategoryBadge category={selectedAsset.assetTypeCategory} />
                    <ClassificationBadge classification={selectedAsset.classification} />
                    {selectedAsset.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        <Tag className="mr-1 h-3 w-3" />
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Basic Info */}
                <div>
                  <h4 className="font-medium mb-3">Basic Information</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground">Asset Type</Label>
                      <p>{selectedAsset.assetTypeName}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Vendor</Label>
                      <p>{selectedAsset.vendor || "-"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Serial Number</Label>
                      <p className="font-mono">{selectedAsset.serialNumber || "-"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Version</Label>
                      <p>{selectedAsset.version || "-"}</p>
                    </div>
                  </div>
                </div>

                {/* Ownership */}
                <div>
                  <h4 className="font-medium mb-3">Ownership & Location</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground">Owner</Label>
                      <p>{selectedAsset.ownerName}</p>
                      <p className="text-xs text-muted-foreground">{selectedAsset.ownerEmail}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Department</Label>
                      <p>{selectedAsset.departmentName}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Location</Label>
                      <p>{selectedAsset.locationName}</p>
                    </div>
                  </div>
                </div>

                {/* Technical Info */}
                {(selectedAsset.ipAddress || selectedAsset.hostname || selectedAsset.operatingSystem) && (
                  <div>
                    <h4 className="font-medium mb-3">Technical Details</h4>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      {selectedAsset.hostname && (
                        <div>
                          <Label className="text-muted-foreground">Hostname</Label>
                          <p className="font-mono">{selectedAsset.hostname}</p>
                        </div>
                      )}
                      {selectedAsset.ipAddress && (
                        <div>
                          <Label className="text-muted-foreground">IP Address</Label>
                          <p className="font-mono">{selectedAsset.ipAddress}</p>
                        </div>
                      )}
                      {selectedAsset.macAddress && (
                        <div>
                          <Label className="text-muted-foreground">MAC Address</Label>
                          <p className="font-mono">{selectedAsset.macAddress}</p>
                        </div>
                      )}
                      {selectedAsset.operatingSystem && (
                        <div>
                          <Label className="text-muted-foreground">Operating System</Label>
                          <p>{selectedAsset.operatingSystem} {selectedAsset.version}</p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Financial & Dates */}
                <div>
                  <h4 className="font-medium mb-3">Financial & Lifecycle</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground">Purchase Date</Label>
                      <p>{formatDate(selectedAsset.purchaseDate)}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Purchase Cost</Label>
                      <p>{formatCurrency(selectedAsset.purchaseCost)}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Warranty Expiry</Label>
                      <p>{formatDate(selectedAsset.warrantyExpiry)}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">License Type</Label>
                      <p>{selectedAsset.licenseType || "-"}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">License Expiry</Label>
                      <p>{formatDate(selectedAsset.licenseExpiry)}</p>
                    </div>
                  </div>
                </div>

                {/* Audit Info */}
                <div>
                  <h4 className="font-medium mb-3">Audit & Compliance</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <Label className="text-muted-foreground">Last Audit</Label>
                      <p>{formatDate(selectedAsset.lastAuditDate)}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Next Audit</Label>
                      <p>{formatDate(selectedAsset.nextAuditDate)}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Associated Risks</Label>
                      <p className={selectedAsset.associatedRisks >= 5 ? "text-red-600 font-medium" : ""}>
                        {selectedAsset.associatedRisks} risk(s)
                      </p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Associated Controls</Label>
                      <p>{selectedAsset.associatedControls} control(s)</p>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {selectedAsset.notes && (
                  <div>
                    <h4 className="font-medium mb-3">Notes</h4>
                    <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">
                      {selectedAsset.notes}
                    </p>
                  </div>
                )}

                {/* Timestamps */}
                <div className="text-xs text-muted-foreground border-t pt-4">
                  <div className="flex justify-between">
                    <span>Created: {formatDate(selectedAsset.createdAt)}</span>
                    <span>Last Updated: {formatDate(selectedAsset.updatedAt)}</span>
                  </div>
                </div>
              </div>
            </ScrollArea>
          ) : null}
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowDetailDialog(false)}>
              Close
            </Button>
            <Button>
              <Edit className="mr-2 h-4 w-4" />
              Edit Asset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Add Asset Dialog */}
      <Dialog open={showAddDialog} onOpenChange={(open) => {
        setShowAddDialog(open);
        if (!open) resetForm();
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Add New Asset</DialogTitle>
            <DialogDescription>Register a new asset in the inventory</DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Asset Name *</Label>
                  <Input
                    placeholder="Enter asset name"
                    value={assetForm.name}
                    onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Asset Type *</Label>
                  <Select value={assetForm.assetTypeId} onValueChange={(v) => setAssetForm({ ...assetForm, assetTypeId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {assetTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name} ({type.category})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Enter asset description"
                  rows={3}
                  value={assetForm.description}
                  onChange={(e) => setAssetForm({ ...assetForm, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Status *</Label>
                  <Select value={assetForm.status} onValueChange={(v) => setAssetForm({ ...assetForm, status: v as AssetStatus })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                      <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                      <SelectItem value="Retired">Retired</SelectItem>
                      <SelectItem value="Pending Disposal">Pending Disposal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Criticality *</Label>
                  <Select value={assetForm.criticality} onValueChange={(v) => setAssetForm({ ...assetForm, criticality: v as AssetCriticality })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Classification *</Label>
                  <Select value={assetForm.classification} onValueChange={(v) => setAssetForm({ ...assetForm, classification: v as AssetClassificationLevel })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Public">Public</SelectItem>
                      <SelectItem value="Internal">Internal</SelectItem>
                      <SelectItem value="Confidential">Confidential</SelectItem>
                      <SelectItem value="Restricted">Restricted</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Owner *</Label>
                  <Select value={assetForm.ownerId} onValueChange={(v) => setAssetForm({ ...assetForm, ownerId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select owner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user-1">Sarah Johnson</SelectItem>
                      <SelectItem value="user-2">John Smith</SelectItem>
                      <SelectItem value="user-3">David Miller</SelectItem>
                      <SelectItem value="user-4">Lisa Williams</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Department *</Label>
                  <Select value={assetForm.departmentId} onValueChange={(v) => setAssetForm({ ...assetForm, departmentId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Select value={assetForm.locationId} onValueChange={(v) => setAssetForm({ ...assetForm, locationId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loc-1">Headquarters</SelectItem>
                      <SelectItem value="loc-2">Branch Office A</SelectItem>
                      <SelectItem value="loc-3">Primary Data Center</SelectItem>
                      <SelectItem value="loc-4">DR Site</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Vendor</Label>
                  <Input
                    placeholder="Enter vendor name"
                    value={assetForm.vendor}
                    onChange={(e) => setAssetForm({ ...assetForm, vendor: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Serial Number</Label>
                  <Input
                    placeholder="Enter serial number"
                    value={assetForm.serialNumber}
                    onChange={(e) => setAssetForm({ ...assetForm, serialNumber: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Purchase Date</Label>
                  <Input
                    type="date"
                    value={assetForm.purchaseDate}
                    onChange={(e) => setAssetForm({ ...assetForm, purchaseDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Purchase Cost</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={assetForm.purchaseCost}
                    onChange={(e) => setAssetForm({ ...assetForm, purchaseCost: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Warranty Expiry</Label>
                  <Input
                    type="date"
                    value={assetForm.warrantyExpiry}
                    onChange={(e) => setAssetForm({ ...assetForm, warrantyExpiry: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>License Type</Label>
                  <Input
                    placeholder="e.g., Perpetual, Subscription"
                    value={assetForm.licenseType}
                    onChange={(e) => setAssetForm({ ...assetForm, licenseType: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>License Expiry</Label>
                  <Input
                    type="date"
                    value={assetForm.licenseExpiry}
                    onChange={(e) => setAssetForm({ ...assetForm, licenseExpiry: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>IP Address</Label>
                  <Input
                    placeholder="e.g., 10.0.1.100"
                    value={assetForm.ipAddress}
                    onChange={(e) => setAssetForm({ ...assetForm, ipAddress: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Hostname</Label>
                  <Input
                    placeholder="e.g., srv-web-01"
                    value={assetForm.hostname}
                    onChange={(e) => setAssetForm({ ...assetForm, hostname: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Operating System</Label>
                  <Input
                    placeholder="e.g., Ubuntu Server"
                    value={assetForm.operatingSystem}
                    onChange={(e) => setAssetForm({ ...assetForm, operatingSystem: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Version</Label>
                  <Input
                    placeholder="e.g., 22.04 LTS"
                    value={assetForm.version}
                    onChange={(e) => setAssetForm({ ...assetForm, version: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tags</Label>
                <Input
                  placeholder="Enter tags separated by commas"
                  value={assetForm.tags}
                  onChange={(e) => setAssetForm({ ...assetForm, tags: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea
                  placeholder="Additional notes"
                  rows={3}
                  value={assetForm.notes}
                  onChange={(e) => setAssetForm({ ...assetForm, notes: e.target.value })}
                />
              </div>
            </div>
          </ScrollArea>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleCreateAsset} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Add Asset
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Asset Dialog */}
      <Dialog open={showEditDialog} onOpenChange={(open) => {
        setShowEditDialog(open);
        if (!open) {
          setEditingAsset(null);
          resetForm();
        }
      }}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader>
            <DialogTitle>Edit Asset</DialogTitle>
            <DialogDescription>Update asset information</DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 pr-4">
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Asset Name *</Label>
                  <Input
                    placeholder="Enter asset name"
                    value={assetForm.name}
                    onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Asset Type *</Label>
                  <Select value={assetForm.assetTypeId} onValueChange={(v) => setAssetForm({ ...assetForm, assetTypeId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {assetTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.name} ({type.category})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea
                  placeholder="Enter asset description"
                  rows={3}
                  value={assetForm.description}
                  onChange={(e) => setAssetForm({ ...assetForm, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Status *</Label>
                  <Select value={assetForm.status} onValueChange={(v) => setAssetForm({ ...assetForm, status: v as AssetStatus })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Inactive">Inactive</SelectItem>
                      <SelectItem value="Under Maintenance">Under Maintenance</SelectItem>
                      <SelectItem value="Retired">Retired</SelectItem>
                      <SelectItem value="Pending Disposal">Pending Disposal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Criticality *</Label>
                  <Select value={assetForm.criticality} onValueChange={(v) => setAssetForm({ ...assetForm, criticality: v as AssetCriticality })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Critical">Critical</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="Low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Classification *</Label>
                  <Select value={assetForm.classification} onValueChange={(v) => setAssetForm({ ...assetForm, classification: v as AssetClassificationLevel })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Public">Public</SelectItem>
                      <SelectItem value="Internal">Internal</SelectItem>
                      <SelectItem value="Confidential">Confidential</SelectItem>
                      <SelectItem value="Restricted">Restricted</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Owner *</Label>
                  <Select value={assetForm.ownerId} onValueChange={(v) => setAssetForm({ ...assetForm, ownerId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select owner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user-1">Sarah Johnson</SelectItem>
                      <SelectItem value="user-2">John Smith</SelectItem>
                      <SelectItem value="user-3">David Miller</SelectItem>
                      <SelectItem value="user-4">Lisa Williams</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Department *</Label>
                  <Select value={assetForm.departmentId} onValueChange={(v) => setAssetForm({ ...assetForm, departmentId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select department" />
                    </SelectTrigger>
                    <SelectContent>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.id}>
                          {dept.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Location</Label>
                  <Select value={assetForm.locationId} onValueChange={(v) => setAssetForm({ ...assetForm, locationId: v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="loc-1">Headquarters</SelectItem>
                      <SelectItem value="loc-2">Branch Office A</SelectItem>
                      <SelectItem value="loc-3">Primary Data Center</SelectItem>
                      <SelectItem value="loc-4">DR Site</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Vendor</Label>
                  <Input
                    placeholder="Enter vendor name"
                    value={assetForm.vendor}
                    onChange={(e) => setAssetForm({ ...assetForm, vendor: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Serial Number</Label>
                  <Input
                    placeholder="Enter serial number"
                    value={assetForm.serialNumber}
                    onChange={(e) => setAssetForm({ ...assetForm, serialNumber: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Purchase Date</Label>
                  <Input
                    type="date"
                    value={assetForm.purchaseDate}
                    onChange={(e) => setAssetForm({ ...assetForm, purchaseDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Purchase Cost</Label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    value={assetForm.purchaseCost}
                    onChange={(e) => setAssetForm({ ...assetForm, purchaseCost: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Warranty Expiry</Label>
                  <Input
                    type="date"
                    value={assetForm.warrantyExpiry}
                    onChange={(e) => setAssetForm({ ...assetForm, warrantyExpiry: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>License Type</Label>
                  <Input
                    placeholder="e.g., Perpetual, Subscription"
                    value={assetForm.licenseType}
                    onChange={(e) => setAssetForm({ ...assetForm, licenseType: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>License Expiry</Label>
                  <Input
                    type="date"
                    value={assetForm.licenseExpiry}
                    onChange={(e) => setAssetForm({ ...assetForm, licenseExpiry: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>IP Address</Label>
                  <Input
                    placeholder="e.g., 10.0.1.100"
                    value={assetForm.ipAddress}
                    onChange={(e) => setAssetForm({ ...assetForm, ipAddress: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Hostname</Label>
                  <Input
                    placeholder="e.g., srv-web-01"
                    value={assetForm.hostname}
                    onChange={(e) => setAssetForm({ ...assetForm, hostname: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Operating System</Label>
                  <Input
                    placeholder="e.g., Ubuntu Server"
                    value={assetForm.operatingSystem}
                    onChange={(e) => setAssetForm({ ...assetForm, operatingSystem: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Version</Label>
                  <Input
                    placeholder="e.g., 22.04 LTS"
                    value={assetForm.version}
                    onChange={(e) => setAssetForm({ ...assetForm, version: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Tags</Label>
                <Input
                  placeholder="Enter tags separated by commas"
                  value={assetForm.tags}
                  onChange={(e) => setAssetForm({ ...assetForm, tags: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Notes</Label>
                <Textarea
                  placeholder="Additional notes"
                  rows={3}
                  value={assetForm.notes}
                  onChange={(e) => setAssetForm({ ...assetForm, notes: e.target.value })}
                />
              </div>
            </div>
          </ScrollArea>
          <DialogFooter className="mt-4">
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateAsset} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Asset Confirmation */}
      <AlertDialog open={!!assetToDelete} onOpenChange={() => setAssetToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Asset</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{assetToDelete?.name}&quot;? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteAsset}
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

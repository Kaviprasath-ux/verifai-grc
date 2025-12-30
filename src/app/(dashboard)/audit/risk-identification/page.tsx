"use client";

import { useState } from "react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  AlertTriangle,
  Search,
  Plus,
  Filter,
  Eye,
  Edit,
  Shield,
  TrendingUp,
  Target,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  Loader2,
  Trash2,
} from "lucide-react";
import {
  auditRisks as initialAuditRisks,
  getAuditRisksByCategory,
  type AuditRisk,
} from "@/lib/dummy-data";
import { toast } from "sonner";

const riskLevelColors: Record<string, string> = {
  "Critical": "bg-red-100 text-red-700",
  "High": "bg-orange-100 text-orange-700",
  "Medium": "bg-amber-100 text-amber-700",
  "Low": "bg-green-100 text-green-700",
};

const statusColors: Record<string, string> = {
  "Active": "bg-blue-100 text-blue-700",
  "Under Review": "bg-amber-100 text-amber-700",
  "Mitigated": "bg-green-100 text-green-700",
  "Accepted": "bg-purple-100 text-purple-700",
};

const riskBarColors: Record<string, string> = {
  "Critical": "bg-red-500",
  "High": "bg-orange-500",
  "Medium": "bg-amber-500",
  "Low": "bg-green-500",
};

interface RiskFormData {
  name: string;
  description: string;
  category: string;
  department: string;
  likelihood: string;
  impact: string;
  owner: string;
  status: "Active" | "Under Review" | "Mitigated" | "Accepted";
}

const initialFormData: RiskFormData = {
  name: "",
  description: "",
  category: "",
  department: "",
  likelihood: "",
  impact: "",
  owner: "",
  status: "Active",
};

export default function RiskIdentificationPage() {
  const [risks, setRisks] = useState<AuditRisk[]>(initialAuditRisks);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [riskLevelFilter, setRiskLevelFilter] = useState("all");
  const [selectedRisk, setSelectedRisk] = useState<AuditRisk | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [editingRisk, setEditingRisk] = useState<AuditRisk | null>(null);
  const [deletingRisk, setDeletingRisk] = useState<AuditRisk | null>(null);
  const [formData, setFormData] = useState<RiskFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const risksByCategory = getAuditRisksByCategory();
  const categories = [...new Set(risks.map(r => r.category))];

  const filteredRisks = risks.filter(risk => {
    const matchesSearch = risk.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      risk.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || risk.category === categoryFilter;
    const matchesLevel = riskLevelFilter === "all" || risk.inherentRisk === riskLevelFilter;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const criticalCount = risks.filter(r => r.inherentRisk === "Critical").length;
  const highCount = risks.filter(r => r.inherentRisk === "High").length;
  const mitigatedCount = risks.filter(r => r.status === "Mitigated").length;
  const avgRiskScore = risks.reduce((sum, r) => sum + r.riskScore, 0) / risks.length;

  const getRiskTrend = (risk: AuditRisk) => {
    if (risk.residualRisk === risk.inherentRisk) return "stable";
    const levels = ["Low", "Medium", "High", "Critical"];
    return levels.indexOf(risk.residualRisk) < levels.indexOf(risk.inherentRisk) ? "down" : "up";
  };

  const calculateRiskLevel = (score: number): "Critical" | "High" | "Medium" | "Low" => {
    if (score >= 20) return "Critical";
    if (score >= 12) return "High";
    if (score >= 6) return "Medium";
    return "Low";
  };

  const handleOpenAddDialog = () => {
    setFormData(initialFormData);
    setShowAddDialog(true);
  };

  const handleOpenEditDialog = (risk: AuditRisk) => {
    setEditingRisk(risk);
    setFormData({
      name: risk.name,
      description: risk.description,
      category: risk.category,
      department: risk.department,
      likelihood: risk.likelihood.toString(),
      impact: risk.impact.toString(),
      owner: risk.owner,
      status: risk.status,
    });
    setShowEditDialog(true);
  };

  const handleOpenDeleteDialog = (risk: AuditRisk) => {
    setDeletingRisk(risk);
    setShowDeleteDialog(true);
  };

  const handleCreateRisk = async () => {
    if (!formData.name || !formData.category || !formData.likelihood || !formData.impact || !formData.owner) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const likelihood = parseInt(formData.likelihood);
      const impact = parseInt(formData.impact);
      const riskScore = likelihood * impact;
      const riskLevel = calculateRiskLevel(riskScore);

      const newRisk: AuditRisk = {
        id: `ar-${Date.now()}`,
        riskId: `AR-${String(risks.length + 1).padStart(3, "0")}`,
        name: formData.name,
        description: formData.description,
        category: formData.category,
        inherentRisk: riskLevel,
        residualRisk: riskLevel,
        likelihood,
        impact,
        riskScore,
        department: formData.department,
        owner: formData.owner,
        relatedAudits: [],
        mitigatingControls: [],
        lastAssessed: new Date().toISOString().split("T")[0],
        nextReview: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        status: formData.status,
        createdAt: new Date().toISOString().split("T")[0],
      };

      setRisks([newRisk, ...risks]);
      setShowAddDialog(false);
      setFormData(initialFormData);
      toast.success("Risk created successfully");
    } catch (error) {
      toast.error("Failed to create risk");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateRisk = async () => {
    if (!editingRisk || !formData.name || !formData.category || !formData.likelihood || !formData.impact || !formData.owner) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      const likelihood = parseInt(formData.likelihood);
      const impact = parseInt(formData.impact);
      const riskScore = likelihood * impact;
      const riskLevel = calculateRiskLevel(riskScore);

      const updatedRisk: AuditRisk = {
        ...editingRisk,
        name: formData.name,
        description: formData.description,
        category: formData.category,
        department: formData.department,
        likelihood,
        impact,
        riskScore,
        inherentRisk: riskLevel,
        owner: formData.owner,
        status: formData.status,
        lastAssessed: new Date().toISOString().split("T")[0],
      };

      setRisks(risks.map(r => r.id === editingRisk.id ? updatedRisk : r));
      setShowEditDialog(false);
      setEditingRisk(null);
      setFormData(initialFormData);
      toast.success("Risk updated successfully");
    } catch (error) {
      toast.error("Failed to update risk");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteRisk = async () => {
    if (!deletingRisk) return;

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));

      setRisks(risks.filter(r => r.id !== deletingRisk.id));
      setShowDeleteDialog(false);
      setDeletingRisk(null);
      toast.success("Risk deleted successfully");
    } catch (error) {
      toast.error("Failed to delete risk");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Risk Identification"
        description="Identify, assess, and prioritize risks for audit planning"
      >
        <Button onClick={handleOpenAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Identify Risk
        </Button>
      </PageHeader>

      {/* Risk Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Risks</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{risks.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              In audit universe
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Critical/High</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalCount + highCount}</div>
            <div className="flex gap-1 mt-1">
              <Badge className="bg-red-100 text-red-700 text-xs">{criticalCount} Critical</Badge>
              <Badge className="bg-orange-100 text-orange-700 text-xs">{highCount} High</Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Mitigated</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{mitigatedCount}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Risks with effective controls
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg Risk Score</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgRiskScore.toFixed(1)}</div>
            <Progress value={(avgRiskScore / 25) * 100} className="h-2 mt-2" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="list" className="space-y-4">
        <TabsList>
          <TabsTrigger value="list">Risk List</TabsTrigger>
          <TabsTrigger value="matrix">Risk Matrix</TabsTrigger>
          <TabsTrigger value="categories">By Category</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-4">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-[200px]">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search risks..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Select value={riskLevelFilter} onValueChange={setRiskLevelFilter}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Risk Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Levels</SelectItem>
                    <SelectItem value="Critical">Critical</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Risk Table */}
          <Card>
            <CardContent className="pt-4">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Risk ID</TableHead>
                    <TableHead>Risk Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Inherent</TableHead>
                    <TableHead>Residual</TableHead>
                    <TableHead>Trend</TableHead>
                    <TableHead>Score</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Owner</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRisks.map((risk) => {
                    const trend = getRiskTrend(risk);
                    return (
                      <TableRow key={risk.id}>
                        <TableCell className="font-mono text-sm">{risk.riskId}</TableCell>
                        <TableCell>
                          <div className="max-w-[200px]">
                            <p className="font-medium truncate">{risk.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{risk.description}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{risk.category}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={riskLevelColors[risk.inherentRisk]}>{risk.inherentRisk}</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={riskLevelColors[risk.residualRisk]}>{risk.residualRisk}</Badge>
                        </TableCell>
                        <TableCell>
                          {trend === "down" && (
                            <div className="flex items-center gap-1 text-green-600">
                              <ArrowDownRight className="h-4 w-4" />
                              <span className="text-xs">Decreasing</span>
                            </div>
                          )}
                          {trend === "up" && (
                            <div className="flex items-center gap-1 text-red-600">
                              <ArrowUpRight className="h-4 w-4" />
                              <span className="text-xs">Increasing</span>
                            </div>
                          )}
                          {trend === "stable" && (
                            <div className="flex items-center gap-1 text-muted-foreground">
                              <Minus className="h-4 w-4" />
                              <span className="text-xs">Stable</span>
                            </div>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{risk.riskScore}</span>
                            <Progress value={(risk.riskScore / 25) * 100} className="w-12 h-2" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[risk.status]}>{risk.status}</Badge>
                        </TableCell>
                        <TableCell className="text-sm">{risk.owner}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="sm" onClick={() => setSelectedRisk(risk)}>
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleOpenEditDialog(risk)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" onClick={() => handleOpenDeleteDialog(risk)}>
                              <Trash2 className="h-4 w-4 text-destructive" />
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
        </TabsContent>

        <TabsContent value="matrix" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Risk Assessment Matrix</CardTitle>
              <CardDescription>Visual representation of risks by likelihood and impact</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-6 gap-1">
                {/* Header row */}
                <div className="p-2 text-center text-sm font-medium text-muted-foreground"></div>
                {[1, 2, 3, 4, 5].map((impact) => (
                  <div key={impact} className="p-2 text-center text-sm font-medium border-b">
                    Impact {impact}
                  </div>
                ))}

                {/* Risk matrix rows */}
                {[5, 4, 3, 2, 1].map((likelihood) => (
                  <>
                    <div key={`label-${likelihood}`} className="p-2 text-sm font-medium flex items-center border-r">
                      Likelihood {likelihood}
                    </div>
                    {[1, 2, 3, 4, 5].map((impact) => {
                      const score = likelihood * impact;
                      const cellRisks = risks.filter(r => r.likelihood === likelihood && r.impact === impact);
                      let bgColor = "bg-green-50";
                      if (score >= 20) bgColor = "bg-red-100";
                      else if (score >= 12) bgColor = "bg-orange-100";
                      else if (score >= 6) bgColor = "bg-amber-100";

                      return (
                        <div
                          key={`${likelihood}-${impact}`}
                          className={`p-2 min-h-[80px] ${bgColor} border rounded flex flex-col items-center justify-center`}
                        >
                          <span className="text-lg font-bold text-muted-foreground">{score}</span>
                          {cellRisks.length > 0 && (
                            <Badge variant="secondary" className="mt-1 text-xs">
                              {cellRisks.length} risk{cellRisks.length > 1 ? "s" : ""}
                            </Badge>
                          )}
                        </div>
                      );
                    })}
                  </>
                ))}
              </div>

              {/* Legend */}
              <div className="flex gap-4 mt-4 justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-100 border rounded" />
                  <span className="text-sm">Low (1-5)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-amber-100 border rounded" />
                  <span className="text-sm">Medium (6-11)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-100 border rounded" />
                  <span className="text-sm">High (12-19)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-100 border rounded" />
                  <span className="text-sm">Critical (20-25)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="categories" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {risksByCategory.map((category) => (
              <Card key={category.category}>
                <CardHeader>
                  <CardTitle className="text-base">{category.category}</CardTitle>
                  <CardDescription>{category.count} identified risks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {/* Risk distribution bar */}
                    <div className="flex h-4 rounded overflow-hidden">
                      {category.criticalCount > 0 && (
                        <div
                          className="bg-red-500"
                          style={{ width: `${(category.criticalCount / category.count) * 100}%` }}
                        />
                      )}
                      {category.highCount > 0 && (
                        <div
                          className="bg-orange-500"
                          style={{ width: `${(category.highCount / category.count) * 100}%` }}
                        />
                      )}
                      <div
                        className="bg-amber-500"
                        style={{ width: `${((category.count - category.criticalCount - category.highCount) / category.count) * 100}%` }}
                      />
                    </div>

                    {/* Risk counts */}
                    <div className="flex gap-2 text-sm">
                      {category.criticalCount > 0 && (
                        <Badge className="bg-red-100 text-red-700">{category.criticalCount} Critical</Badge>
                      )}
                      {category.highCount > 0 && (
                        <Badge className="bg-orange-100 text-orange-700">{category.highCount} High</Badge>
                      )}
                      {category.count - category.criticalCount - category.highCount > 0 && (
                        <Badge className="bg-amber-100 text-amber-700">
                          {category.count - category.criticalCount - category.highCount} Medium/Low
                        </Badge>
                      )}
                    </div>

                    {/* Related risks */}
                    <div className="pt-2 border-t">
                      <p className="text-xs text-muted-foreground mb-2">Top Risks:</p>
                      {risks
                        .filter(r => r.category === category.category)
                        .slice(0, 2)
                        .map((risk) => (
                          <div key={risk.id} className="flex items-center gap-2 text-sm py-1">
                            <div className={`w-2 h-2 rounded-full ${riskBarColors[risk.inherentRisk]}`} />
                            <span className="truncate flex-1">{risk.name}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Risk Detail Dialog */}
      <Dialog open={!!selectedRisk} onOpenChange={() => setSelectedRisk(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Risk Details - {selectedRisk?.riskId}</DialogTitle>
          </DialogHeader>
          {selectedRisk && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Risk Name</p>
                <p className="font-medium">{selectedRisk.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Description</p>
                <p className="text-sm mt-1">{selectedRisk.description}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Category</p>
                  <Badge variant="outline">{selectedRisk.category}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Department</p>
                  <p className="font-medium">{selectedRisk.department}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Inherent Risk</p>
                  <Badge className={riskLevelColors[selectedRisk.inherentRisk]}>{selectedRisk.inherentRisk}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Residual Risk</p>
                  <Badge className={riskLevelColors[selectedRisk.residualRisk]}>{selectedRisk.residualRisk}</Badge>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Likelihood</p>
                  <p className="font-medium">{selectedRisk.likelihood} / 5</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Impact</p>
                  <p className="font-medium">{selectedRisk.impact} / 5</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Risk Score</p>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{selectedRisk.riskScore}</span>
                    <Progress value={(selectedRisk.riskScore / 25) * 100} className="w-20 h-2" />
                  </div>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={statusColors[selectedRisk.status]}>{selectedRisk.status}</Badge>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Owner</p>
                <p className="font-medium">{selectedRisk.owner}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Mitigating Controls</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRisk.mitigatingControls.map((control, i) => (
                    <Badge key={i} variant="outline">{control}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Related Audits</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRisk.relatedAudits.map((auditId, i) => (
                    <Badge key={i} variant="secondary">{auditId}</Badge>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2 border-t">
                <div>
                  <p className="text-sm text-muted-foreground">Last Assessed</p>
                  <p className="font-medium">{new Date(selectedRisk.lastAssessed).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Next Review</p>
                  <p className="font-medium">{new Date(selectedRisk.nextReview).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Risk Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Identify New Risk</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Risk Name *</Label>
              <Input
                placeholder="Enter risk name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the risk..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={formData.department} onValueChange={(value) => setFormData({ ...formData, department: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Information Technology">Information Technology</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Legal">Legal</SelectItem>
                    <SelectItem value="Human Resources">Human Resources</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Likelihood (1-5) *</Label>
                <Select value={formData.likelihood} onValueChange={(value) => setFormData({ ...formData, likelihood: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map(n => (
                      <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Impact (1-5) *</Label>
                <Select value={formData.impact} onValueChange={(value) => setFormData({ ...formData, impact: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map(n => (
                      <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Risk Owner *</Label>
              <Input
                placeholder="Enter owner name or title"
                value={formData.owner}
                onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Mitigated">Mitigated</SelectItem>
                  <SelectItem value="Accepted">Accepted</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddDialog(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleCreateRisk} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create Risk
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Risk Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Risk - {editingRisk?.riskId}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Risk Name *</Label>
              <Input
                placeholder="Enter risk name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                placeholder="Describe the risk..."
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Category *</Label>
                <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={formData.department} onValueChange={(value) => setFormData({ ...formData, department: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Information Technology">Information Technology</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Legal">Legal</SelectItem>
                    <SelectItem value="Human Resources">Human Resources</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Likelihood (1-5) *</Label>
                <Select value={formData.likelihood} onValueChange={(value) => setFormData({ ...formData, likelihood: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map(n => (
                      <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Impact (1-5) *</Label>
                <Select value={formData.impact} onValueChange={(value) => setFormData({ ...formData, impact: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5].map(n => (
                      <SelectItem key={n} value={n.toString()}>{n}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Risk Owner *</Label>
              <Input
                placeholder="Enter owner name or title"
                value={formData.owner}
                onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Status</Label>
              <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="Under Review">Under Review</SelectItem>
                  <SelectItem value="Mitigated">Mitigated</SelectItem>
                  <SelectItem value="Accepted">Accepted</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button onClick={handleUpdateRisk} disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Update Risk
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the risk "{deletingRisk?.name}" ({deletingRisk?.riskId}). This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteRisk}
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

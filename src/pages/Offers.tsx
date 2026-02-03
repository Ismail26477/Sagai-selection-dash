import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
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
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Percent, Tag, Calendar, Gift } from "lucide-react";

interface Offer {
  id: string;
  code: string;
  name: string;
  type: "percentage" | "flat";
  value: number;
  minOrder: number;
  maxDiscount: number;
  category: string;
  startDate: string;
  endDate: string;
  usageLimit: number;
  usedCount: number;
  isActive: boolean;
}

const initialOffers: Offer[] = [
  {
    id: "1",
    code: "WELCOME20",
    name: "Welcome Offer",
    type: "percentage",
    value: 20,
    minOrder: 1000,
    maxDiscount: 500,
    category: "All",
    startDate: "2024-01-01",
    endDate: "2024-03-31",
    usageLimit: 1000,
    usedCount: 245,
    isActive: true,
  },
  {
    id: "2",
    code: "ETHNIC500",
    name: "Ethnic Wear Special",
    type: "flat",
    value: 500,
    minOrder: 3000,
    maxDiscount: 500,
    category: "Ethnic Wear",
    startDate: "2024-01-15",
    endDate: "2024-02-15",
    usageLimit: 500,
    usedCount: 120,
    isActive: true,
  },
  {
    id: "3",
    code: "REPUBLIC26",
    name: "Republic Day Sale",
    type: "percentage",
    value: 26,
    minOrder: 2000,
    maxDiscount: 1000,
    category: "All",
    startDate: "2024-01-20",
    endDate: "2024-01-31",
    usageLimit: 2000,
    usedCount: 850,
    isActive: false,
  },
  {
    id: "4",
    code: "FLAT200",
    name: "Flat ₹200 Off",
    type: "flat",
    value: 200,
    minOrder: 999,
    maxDiscount: 200,
    category: "Western Wear",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
    usageLimit: 5000,
    usedCount: 1200,
    isActive: true,
  },
];

const emptyOffer: Omit<Offer, "id"> = {
  code: "",
  name: "",
  type: "percentage",
  value: 0,
  minOrder: 0,
  maxDiscount: 0,
  category: "All",
  startDate: "",
  endDate: "",
  usageLimit: 100,
  usedCount: 0,
  isActive: true,
};

export default function Offers() {
  const [offers, setOffers] = useState<Offer[]>(initialOffers);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);
  const [formData, setFormData] = useState<Omit<Offer, "id">>(emptyOffer);

  const handleSubmit = () => {
    if (editingOffer) {
      setOffers(offers.map((o) => (o.id === editingOffer.id ? { ...formData, id: editingOffer.id } : o)));
    } else {
      setOffers([...offers, { ...formData, id: Date.now().toString() }]);
    }
    resetForm();
  };

  const handleEdit = (offer: Offer) => {
    setEditingOffer(offer);
    setFormData({ ...offer });
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setOffers(offers.filter((o) => o.id !== id));
  };

  const toggleActive = (id: string) => {
    setOffers(offers.map((o) => (o.id === id ? { ...o, isActive: !o.isActive } : o)));
  };

  const resetForm = () => {
    setFormData(emptyOffer);
    setEditingOffer(null);
    setDialogOpen(false);
  };

  const activeOffers = offers.filter((o) => o.isActive).length;
  const totalUsage = offers.reduce((sum, o) => sum + o.usedCount, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Offers & Discounts</h1>
            <p className="text-muted-foreground">Manage coupon codes and promotions</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => { if (!open) resetForm(); else setDialogOpen(true); }}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Create Offer
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>{editingOffer ? "Edit Offer" : "Create New Offer"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Coupon Code</Label>
                    <Input
                      placeholder="SAVE20"
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Offer Name</Label>
                    <Input
                      placeholder="Summer Sale"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Discount Type</Label>
                    <Select
                      value={formData.type}
                      onValueChange={(val) => setFormData({ ...formData, type: val as "percentage" | "flat" })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="percentage">Percentage (%)</SelectItem>
                        <SelectItem value="flat">Flat Amount (₹)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Discount Value</Label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={formData.value || ""}
                      onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Min Order (₹)</Label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={formData.minOrder || ""}
                      onChange={(e) => setFormData({ ...formData, minOrder: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Max Discount (₹)</Label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={formData.maxDiscount || ""}
                      onChange={(e) => setFormData({ ...formData, maxDiscount: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Start Date</Label>
                    <Input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>End Date</Label>
                    <Input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(val) => setFormData({ ...formData, category: val })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Categories</SelectItem>
                        <SelectItem value="Ethnic Wear">Ethnic Wear</SelectItem>
                        <SelectItem value="Western Wear">Western Wear</SelectItem>
                        <SelectItem value="Bottom Wear">Bottom Wear</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Usage Limit</Label>
                    <Input
                      type="number"
                      placeholder="100"
                      value={formData.usageLimit || ""}
                      onChange={(e) => setFormData({ ...formData, usageLimit: Number(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-3 pt-4">
                  <Button variant="outline" onClick={resetForm}>Cancel</Button>
                  <Button onClick={handleSubmit} disabled={!formData.code || !formData.name}>
                    {editingOffer ? "Save Changes" : "Create Offer"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Gift className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{offers.length}</div>
                  <p className="text-sm text-muted-foreground">Total Offers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Tag className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{activeOffers}</div>
                  <p className="text-sm text-muted-foreground">Active Offers</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Percent className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{totalUsage}</div>
                  <p className="text-sm text-muted-foreground">Total Usage</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Calendar className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{offers.filter((o) => new Date(o.endDate) < new Date()).length}</div>
                  <p className="text-sm text-muted-foreground">Expired</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">All Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Code</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Discount</TableHead>
                    <TableHead>Min Order</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Validity</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {offers.map((offer) => (
                    <TableRow key={offer.id}>
                      <TableCell className="font-mono font-semibold">{offer.code}</TableCell>
                      <TableCell>{offer.name}</TableCell>
                      <TableCell>
                        {offer.type === "percentage" ? `${offer.value}%` : `₹${offer.value}`}
                        {offer.type === "percentage" && (
                          <span className="text-xs text-muted-foreground block">
                            Max ₹{offer.maxDiscount}
                          </span>
                        )}
                      </TableCell>
                      <TableCell>₹{offer.minOrder.toLocaleString("en-IN")}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{offer.category}</Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        <div>{offer.startDate}</div>
                        <div className="text-muted-foreground">to {offer.endDate}</div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {offer.usedCount} / {offer.usageLimit}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={offer.isActive}
                          onCheckedChange={() => toggleActive(offer.id)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button size="sm" variant="ghost" onClick={() => handleEdit(offer)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => handleDelete(offer.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

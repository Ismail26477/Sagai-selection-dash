import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus, Edit, Trash2, Truck, MapPin, IndianRupee, Package } from "lucide-react";

interface ShippingZone {
  id: string;
  name: string;
  states: string[];
  baseCost: number;
  freeShippingMinimum: number;
  estimatedDays: string;
  isActive: boolean;
}

interface DeliveryPartner {
  id: string;
  name: string;
  trackingUrl: string;
  isActive: boolean;
}

const initialZones: ShippingZone[] = [
  {
    id: "1",
    name: "Metro Cities",
    states: ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad"],
    baseCost: 49,
    freeShippingMinimum: 999,
    estimatedDays: "2-3 days",
    isActive: true,
  },
  {
    id: "2",
    name: "Tier 2 Cities",
    states: ["Pune", "Ahmedabad", "Jaipur", "Lucknow", "Chandigarh", "Kochi"],
    baseCost: 79,
    freeShippingMinimum: 1499,
    estimatedDays: "3-5 days",
    isActive: true,
  },
  {
    id: "3",
    name: "Rest of India",
    states: ["All other states"],
    baseCost: 99,
    freeShippingMinimum: 1999,
    estimatedDays: "5-7 days",
    isActive: true,
  },
  {
    id: "4",
    name: "Remote Areas",
    states: ["North East", "J&K", "Ladakh", "Andaman"],
    baseCost: 149,
    freeShippingMinimum: 2499,
    estimatedDays: "7-10 days",
    isActive: true,
  },
];

const initialPartners: DeliveryPartner[] = [
  { id: "1", name: "Delhivery", trackingUrl: "https://www.delhivery.com/track/package/", isActive: true },
  { id: "2", name: "BlueDart", trackingUrl: "https://www.bluedart.com/tracking/", isActive: true },
  { id: "3", name: "DTDC", trackingUrl: "https://www.dtdc.in/tracking.asp?", isActive: false },
  { id: "4", name: "India Post", trackingUrl: "https://www.indiapost.gov.in/", isActive: true },
];

const emptyZone: Omit<ShippingZone, "id"> = {
  name: "",
  states: [],
  baseCost: 0,
  freeShippingMinimum: 0,
  estimatedDays: "",
  isActive: true,
};

export default function Shipping() {
  const [zones, setZones] = useState<ShippingZone[]>(initialZones);
  const [partners, setPartners] = useState<DeliveryPartner[]>(initialPartners);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingZone, setEditingZone] = useState<ShippingZone | null>(null);
  const [formData, setFormData] = useState<Omit<ShippingZone, "id">>(emptyZone);
  const [statesInput, setStatesInput] = useState("");

  const handleSubmit = () => {
    const newZone = {
      ...formData,
      states: statesInput.split(",").map((s) => s.trim()).filter(Boolean),
    };
    
    if (editingZone) {
      setZones(zones.map((z) => (z.id === editingZone.id ? { ...newZone, id: editingZone.id } : z)));
    } else {
      setZones([...zones, { ...newZone, id: Date.now().toString() }]);
    }
    resetForm();
  };

  const handleEdit = (zone: ShippingZone) => {
    setEditingZone(zone);
    setFormData({ ...zone });
    setStatesInput(zone.states.join(", "));
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setZones(zones.filter((z) => z.id !== id));
  };

  const toggleZone = (id: string) => {
    setZones(zones.map((z) => (z.id === id ? { ...z, isActive: !z.isActive } : z)));
  };

  const togglePartner = (id: string) => {
    setPartners(partners.map((p) => (p.id === id ? { ...p, isActive: !p.isActive } : p)));
  };

  const resetForm = () => {
    setFormData(emptyZone);
    setStatesInput("");
    setEditingZone(null);
    setDialogOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Shipping & Delivery</h1>
          <p className="text-muted-foreground">Configure shipping zones, rates, and delivery partners</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{zones.length}</div>
                  <p className="text-sm text-muted-foreground">Shipping Zones</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <IndianRupee className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">₹{Math.min(...zones.map((z) => z.baseCost))}</div>
                  <p className="text-sm text-muted-foreground">Min Shipping</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Package className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">₹{Math.min(...zones.map((z) => z.freeShippingMinimum))}</div>
                  <p className="text-sm text-muted-foreground">Free Ship Min</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Truck className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{partners.filter((p) => p.isActive).length}</div>
                  <p className="text-sm text-muted-foreground">Active Partners</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Shipping Zones</CardTitle>
              <CardDescription>Configure delivery zones and pricing</CardDescription>
            </div>
            <Dialog open={dialogOpen} onOpenChange={(open) => { if (!open) resetForm(); else setDialogOpen(true); }}>
              <DialogTrigger asChild>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add Zone
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{editingZone ? "Edit Zone" : "Add Shipping Zone"}</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label>Zone Name</Label>
                    <Input
                      placeholder="e.g., Metro Cities"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>States/Cities (comma-separated)</Label>
                    <Input
                      placeholder="Delhi, Mumbai, Bangalore"
                      value={statesInput}
                      onChange={(e) => setStatesInput(e.target.value)}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Base Shipping Cost (₹)</Label>
                      <Input
                        type="number"
                        value={formData.baseCost || ""}
                        onChange={(e) => setFormData({ ...formData, baseCost: Number(e.target.value) })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Free Shipping Min (₹)</Label>
                      <Input
                        type="number"
                        value={formData.freeShippingMinimum || ""}
                        onChange={(e) => setFormData({ ...formData, freeShippingMinimum: Number(e.target.value) })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Estimated Delivery</Label>
                    <Input
                      placeholder="e.g., 2-3 days"
                      value={formData.estimatedDays}
                      onChange={(e) => setFormData({ ...formData, estimatedDays: e.target.value })}
                    />
                  </div>
                  <div className="flex justify-end gap-3 pt-4">
                    <Button variant="outline" onClick={resetForm}>Cancel</Button>
                    <Button onClick={handleSubmit} disabled={!formData.name}>
                      {editingZone ? "Save Changes" : "Add Zone"}
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Zone</TableHead>
                    <TableHead>Coverage</TableHead>
                    <TableHead>Base Cost</TableHead>
                    <TableHead>Free Shipping</TableHead>
                    <TableHead>Est. Delivery</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {zones.map((zone) => (
                    <TableRow key={zone.id}>
                      <TableCell className="font-medium">{zone.name}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1 max-w-xs">
                          {zone.states.slice(0, 3).map((state) => (
                            <Badge key={state} variant="outline" className="text-xs">
                              {state}
                            </Badge>
                          ))}
                          {zone.states.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{zone.states.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>₹{zone.baseCost}</TableCell>
                      <TableCell>Above ₹{zone.freeShippingMinimum.toLocaleString("en-IN")}</TableCell>
                      <TableCell>{zone.estimatedDays}</TableCell>
                      <TableCell>
                        <Switch checked={zone.isActive} onCheckedChange={() => toggleZone(zone.id)} />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button size="sm" variant="ghost" onClick={() => handleEdit(zone)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => handleDelete(zone.id)}>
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

        <Card>
          <CardHeader>
            <CardTitle>Delivery Partners</CardTitle>
            <CardDescription>Manage courier and logistics partners</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Partner</TableHead>
                    <TableHead>Tracking URL</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {partners.map((partner) => (
                    <TableRow key={partner.id}>
                      <TableCell className="font-medium">{partner.name}</TableCell>
                      <TableCell className="text-muted-foreground text-sm font-mono">
                        {partner.trackingUrl}
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={partner.isActive}
                          onCheckedChange={() => togglePartner(partner.id)}
                        />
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

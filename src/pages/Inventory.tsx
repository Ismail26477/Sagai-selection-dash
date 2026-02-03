import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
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
import { Label } from "@/components/ui/label";
import { Search, Plus, Minus, AlertTriangle, Package, TrendingDown, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface InventoryItem {
  id: string;
  productName: string;
  sku: string;
  category: string;
  sizeStock: { size: string; quantity: number }[];
  totalStock: number;
  lowStockThreshold: number;
  lastUpdated: string;
}

const initialInventory: InventoryItem[] = [
  {
    id: "1",
    productName: "Silk Saree - Royal Blue",
    sku: "SAR-001",
    category: "Ethnic Wear",
    sizeStock: [{ size: "Free", quantity: 25 }],
    totalStock: 25,
    lowStockThreshold: 10,
    lastUpdated: "2024-01-15",
  },
  {
    id: "2",
    productName: "Designer Kurti Set",
    sku: "KUR-002",
    category: "Ethnic Wear",
    sizeStock: [
      { size: "S", quantity: 12 },
      { size: "M", quantity: 18 },
      { size: "L", quantity: 8 },
      { size: "XL", quantity: 4 },
    ],
    totalStock: 42,
    lowStockThreshold: 15,
    lastUpdated: "2024-01-14",
  },
  {
    id: "3",
    productName: "Party Dress - Black",
    sku: "DRS-003",
    category: "Western Wear",
    sizeStock: [
      { size: "XS", quantity: 0 },
      { size: "S", quantity: 0 },
      { size: "M", quantity: 0 },
      { size: "L", quantity: 0 },
    ],
    totalStock: 0,
    lowStockThreshold: 10,
    lastUpdated: "2024-01-10",
  },
  {
    id: "4",
    productName: "Anarkali Suit - Maroon",
    sku: "ANK-004",
    category: "Ethnic Wear",
    sizeStock: [
      { size: "S", quantity: 5 },
      { size: "M", quantity: 8 },
      { size: "L", quantity: 3 },
      { size: "XL", quantity: 2 },
    ],
    totalStock: 18,
    lowStockThreshold: 20,
    lastUpdated: "2024-01-13",
  },
  {
    id: "5",
    productName: "High Waist Palazzo",
    sku: "PAL-005",
    category: "Bottom Wear",
    sizeStock: [
      { size: "S", quantity: 15 },
      { size: "M", quantity: 20 },
      { size: "L", quantity: 18 },
      { size: "XL", quantity: 10 },
      { size: "XXL", quantity: 2 },
    ],
    totalStock: 65,
    lowStockThreshold: 20,
    lastUpdated: "2024-01-15",
  },
];

export default function Inventory() {
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<InventoryItem | null>(null);
  const [stockAdjustment, setStockAdjustment] = useState<{ size: string; qty: number }>({ size: "", qty: 0 });

  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filter === "all") return matchesSearch;
    if (filter === "lowStock") return matchesSearch && item.totalStock > 0 && item.totalStock <= item.lowStockThreshold;
    if (filter === "outOfStock") return matchesSearch && item.totalStock === 0;
    return matchesSearch;
  });

  const lowStockCount = inventory.filter((i) => i.totalStock > 0 && i.totalStock <= i.lowStockThreshold).length;
  const outOfStockCount = inventory.filter((i) => i.totalStock === 0).length;
  const totalItems = inventory.reduce((sum, i) => sum + i.totalStock, 0);

  const adjustStock = (itemId: string, size: string, adjustment: number) => {
    setInventory(
      inventory.map((item) => {
        if (item.id === itemId) {
          const newSizeStock = item.sizeStock.map((s) =>
            s.size === size ? { ...s, quantity: Math.max(0, s.quantity + adjustment) } : s
          );
          const newTotal = newSizeStock.reduce((sum, s) => sum + s.quantity, 0);
          return { ...item, sizeStock: newSizeStock, totalStock: newTotal, lastUpdated: new Date().toISOString().split("T")[0] };
        }
        return item;
      })
    );
  };

  const getStockStatus = (item: InventoryItem) => {
    if (item.totalStock === 0) return { label: "Out of Stock", color: "bg-red-100 text-red-800" };
    if (item.totalStock <= item.lowStockThreshold) return { label: "Low Stock", color: "bg-amber-100 text-amber-800" };
    return { label: "In Stock", color: "bg-emerald-100 text-emerald-800" };
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Inventory</h1>
          <p className="text-muted-foreground">Track and manage stock levels</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Package className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{totalItems}</div>
                  <p className="text-sm text-muted-foreground">Total Units</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <TrendingDown className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-amber-600">{lowStockCount}</div>
                  <p className="text-sm text-muted-foreground">Low Stock Items</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertTriangle className="h-5 w-5 text-red-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-600">{outOfStockCount}</div>
                  <p className="text-sm text-muted-foreground">Out of Stock</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-emerald-600">{inventory.length - lowStockCount - outOfStockCount}</div>
                  <p className="text-sm text-muted-foreground">Healthy Stock</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-lg">Stock Management</CardTitle>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search by name or SKU..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-full sm:w-64"
                  />
                </div>
                <Select value={filter} onValueChange={setFilter}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Items</SelectItem>
                    <SelectItem value="lowStock">Low Stock</SelectItem>
                    <SelectItem value="outOfStock">Out of Stock</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>SKU</TableHead>
                    <TableHead>Size-wise Stock</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => {
                    const status = getStockStatus(item);
                    const stockPercentage = (item.totalStock / (item.lowStockThreshold * 3)) * 100;
                    
                    return (
                      <TableRow key={item.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{item.productName}</p>
                            <p className="text-xs text-muted-foreground">{item.category}</p>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{item.sku}</TableCell>
                        <TableCell>
                          <div className="flex flex-wrap gap-1">
                            {item.sizeStock.map((s) => (
                              <span
                                key={s.size}
                                className={`text-xs px-2 py-1 rounded ${
                                  s.quantity === 0
                                    ? "bg-red-100 text-red-700"
                                    : s.quantity < 5
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-muted text-muted-foreground"
                                }`}
                              >
                                {s.size}: {s.quantity}
                              </span>
                            ))}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <span className="font-semibold">{item.totalStock}</span>
                            <Progress value={Math.min(stockPercentage, 100)} className="h-1.5 w-20" />
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={status.color}>{status.label}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button size="sm" variant="outline" onClick={() => setSelectedItem(item)}>
                                Adjust Stock
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Adjust Stock - {item.productName}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4 py-4">
                                {item.sizeStock.map((s) => (
                                  <div key={s.size} className="flex items-center justify-between">
                                    <div>
                                      <Label>Size {s.size}</Label>
                                      <p className="text-sm text-muted-foreground">Current: {s.quantity}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => adjustStock(item.id, s.size, -1)}
                                        disabled={s.quantity === 0}
                                      >
                                        <Minus className="h-4 w-4" />
                                      </Button>
                                      <span className="w-12 text-center font-medium">{s.quantity}</span>
                                      <Button
                                        size="sm"
                                        variant="outline"
                                        onClick={() => adjustStock(item.id, s.size, 1)}
                                      >
                                        <Plus className="h-4 w-4" />
                                      </Button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </DialogContent>
                          </Dialog>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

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
import { Search, FileText, Package, Eye, Truck } from "lucide-react";

type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled" | "returned";

interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  email: string;
  phone: string;
  address: string;
  items: { name: string; qty: number; price: number; size: string }[];
  total: number;
  status: OrderStatus;
  trackingId: string;
  date: string;
  paymentMethod: string;
}

const initialOrders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    customer: "Priya Sharma",
    email: "priya@email.com",
    phone: "+91 98765 43210",
    address: "123 MG Road, Bangalore, Karnataka 560001",
    items: [
      { name: "Silk Saree - Royal Blue", qty: 1, price: 4500, size: "Free" },
      { name: "Designer Kurti Set", qty: 2, price: 1800, size: "M" },
    ],
    total: 8100,
    status: "pending",
    trackingId: "",
    date: "2024-01-15",
    paymentMethod: "UPI",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    customer: "Anjali Patel",
    email: "anjali@email.com",
    phone: "+91 87654 32109",
    address: "456 Park Street, Mumbai, Maharashtra 400001",
    items: [{ name: "Anarkali Suit - Maroon", qty: 1, price: 3200, size: "L" }],
    total: 3200,
    status: "confirmed",
    trackingId: "",
    date: "2024-01-14",
    paymentMethod: "Card",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    customer: "Meera Reddy",
    email: "meera@email.com",
    phone: "+91 76543 21098",
    address: "789 Anna Salai, Chennai, Tamil Nadu 600002",
    items: [
      { name: "Party Dress - Black", qty: 1, price: 2800, size: "S" },
      { name: "Co-ord Set - Pink", qty: 1, price: 1500, size: "M" },
    ],
    total: 4300,
    status: "shipped",
    trackingId: "SHIP123456789",
    date: "2024-01-13",
    paymentMethod: "COD",
  },
  {
    id: "4",
    orderNumber: "ORD-2024-004",
    customer: "Kavitha Nair",
    email: "kavitha@email.com",
    phone: "+91 65432 10987",
    address: "321 MG Marg, Kochi, Kerala 682001",
    items: [{ name: "Lehenga Choli - Red", qty: 1, price: 12000, size: "M" }],
    total: 12000,
    status: "delivered",
    trackingId: "SHIP987654321",
    date: "2024-01-10",
    paymentMethod: "UPI",
  },
  {
    id: "5",
    orderNumber: "ORD-2024-005",
    customer: "Sunita Verma",
    email: "sunita@email.com",
    phone: "+91 54321 09876",
    address: "654 Civil Lines, Delhi 110001",
    items: [{ name: "Palazzo Pants - Beige", qty: 2, price: 800, size: "L" }],
    total: 1600,
    status: "cancelled",
    trackingId: "",
    date: "2024-01-12",
    paymentMethod: "Card",
  },
];

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  shipped: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  delivered: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  returned: "bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400",
};

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [trackingInput, setTrackingInput] = useState<Record<string, string>>({});

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const updateStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o)));
  };

  const updateTrackingId = (orderId: string) => {
    const tracking = trackingInput[orderId];
    if (tracking) {
      setOrders(orders.map((o) => (o.id === orderId ? { ...o, trackingId: tracking } : o)));
      setTrackingInput({ ...trackingInput, [orderId]: "" });
    }
  };

  const printInvoice = (order: Order) => {
    const invoiceWindow = window.open("", "_blank");
    if (!invoiceWindow) return;

    const invoiceHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Invoice - ${order.orderNumber}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
          .header { text-align: center; border-bottom: 2px solid #d4a574; padding-bottom: 20px; margin-bottom: 30px; }
          .header h1 { color: #d4a574; margin: 0; }
          .header p { color: #666; margin: 5px 0; }
          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 30px; }
          .info-section h3 { color: #333; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
          .info-section p { margin: 5px 0; color: #555; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
          th { background: #f5f5f5; padding: 12px; text-align: left; border-bottom: 2px solid #ddd; }
          td { padding: 12px; border-bottom: 1px solid #eee; }
          .total-row { font-weight: bold; font-size: 1.1em; background: #fef7f0; }
          .footer { text-align: center; color: #888; font-size: 12px; margin-top: 40px; padding-top: 20px; border-top: 1px solid #ddd; }
          @media print { body { padding: 20px; } }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>✨ Sagai Selection</h1>
          <p>Premium Women's Fashion</p>
          <p>Invoice</p>
        </div>
        <div class="info-grid">
          <div class="info-section">
            <h3>Order Details</h3>
            <p><strong>Order No:</strong> ${order.orderNumber}</p>
            <p><strong>Date:</strong> ${order.date}</p>
            <p><strong>Payment:</strong> ${order.paymentMethod}</p>
            <p><strong>Status:</strong> ${order.status.toUpperCase()}</p>
            ${order.trackingId ? `<p><strong>Tracking:</strong> ${order.trackingId}</p>` : ""}
          </div>
          <div class="info-section">
            <h3>Customer Details</h3>
            <p><strong>Name:</strong> ${order.customer}</p>
            <p><strong>Email:</strong> ${order.email}</p>
            <p><strong>Phone:</strong> ${order.phone}</p>
            <p><strong>Address:</strong> ${order.address}</p>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Size</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            ${order.items
              .map(
                (item) => `
              <tr>
                <td>${item.name}</td>
                <td>${item.size}</td>
                <td>${item.qty}</td>
                <td>₹${item.price.toLocaleString("en-IN")}</td>
                <td>₹${(item.price * item.qty).toLocaleString("en-IN")}</td>
              </tr>
            `
              )
              .join("")}
            <tr class="total-row">
              <td colspan="4" style="text-align: right;">Grand Total:</td>
              <td>₹${order.total.toLocaleString("en-IN")}</td>
            </tr>
          </tbody>
        </table>
        <div class="footer">
          <p>Thank you for shopping with Sagai Selection!</p>
          <p>For queries, contact: support@sagaiselection.com | +91 98765 00000</p>
        </div>
      </body>
      </html>
    `;

    invoiceWindow.document.write(invoiceHtml);
    invoiceWindow.document.close();
    invoiceWindow.print();
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Orders</h1>
            <p className="text-muted-foreground">Manage and track all customer orders</p>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-lg">All Orders</CardTitle>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search orders..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-full sm:w-64"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-40">
                    <SelectValue placeholder="Filter status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="shipped">Shipped</SelectItem>
                    <SelectItem value="delivered">Delivered</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="returned">Returned</SelectItem>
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
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Tracking</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.orderNumber}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{order.customer}</p>
                          <p className="text-xs text-muted-foreground">{order.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell className="font-semibold">
                        ₹{order.total.toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell>
                        <Select
                          value={order.status}
                          onValueChange={(val) => updateStatus(order.id, val as OrderStatus)}
                        >
                          <SelectTrigger className="w-32 h-8">
                            <Badge className={`${statusColors[order.status]} border-0`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </Badge>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="confirmed">Confirmed</SelectItem>
                            <SelectItem value="shipped">Shipped</SelectItem>
                            <SelectItem value="delivered">Delivered</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                            <SelectItem value="returned">Returned</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        {order.trackingId ? (
                          <div className="flex items-center gap-1 text-sm">
                            <Truck className="h-3 w-3" />
                            <span className="font-mono text-xs">{order.trackingId}</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <Input
                              placeholder="Add tracking"
                              value={trackingInput[order.id] || ""}
                              onChange={(e) =>
                                setTrackingInput({ ...trackingInput, [order.id]: e.target.value })
                              }
                              className="h-8 w-28 text-xs"
                            />
                            <Button
                              size="sm"
                              variant="outline"
                              className="h-8 px-2"
                              onClick={() => updateTrackingId(order.id)}
                            >
                              <Package className="h-3 w-3" />
                            </Button>
                          </div>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setSelectedOrder(order)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-lg">
                              <DialogHeader>
                                <DialogTitle>Order Details - {order.orderNumber}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <p className="text-muted-foreground">Customer</p>
                                    <p className="font-medium">{order.customer}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground">Phone</p>
                                    <p className="font-medium">{order.phone}</p>
                                  </div>
                                  <div className="col-span-2">
                                    <p className="text-muted-foreground">Address</p>
                                    <p className="font-medium">{order.address}</p>
                                  </div>
                                </div>
                                <div className="border-t pt-4">
                                  <p className="font-medium mb-2">Items</p>
                                  {order.items.map((item, idx) => (
                                    <div
                                      key={idx}
                                      className="flex justify-between text-sm py-1 border-b last:border-0"
                                    >
                                      <span>
                                        {item.name} ({item.size}) x{item.qty}
                                      </span>
                                      <span>₹{(item.price * item.qty).toLocaleString("en-IN")}</span>
                                    </div>
                                  ))}
                                  <div className="flex justify-between font-semibold mt-2 pt-2 border-t">
                                    <span>Total</span>
                                    <span>₹{order.total.toLocaleString("en-IN")}</span>
                                  </div>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => printInvoice(order)}
                          >
                            <FileText className="h-4 w-4" />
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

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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Eye, Ban, CheckCircle, ShoppingBag, Star } from "lucide-react";

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  avgRating: number;
  status: "active" | "blocked";
  joinDate: string;
  lastOrder: string;
  orders: { id: string; date: string; amount: number; status: string }[];
}

const initialCustomers: Customer[] = [
  {
    id: "1",
    name: "Priya Sharma",
    email: "priya@email.com",
    phone: "+91 98765 43210",
    address: "123 MG Road, Bangalore, Karnataka 560001",
    totalOrders: 12,
    totalSpent: 45600,
    avgRating: 4.5,
    status: "active",
    joinDate: "2023-06-15",
    lastOrder: "2024-01-15",
    orders: [
      { id: "ORD-001", date: "2024-01-15", amount: 8100, status: "Delivered" },
      { id: "ORD-002", date: "2024-01-02", amount: 3200, status: "Delivered" },
    ],
  },
  {
    id: "2",
    name: "Anjali Patel",
    email: "anjali@email.com",
    phone: "+91 87654 32109",
    address: "456 Park Street, Mumbai, Maharashtra 400001",
    totalOrders: 8,
    totalSpent: 28500,
    avgRating: 5,
    status: "active",
    joinDate: "2023-08-20",
    lastOrder: "2024-01-14",
    orders: [
      { id: "ORD-003", date: "2024-01-14", amount: 3200, status: "Shipped" },
    ],
  },
  {
    id: "3",
    name: "Meera Reddy",
    email: "meera@email.com",
    phone: "+91 76543 21098",
    address: "789 Anna Salai, Chennai, Tamil Nadu 600002",
    totalOrders: 5,
    totalSpent: 15800,
    avgRating: 4,
    status: "active",
    joinDate: "2023-10-10",
    lastOrder: "2024-01-13",
    orders: [
      { id: "ORD-004", date: "2024-01-13", amount: 4300, status: "Shipped" },
    ],
  },
  {
    id: "4",
    name: "Kavitha Nair",
    email: "kavitha@email.com",
    phone: "+91 65432 10987",
    address: "321 MG Marg, Kochi, Kerala 682001",
    totalOrders: 15,
    totalSpent: 72000,
    avgRating: 4.8,
    status: "active",
    joinDate: "2023-04-05",
    lastOrder: "2024-01-10",
    orders: [
      { id: "ORD-005", date: "2024-01-10", amount: 12000, status: "Delivered" },
    ],
  },
  {
    id: "5",
    name: "Sunita Verma",
    email: "sunita@email.com",
    phone: "+91 54321 09876",
    address: "654 Civil Lines, Delhi 110001",
    totalOrders: 2,
    totalSpent: 3200,
    avgRating: 3,
    status: "blocked",
    joinDate: "2023-12-01",
    lastOrder: "2024-01-12",
    orders: [
      { id: "ORD-006", date: "2024-01-12", amount: 1600, status: "Cancelled" },
    ],
  },
];

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)
  );

  const toggleStatus = (id: string) => {
    setCustomers(
      customers.map((c) =>
        c.id === id ? { ...c, status: c.status === "active" ? "blocked" : "active" } : c
      )
    );
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Customers</h1>
          <p className="text-muted-foreground">Manage your customer base</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">{customers.length}</div>
              <p className="text-sm text-muted-foreground">Total Customers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">
                {customers.filter((c) => c.status === "active").length}
              </div>
              <p className="text-sm text-muted-foreground">Active Customers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">
                ₹{customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString("en-IN")}
              </div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-2xl font-bold">
                {(customers.reduce((sum, c) => sum + c.avgRating, 0) / customers.length).toFixed(1)}
              </div>
              <p className="text-sm text-muted-foreground">Avg. Rating</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-lg">All Customers</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search customers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 w-full sm:w-64"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Orders</TableHead>
                    <TableHead>Total Spent</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {customer.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{customer.name}</p>
                            <p className="text-xs text-muted-foreground">Since {customer.joinDate}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{customer.email}</p>
                          <p className="text-xs text-muted-foreground">{customer.phone}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <ShoppingBag className="h-4 w-4 text-muted-foreground" />
                          <span>{customer.totalOrders}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-semibold">
                        ₹{customer.totalSpent.toLocaleString("en-IN")}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                          <span>{customer.avgRating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            customer.status === "active"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-red-100 text-red-800"
                          }
                        >
                          {customer.status === "active" ? "Active" : "Blocked"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => setSelectedCustomer(customer)}
                              >
                                <Eye className="h-4 w-4" />
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>{customer.name}</DialogTitle>
                              </DialogHeader>
                              <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                  <div>
                                    <p className="text-muted-foreground">Email</p>
                                    <p className="font-medium">{customer.email}</p>
                                  </div>
                                  <div>
                                    <p className="text-muted-foreground">Phone</p>
                                    <p className="font-medium">{customer.phone}</p>
                                  </div>
                                  <div className="col-span-2">
                                    <p className="text-muted-foreground">Address</p>
                                    <p className="font-medium">{customer.address}</p>
                                  </div>
                                </div>
                                <div className="border-t pt-4">
                                  <p className="font-medium mb-2">Recent Orders</p>
                                  {customer.orders.map((order) => (
                                    <div
                                      key={order.id}
                                      className="flex justify-between text-sm py-2 border-b last:border-0"
                                    >
                                      <div>
                                        <span className="font-medium">{order.id}</span>
                                        <span className="text-muted-foreground ml-2">{order.date}</span>
                                      </div>
                                      <div className="flex items-center gap-2">
                                        <span>₹{order.amount.toLocaleString("en-IN")}</span>
                                        <Badge variant="outline">{order.status}</Badge>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => toggleStatus(customer.id)}
                          >
                            {customer.status === "active" ? (
                              <Ban className="h-4 w-4 text-destructive" />
                            ) : (
                              <CheckCircle className="h-4 w-4 text-emerald-600" />
                            )}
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

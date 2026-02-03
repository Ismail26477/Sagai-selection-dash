import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye, MoreHorizontal } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Order {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  date: string;
}

const orders: Order[] = [
  {
    id: "#ORD-1234",
    customer: "Priya Sharma",
    product: "Banarasi Silk Saree",
    amount: "₹8,999",
    status: "pending",
    date: "03 Feb 2026",
  },
  {
    id: "#ORD-1233",
    customer: "Anjali Patel",
    product: "Anarkali Suit Set",
    amount: "₹4,599",
    status: "confirmed",
    date: "03 Feb 2026",
  },
  {
    id: "#ORD-1232",
    customer: "Neha Gupta",
    product: "Lehenga Choli",
    amount: "₹12,499",
    status: "shipped",
    date: "02 Feb 2026",
  },
  {
    id: "#ORD-1231",
    customer: "Kavita Singh",
    product: "Kurti Set (Pack of 3)",
    amount: "₹2,199",
    status: "delivered",
    date: "02 Feb 2026",
  },
  {
    id: "#ORD-1230",
    customer: "Meera Joshi",
    product: "Party Wear Gown",
    amount: "₹5,999",
    status: "cancelled",
    date: "01 Feb 2026",
  },
];

const statusConfig = {
  pending: { label: "Pending", className: "bg-warning/10 text-warning border-warning/20" },
  confirmed: { label: "Confirmed", className: "bg-info/10 text-info border-info/20" },
  shipped: { label: "Shipped", className: "bg-primary/10 text-primary border-primary/20" },
  delivered: { label: "Delivered", className: "bg-success/10 text-success border-success/20" },
  cancelled: { label: "Cancelled", className: "bg-destructive/10 text-destructive border-destructive/20" },
};

export function RecentOrdersTable() {
  return (
    <div className="stat-card p-0 overflow-hidden animate-fade-up" style={{ animationDelay: "200ms" }}>
      <div className="flex items-center justify-between p-5 border-b border-border">
        <div>
          <h3 className="font-display text-lg font-semibold">Recent Orders</h3>
          <p className="text-sm text-muted-foreground">Latest customer orders</p>
        </div>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="font-semibold">Order ID</TableHead>
              <TableHead className="font-semibold">Customer</TableHead>
              <TableHead className="font-semibold hidden md:table-cell">Product</TableHead>
              <TableHead className="font-semibold">Amount</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold hidden lg:table-cell">Date</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id} className="group">
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell className="hidden md:table-cell max-w-[200px] truncate">
                  {order.product}
                </TableCell>
                <TableCell className="font-semibold">{order.amount}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={statusConfig[order.status].className}>
                    {statusConfig[order.status].label}
                  </Badge>
                </TableCell>
                <TableCell className="hidden lg:table-cell text-muted-foreground">
                  {order.date}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>Update Status</DropdownMenuItem>
                      <DropdownMenuItem>Print Invoice</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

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
import { Search, CreditCard, Smartphone, Banknote, RefreshCcw, TrendingUp, IndianRupee } from "lucide-react";

interface Transaction {
  id: string;
  orderId: string;
  customer: string;
  amount: number;
  method: "UPI" | "Card" | "COD" | "NetBanking";
  status: "completed" | "pending" | "failed" | "refunded";
  date: string;
  transactionId: string;
}

const initialTransactions: Transaction[] = [
  {
    id: "1",
    orderId: "ORD-2024-001",
    customer: "Priya Sharma",
    amount: 8100,
    method: "UPI",
    status: "completed",
    date: "2024-01-15",
    transactionId: "UPI123456789",
  },
  {
    id: "2",
    orderId: "ORD-2024-002",
    customer: "Anjali Patel",
    amount: 3200,
    method: "Card",
    status: "completed",
    date: "2024-01-14",
    transactionId: "TXN987654321",
  },
  {
    id: "3",
    orderId: "ORD-2024-003",
    customer: "Meera Reddy",
    amount: 4300,
    method: "COD",
    status: "pending",
    date: "2024-01-13",
    transactionId: "COD456789123",
  },
  {
    id: "4",
    orderId: "ORD-2024-004",
    customer: "Kavitha Nair",
    amount: 12000,
    method: "UPI",
    status: "completed",
    date: "2024-01-10",
    transactionId: "UPI789123456",
  },
  {
    id: "5",
    orderId: "ORD-2024-005",
    customer: "Sunita Verma",
    amount: 1600,
    method: "Card",
    status: "refunded",
    date: "2024-01-12",
    transactionId: "TXN321654987",
  },
  {
    id: "6",
    orderId: "ORD-2024-006",
    customer: "Rekha Gupta",
    amount: 5500,
    method: "NetBanking",
    status: "failed",
    date: "2024-01-11",
    transactionId: "NET159753486",
  },
];

const methodIcons = {
  UPI: Smartphone,
  Card: CreditCard,
  COD: Banknote,
  NetBanking: CreditCard,
};

const statusColors = {
  completed: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400",
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  failed: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  refunded: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
};

export default function Payments() {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [searchTerm, setSearchTerm] = useState("");
  const [methodFilter, setMethodFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredTransactions = transactions.filter((t) => {
    const matchesSearch =
      t.orderId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.transactionId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMethod = methodFilter === "all" || t.method === methodFilter;
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesMethod && matchesStatus;
  });

  const totalEarnings = transactions
    .filter((t) => t.status === "completed")
    .reduce((sum, t) => sum + t.amount, 0);
  
  const pendingAmount = transactions
    .filter((t) => t.status === "pending")
    .reduce((sum, t) => sum + t.amount, 0);
  
  const refundedAmount = transactions
    .filter((t) => t.status === "refunded")
    .reduce((sum, t) => sum + t.amount, 0);

  const processRefund = (id: string) => {
    setTransactions(transactions.map((t) => (t.id === id ? { ...t, status: "refunded" as const } : t)));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Payments</h1>
          <p className="text-muted-foreground">Manage transactions and refunds</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">₹{totalEarnings.toLocaleString("en-IN")}</div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <IndianRupee className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">₹{pendingAmount.toLocaleString("en-IN")}</div>
                  <p className="text-sm text-muted-foreground">Pending (COD)</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <RefreshCcw className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">₹{refundedAmount.toLocaleString("en-IN")}</div>
                  <p className="text-sm text-muted-foreground">Refunded</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <CreditCard className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{transactions.length}</div>
                  <p className="text-sm text-muted-foreground">Total Transactions</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-lg">Transaction History</CardTitle>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-full sm:w-48"
                  />
                </div>
                <Select value={methodFilter} onValueChange={setMethodFilter}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Methods</SelectItem>
                    <SelectItem value="UPI">UPI</SelectItem>
                    <SelectItem value="Card">Card</SelectItem>
                    <SelectItem value="COD">COD</SelectItem>
                    <SelectItem value="NetBanking">Net Banking</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="failed">Failed</SelectItem>
                    <SelectItem value="refunded">Refunded</SelectItem>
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
                    <TableHead>Transaction ID</TableHead>
                    <TableHead>Order</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransactions.map((transaction) => {
                    const MethodIcon = methodIcons[transaction.method];
                    return (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-mono text-sm">{transaction.transactionId}</TableCell>
                        <TableCell className="font-medium">{transaction.orderId}</TableCell>
                        <TableCell>{transaction.customer}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <MethodIcon className="h-4 w-4 text-muted-foreground" />
                            <span>{transaction.method}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-semibold">
                          ₹{transaction.amount.toLocaleString("en-IN")}
                        </TableCell>
                        <TableCell>
                          <Badge className={statusColors[transaction.status]}>
                            {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                          </Badge>
                        </TableCell>
                        <TableCell>{transaction.date}</TableCell>
                        <TableCell className="text-right">
                          {transaction.status === "completed" && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => processRefund(transaction.id)}
                            >
                              <RefreshCcw className="h-3 w-3 mr-1" />
                              Refund
                            </Button>
                          )}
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

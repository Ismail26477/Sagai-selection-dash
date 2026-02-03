import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Edit, Trash2, Shield, Users, UserCog, Crown } from "lucide-react";

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  status: "active" | "inactive";
  lastActive: string;
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
}

const allPermissions = [
  { id: "orders_view", label: "View Orders", category: "Orders" },
  { id: "orders_manage", label: "Manage Orders", category: "Orders" },
  { id: "products_view", label: "View Products", category: "Products" },
  { id: "products_manage", label: "Manage Products", category: "Products" },
  { id: "customers_view", label: "View Customers", category: "Customers" },
  { id: "customers_manage", label: "Manage Customers", category: "Customers" },
  { id: "inventory_view", label: "View Inventory", category: "Inventory" },
  { id: "inventory_manage", label: "Manage Inventory", category: "Inventory" },
  { id: "payments_view", label: "View Payments", category: "Payments" },
  { id: "payments_manage", label: "Manage Payments", category: "Payments" },
  { id: "reports_view", label: "View Reports", category: "Reports" },
  { id: "settings_manage", label: "Manage Settings", category: "Settings" },
  { id: "users_manage", label: "Manage Users", category: "Admin" },
];

const initialRoles: Role[] = [
  {
    id: "1",
    name: "Owner",
    description: "Full access to all features",
    permissions: allPermissions.map((p) => p.id),
    userCount: 1,
  },
  {
    id: "2",
    name: "Manager",
    description: "Manage orders, products, and customers",
    permissions: ["orders_view", "orders_manage", "products_view", "products_manage", "customers_view", "customers_manage", "inventory_view", "inventory_manage", "reports_view"],
    userCount: 2,
  },
  {
    id: "3",
    name: "Staff",
    description: "View and process orders",
    permissions: ["orders_view", "orders_manage", "products_view", "customers_view", "inventory_view"],
    userCount: 3,
  },
];

const initialUsers: AdminUser[] = [
  {
    id: "1",
    name: "Rahul Sharma",
    email: "rahul@sagaiselection.com",
    role: "Owner",
    permissions: allPermissions.map((p) => p.id),
    status: "active",
    lastActive: "2024-01-15 10:30 AM",
  },
  {
    id: "2",
    name: "Priya Singh",
    email: "priya@sagaiselection.com",
    role: "Manager",
    permissions: ["orders_view", "orders_manage", "products_view", "products_manage", "customers_view", "customers_manage", "inventory_view", "inventory_manage", "reports_view"],
    status: "active",
    lastActive: "2024-01-15 09:45 AM",
  },
  {
    id: "3",
    name: "Amit Kumar",
    email: "amit@sagaiselection.com",
    role: "Staff",
    permissions: ["orders_view", "orders_manage", "products_view", "customers_view", "inventory_view"],
    status: "active",
    lastActive: "2024-01-14 06:20 PM",
  },
  {
    id: "4",
    name: "Neha Gupta",
    email: "neha@sagaiselection.com",
    role: "Staff",
    permissions: ["orders_view", "orders_manage", "products_view", "customers_view", "inventory_view"],
    status: "inactive",
    lastActive: "2024-01-10 03:15 PM",
  },
];

export default function AdminRoles() {
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [users, setUsers] = useState<AdminUser[]>(initialUsers);
  const [userDialogOpen, setUserDialogOpen] = useState(false);
  const [roleDialogOpen, setRoleDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "" });
  const [newRole, setNewRole] = useState({ name: "", description: "", permissions: [] as string[] });

  const handleAddUser = () => {
    if (newUser.name && newUser.email && newUser.role) {
      const role = roles.find((r) => r.name === newUser.role);
      const user: AdminUser = {
        id: Date.now().toString(),
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        permissions: role?.permissions || [],
        status: "active",
        lastActive: new Date().toLocaleString(),
      };
      setUsers([...users, user]);
      setNewUser({ name: "", email: "", role: "" });
      setUserDialogOpen(false);
    }
  };

  const handleAddRole = () => {
    if (newRole.name) {
      const role: Role = {
        id: Date.now().toString(),
        name: newRole.name,
        description: newRole.description,
        permissions: newRole.permissions,
        userCount: 0,
      };
      setRoles([...roles, role]);
      setNewRole({ name: "", description: "", permissions: [] });
      setRoleDialogOpen(false);
    }
  };

  const toggleUserStatus = (id: string) => {
    setUsers(users.map((u) => (u.id === id ? { ...u, status: u.status === "active" ? "inactive" : "active" } : u)));
  };

  const deleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const togglePermission = (permId: string) => {
    setNewRole({
      ...newRole,
      permissions: newRole.permissions.includes(permId)
        ? newRole.permissions.filter((p) => p !== permId)
        : [...newRole.permissions, permId],
    });
  };

  const getRoleIcon = (role: string) => {
    if (role === "Owner") return <Crown className="h-4 w-4 text-amber-500" />;
    if (role === "Manager") return <UserCog className="h-4 w-4 text-purple-500" />;
    return <Users className="h-4 w-4 text-muted-foreground" />;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Admin Roles & Permissions</h1>
          <p className="text-muted-foreground">Manage team members and their access levels</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{users.length}</div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 rounded-lg">
                  <Shield className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{users.filter((u) => u.status === "active").length}</div>
                  <p className="text-sm text-muted-foreground">Active Users</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <UserCog className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{roles.length}</div>
                  <p className="text-sm text-muted-foreground">Roles</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Crown className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{users.filter((u) => u.role === "Owner").length}</div>
                  <p className="text-sm text-muted-foreground">Owners</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Team Members</CardTitle>
                <CardDescription>Manage your admin team</CardDescription>
              </div>
              <Dialog open={userDialogOpen} onOpenChange={setUserDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add User
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add Team Member</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input
                        placeholder="Enter name"
                        value={newUser.name}
                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input
                        type="email"
                        placeholder="Enter email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Role</Label>
                      <Select value={newUser.role} onValueChange={(val) => setNewUser({ ...newUser, role: val })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                        <SelectContent>
                          {roles.map((role) => (
                            <SelectItem key={role.id} value={role.name}>{role.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                      <Button variant="outline" onClick={() => setUserDialogOpen(false)}>Cancel</Button>
                      <Button onClick={handleAddUser}>Add User</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Last Active</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-primary/10 text-primary">
                              {user.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-muted-foreground">{user.email}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {getRoleIcon(user.role)}
                          <span>{user.role}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{user.lastActive}</TableCell>
                      <TableCell>
                        <Switch
                          checked={user.status === "active"}
                          onCheckedChange={() => toggleUserStatus(user.id)}
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button size="sm" variant="ghost">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deleteUser(user.id)}
                            disabled={user.role === "Owner"}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg">Roles</CardTitle>
              <Dialog open={roleDialogOpen} onOpenChange={setRoleDialogOpen}>
                <DialogTrigger asChild>
                  <Button size="sm" variant="outline" className="gap-1">
                    <Plus className="h-3 w-3" />
                    Add
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Create New Role</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label>Role Name</Label>
                      <Input
                        placeholder="e.g., Supervisor"
                        value={newRole.name}
                        onChange={(e) => setNewRole({ ...newRole, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Input
                        placeholder="Brief description"
                        value={newRole.description}
                        onChange={(e) => setNewRole({ ...newRole, description: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Permissions</Label>
                      <div className="border rounded-lg p-3 max-h-48 overflow-y-auto space-y-3">
                        {["Orders", "Products", "Customers", "Inventory", "Payments", "Reports", "Settings", "Admin"].map((category) => (
                          <div key={category}>
                            <p className="text-sm font-medium mb-2">{category}</p>
                            <div className="space-y-2 ml-2">
                              {allPermissions
                                .filter((p) => p.category === category)
                                .map((perm) => (
                                  <div key={perm.id} className="flex items-center gap-2">
                                    <Checkbox
                                      id={perm.id}
                                      checked={newRole.permissions.includes(perm.id)}
                                      onCheckedChange={() => togglePermission(perm.id)}
                                    />
                                    <Label htmlFor={perm.id} className="text-sm font-normal cursor-pointer">
                                      {perm.label}
                                    </Label>
                                  </div>
                                ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-end gap-3 pt-4">
                      <Button variant="outline" onClick={() => setRoleDialogOpen(false)}>Cancel</Button>
                      <Button onClick={handleAddRole}>Create Role</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {roles.map((role) => (
                  <div key={role.id} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        {role.name === "Owner" ? (
                          <Crown className="h-4 w-4 text-amber-500" />
                        ) : role.name === "Manager" ? (
                          <UserCog className="h-4 w-4 text-purple-500" />
                        ) : (
                          <Shield className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className="font-medium">{role.name}</span>
                      </div>
                      <Badge variant="outline">{role.userCount} users</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{role.description}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {role.permissions.length} permissions
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

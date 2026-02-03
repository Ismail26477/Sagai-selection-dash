import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Plus, Edit, Trash2, ImagePlus, X } from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  subCategory: string;
  price: number;
  discount: number;
  sizes: string[];
  colors: string[];
  stock: number;
  status: "active" | "outOfStock";
  images: string[];
}

const categories = {
  "Ethnic Wear": ["Kurtis", "Kurti Sets", "Sarees", "Lehenga Choli", "Anarkali Suits", "Salwar Suits", "Ethnic Gowns"],
  "Western Wear": ["Dresses", "Tops & T-Shirts", "Skirts", "Jumpsuits", "Co-ord Sets"],
  "Bottom Wear": ["Jeans", "Trousers", "Palazzos", "Leggings", "Shorts"],
};

const allSizes = ["XS", "S", "M", "L", "XL", "XXL", "Free"];
const allColors = ["Red", "Blue", "Green", "Black", "White", "Pink", "Yellow", "Maroon", "Beige", "Navy"];

const initialProducts: Product[] = [
  {
    id: "1",
    name: "Silk Saree - Royal Blue",
    category: "Ethnic Wear",
    subCategory: "Sarees",
    price: 4500,
    discount: 10,
    sizes: ["Free"],
    colors: ["Blue", "Maroon"],
    stock: 25,
    status: "active",
    images: ["/placeholder.svg"],
  },
  {
    id: "2",
    name: "Designer Kurti Set",
    category: "Ethnic Wear",
    subCategory: "Kurti Sets",
    price: 1800,
    discount: 0,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Pink", "Yellow"],
    stock: 42,
    status: "active",
    images: ["/placeholder.svg"],
  },
  {
    id: "3",
    name: "Party Dress - Black",
    category: "Western Wear",
    subCategory: "Dresses",
    price: 2800,
    discount: 15,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black"],
    stock: 0,
    status: "outOfStock",
    images: ["/placeholder.svg"],
  },
  {
    id: "4",
    name: "Anarkali Suit - Maroon",
    category: "Ethnic Wear",
    subCategory: "Anarkali Suits",
    price: 3200,
    discount: 5,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Maroon", "Navy"],
    stock: 18,
    status: "active",
    images: ["/placeholder.svg"],
  },
  {
    id: "5",
    name: "High Waist Palazzo",
    category: "Bottom Wear",
    subCategory: "Palazzos",
    price: 800,
    discount: 0,
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Beige", "Black", "White"],
    stock: 65,
    status: "active",
    images: ["/placeholder.svg"],
  },
];

const emptyProduct: Omit<Product, "id"> = {
  name: "",
  category: "",
  subCategory: "",
  price: 0,
  discount: 0,
  sizes: [],
  colors: [],
  stock: 0,
  status: "active",
  images: [],
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState<Omit<Product, "id">>(emptyProduct);
  const [previewImages, setPreviewImages] = useState<string[]>([]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newImages: string[] = [];
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          if (e.target?.result) {
            newImages.push(e.target.result as string);
            if (newImages.length === files.length) {
              setPreviewImages([...previewImages, ...newImages]);
              setFormData({ ...formData, images: [...formData.images, ...newImages] });
            }
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const removeImage = (index: number) => {
    const newImages = formData.images.filter((_, i) => i !== index);
    const newPreviews = previewImages.filter((_, i) => i !== index);
    setFormData({ ...formData, images: newImages });
    setPreviewImages(newPreviews);
  };

  const toggleSize = (size: string) => {
    const newSizes = formData.sizes.includes(size)
      ? formData.sizes.filter((s) => s !== size)
      : [...formData.sizes, size];
    setFormData({ ...formData, sizes: newSizes });
  };

  const toggleColor = (color: string) => {
    const newColors = formData.colors.includes(color)
      ? formData.colors.filter((c) => c !== color)
      : [...formData.colors, color];
    setFormData({ ...formData, colors: newColors });
  };

  const handleSubmit = () => {
    if (editingProduct) {
      setProducts(products.map((p) => (p.id === editingProduct.id ? { ...formData, id: editingProduct.id } : p)));
    } else {
      const newProduct: Product = {
        ...formData,
        id: Date.now().toString(),
        status: formData.stock > 0 ? "active" : "outOfStock",
      };
      setProducts([...products, newProduct]);
    }
    resetForm();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      subCategory: product.subCategory,
      price: product.price,
      discount: product.discount,
      sizes: product.sizes,
      colors: product.colors,
      stock: product.stock,
      status: product.status,
      images: product.images,
    });
    setPreviewImages(product.images);
    setDialogOpen(true);
  };

  const handleDelete = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const resetForm = () => {
    setFormData(emptyProduct);
    setPreviewImages([]);
    setEditingProduct(null);
    setDialogOpen(false);
  };

  const subCategories = formData.category ? categories[formData.category as keyof typeof categories] || [] : [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Products</h1>
            <p className="text-muted-foreground">Manage your product catalog</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={(open) => { if (!open) resetForm(); else setDialogOpen(true); }}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Add Product
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Product Name</Label>
                    <Input
                      placeholder="Enter product name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(val) => setFormData({ ...formData, category: val, subCategory: "" })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.keys(categories).map((cat) => (
                          <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Sub-Category</Label>
                    <Select
                      value={formData.subCategory}
                      onValueChange={(val) => setFormData({ ...formData, subCategory: val })}
                      disabled={!formData.category}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select sub-category" />
                      </SelectTrigger>
                      <SelectContent>
                        {subCategories.map((sub) => (
                          <SelectItem key={sub} value={sub}>{sub}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Price (₹)</Label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={formData.price || ""}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Discount (%)</Label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={formData.discount || ""}
                      onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Stock Quantity</Label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={formData.stock || ""}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Available Sizes</Label>
                  <div className="flex flex-wrap gap-2">
                    {allSizes.map((size) => (
                      <div key={size} className="flex items-center gap-2">
                        <Checkbox
                          id={`size-${size}`}
                          checked={formData.sizes.includes(size)}
                          onCheckedChange={() => toggleSize(size)}
                        />
                        <Label htmlFor={`size-${size}`} className="text-sm cursor-pointer">{size}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Available Colors</Label>
                  <div className="flex flex-wrap gap-2">
                    {allColors.map((color) => (
                      <div key={color} className="flex items-center gap-2">
                        <Checkbox
                          id={`color-${color}`}
                          checked={formData.colors.includes(color)}
                          onCheckedChange={() => toggleColor(color)}
                        />
                        <Label htmlFor={`color-${color}`} className="text-sm cursor-pointer">{color}</Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Product Images</Label>
                  <div className="flex flex-wrap gap-3">
                    {previewImages.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img src={img} alt={`Preview ${idx + 1}`} className="w-20 h-20 object-cover rounded-lg border" />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                    <label className="w-20 h-20 border-2 border-dashed rounded-lg flex items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors">
                      <input type="file" accept="image/*" multiple onChange={handleImageUpload} className="hidden" />
                      <ImagePlus className="h-6 w-6 text-muted-foreground" />
                    </label>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <Button variant="outline" onClick={resetForm}>Cancel</Button>
                  <Button onClick={handleSubmit} disabled={!formData.name || !formData.category}>
                    {editingProduct ? "Save Changes" : "Add Product"}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-lg">All Products ({filteredProducts.length})</CardTitle>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-full sm:w-64"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full sm:w-44">
                    <SelectValue placeholder="Filter category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {Object.keys(categories).map((cat) => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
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
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Stock</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={product.images[0] || "/placeholder.svg"}
                            alt={product.name}
                            className="w-12 h-12 object-cover rounded-lg"
                          />
                          <div>
                            <p className="font-medium">{product.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {product.sizes.join(", ")} • {product.colors.length} colors
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">{product.category}</p>
                          <p className="text-xs text-muted-foreground">{product.subCategory}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-semibold">₹{product.price.toLocaleString("en-IN")}</p>
                          {product.discount > 0 && (
                            <p className="text-xs text-emerald-600">{product.discount}% off</p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className={product.stock < 10 ? "text-amber-600 font-medium" : ""}>
                          {product.stock} units
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            product.status === "active"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400"
                              : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                          }
                        >
                          {product.status === "active" ? "Active" : "Out of Stock"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button size="sm" variant="ghost" onClick={() => handleEdit(product)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="ghost" onClick={() => handleDelete(product.id)}>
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

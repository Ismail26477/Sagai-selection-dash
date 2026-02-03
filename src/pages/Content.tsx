import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImagePlus, X, Save, Eye, Trash2 } from "lucide-react";

interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link: string;
  isActive: boolean;
}

interface Section {
  id: string;
  title: string;
  content: string;
}

const initialBanners: Banner[] = [
  {
    id: "1",
    title: "New Arrivals",
    subtitle: "Explore our latest collection",
    image: "/placeholder.svg",
    link: "/products?filter=new",
    isActive: true,
  },
  {
    id: "2",
    title: "Festival Sale",
    subtitle: "Up to 50% off on ethnic wear",
    image: "/placeholder.svg",
    link: "/offers",
    isActive: true,
  },
  {
    id: "3",
    title: "Summer Collection",
    subtitle: "Light & breezy styles for the season",
    image: "/placeholder.svg",
    link: "/products?category=western",
    isActive: false,
  },
];

const initialSections: Section[] = [
  {
    id: "about",
    title: "About Us",
    content: "Sagai Selection is a premium women's fashion destination offering the finest ethnic and western wear. We believe in celebrating the beauty of Indian women with carefully curated collections that blend tradition with contemporary style.",
  },
  {
    id: "contact",
    title: "Contact Information",
    content: "Email: support@sagaiselection.com\nPhone: +91 98765 00000\nAddress: 123 Fashion Street, Mumbai, Maharashtra 400001\n\nBusiness Hours: Mon-Sat, 10 AM - 8 PM",
  },
];

export default function Content() {
  const [banners, setBanners] = useState<Banner[]>(initialBanners);
  const [sections, setSections] = useState<Section[]>(initialSections);
  const [newBanner, setNewBanner] = useState<Partial<Banner>>({
    title: "",
    subtitle: "",
    image: "",
    link: "",
    isActive: true,
  });

  const handleBannerImageUpload = (e: React.ChangeEvent<HTMLInputElement>, bannerId?: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          if (bannerId) {
            setBanners(banners.map((b) => (b.id === bannerId ? { ...b, image: ev.target!.result as string } : b)));
          } else {
            setNewBanner({ ...newBanner, image: ev.target.result as string });
          }
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const addBanner = () => {
    if (newBanner.title && newBanner.image) {
      setBanners([...banners, { ...newBanner, id: Date.now().toString() } as Banner]);
      setNewBanner({ title: "", subtitle: "", image: "", link: "", isActive: true });
    }
  };

  const deleteBanner = (id: string) => {
    setBanners(banners.filter((b) => b.id !== id));
  };

  const toggleBanner = (id: string) => {
    setBanners(banners.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b)));
  };

  const updateSection = (id: string, content: string) => {
    setSections(sections.map((s) => (s.id === id ? { ...s, content } : s)));
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Website Content</h1>
          <p className="text-muted-foreground">Manage banners, sliders, and page content</p>
        </div>

        <Tabs defaultValue="banners" className="space-y-6">
          <TabsList>
            <TabsTrigger value="banners">Banners & Sliders</TabsTrigger>
            <TabsTrigger value="featured">Featured Sections</TabsTrigger>
            <TabsTrigger value="pages">Page Content</TabsTrigger>
          </TabsList>

          <TabsContent value="banners" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Add New Banner</CardTitle>
                <CardDescription>Upload images for homepage sliders and promotional banners</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Banner Title</Label>
                      <Input
                        placeholder="Enter banner title"
                        value={newBanner.title}
                        onChange={(e) => setNewBanner({ ...newBanner, title: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Subtitle</Label>
                      <Input
                        placeholder="Enter subtitle"
                        value={newBanner.subtitle}
                        onChange={(e) => setNewBanner({ ...newBanner, subtitle: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Link URL</Label>
                      <Input
                        placeholder="/products or external URL"
                        value={newBanner.link}
                        onChange={(e) => setNewBanner({ ...newBanner, link: e.target.value })}
                      />
                    </div>
                    <Button onClick={addBanner} disabled={!newBanner.title || !newBanner.image}>
                      Add Banner
                    </Button>
                  </div>
                  <div className="space-y-2">
                    <Label>Banner Image</Label>
                    {newBanner.image ? (
                      <div className="relative">
                        <img
                          src={newBanner.image}
                          alt="Preview"
                          className="w-full h-48 object-cover rounded-lg border"
                        />
                        <button
                          onClick={() => setNewBanner({ ...newBanner, image: "" })}
                          className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center h-48 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
                        <ImagePlus className="h-8 w-8 text-muted-foreground mb-2" />
                        <span className="text-sm text-muted-foreground">Click to upload image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleBannerImageUpload(e)}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Active Banners</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {banners.map((banner) => (
                    <div key={banner.id} className="relative group rounded-lg border overflow-hidden">
                      <img
                        src={banner.image}
                        alt={banner.title}
                        className="w-full h-40 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                        <h3 className="font-semibold">{banner.title}</h3>
                        <p className="text-sm opacity-80">{banner.subtitle}</p>
                      </div>
                      <div className="absolute top-2 right-2 flex items-center gap-2">
                        <Switch
                          checked={banner.isActive}
                          onCheckedChange={() => toggleBanner(banner.id)}
                          className="data-[state=checked]:bg-emerald-500"
                        />
                        <Button
                          size="sm"
                          variant="destructive"
                          className="h-8 w-8 p-0"
                          onClick={() => deleteBanner(banner.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="featured" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>New Arrivals Section</CardTitle>
                  <CardDescription>Products displayed in the New Arrivals section</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Products are automatically selected based on creation date. The 8 most recent products are shown.
                  </p>
                  <Button variant="outline" className="gap-2">
                    <Eye className="h-4 w-4" />
                    Preview Section
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Best Sellers Section</CardTitle>
                  <CardDescription>Products displayed in the Best Sellers section</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Products are automatically selected based on order count. The 8 most ordered products are shown.
                  </p>
                  <Button variant="outline" className="gap-2">
                    <Eye className="h-4 w-4" />
                    Preview Section
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Featured Products</CardTitle>
                  <CardDescription>Manually curated featured products</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Select specific products to feature on the homepage. Go to Products page and mark items as featured.
                  </p>
                  <Button variant="outline" className="gap-2">
                    <Eye className="h-4 w-4" />
                    Preview Section
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Categories Showcase</CardTitle>
                  <CardDescription>Category cards displayed on homepage</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    All active categories with their images are displayed. Manage categories in the Products section.
                  </p>
                  <Button variant="outline" className="gap-2">
                    <Eye className="h-4 w-4" />
                    Preview Section
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="pages" className="space-y-6">
            {sections.map((section) => (
              <Card key={section.id}>
                <CardHeader>
                  <CardTitle>{section.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Textarea
                    value={section.content}
                    onChange={(e) => updateSection(section.id, e.target.value)}
                    rows={6}
                    className="font-mono text-sm"
                  />
                  <Button className="gap-2">
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}

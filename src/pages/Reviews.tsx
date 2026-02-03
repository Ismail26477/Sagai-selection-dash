import { useState } from "react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Search, Star, Check, X, MessageSquare, ThumbsUp, ThumbsDown } from "lucide-react";

interface Review {
  id: string;
  customer: string;
  product: string;
  productImage: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  status: "pending" | "approved" | "rejected";
  reply?: string;
}

const initialReviews: Review[] = [
  {
    id: "1",
    customer: "Priya Sharma",
    product: "Silk Saree - Royal Blue",
    productImage: "/placeholder.svg",
    rating: 5,
    title: "Absolutely Beautiful!",
    content: "The quality is amazing. The color is exactly as shown in the pictures. Very happy with my purchase!",
    date: "2024-01-15",
    status: "approved",
    reply: "Thank you so much for your kind words, Priya! We're delighted you love the saree. 💕",
  },
  {
    id: "2",
    customer: "Anjali Patel",
    product: "Designer Kurti Set",
    productImage: "/placeholder.svg",
    rating: 4,
    title: "Great product, minor issue",
    content: "Love the design and fabric. Delivery was quick. Only giving 4 stars because the stitching on one sleeve was slightly loose.",
    date: "2024-01-14",
    status: "approved",
  },
  {
    id: "3",
    customer: "Meera Reddy",
    product: "Party Dress - Black",
    productImage: "/placeholder.svg",
    rating: 5,
    title: "Perfect for parties!",
    content: "Wore this to my friend's wedding reception and got so many compliments. The fit is perfect!",
    date: "2024-01-13",
    status: "pending",
  },
  {
    id: "4",
    customer: "Kavitha Nair",
    product: "Anarkali Suit - Maroon",
    productImage: "/placeholder.svg",
    rating: 3,
    title: "Good but expected better",
    content: "The color is slightly different from what was shown. Material is okay but not premium quality.",
    date: "2024-01-12",
    status: "pending",
  },
  {
    id: "5",
    customer: "Sunita Verma",
    product: "High Waist Palazzo",
    productImage: "/placeholder.svg",
    rating: 1,
    title: "Very disappointed",
    content: "Received wrong size. Customer support was unhelpful. Would not recommend.",
    date: "2024-01-11",
    status: "rejected",
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        className={`h-4 w-4 ${star <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground"}`}
      />
    ))}
  </div>
);

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");
  const [selectedReview, setSelectedReview] = useState<Review | null>(null);
  const [replyText, setReplyText] = useState("");

  const filteredReviews = reviews.filter((review) => {
    const matchesSearch =
      review.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.product.toLowerCase().includes(searchTerm.toLowerCase()) ||
      review.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || review.status === statusFilter;
    const matchesRating = ratingFilter === "all" || review.rating === Number(ratingFilter);
    return matchesSearch && matchesStatus && matchesRating;
  });

  const updateStatus = (id: string, status: "approved" | "rejected") => {
    setReviews(reviews.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const submitReply = (id: string) => {
    if (replyText.trim()) {
      setReviews(reviews.map((r) => (r.id === id ? { ...r, reply: replyText } : r)));
      setReplyText("");
      setSelectedReview(null);
    }
  };

  const avgRating = (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1);
  const pendingCount = reviews.filter((r) => r.status === "pending").length;

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: (reviews.filter((r) => r.rating === rating).length / reviews.length) * 100,
  }));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Reviews & Ratings</h1>
          <p className="text-muted-foreground">Manage customer feedback and reviews</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <Star className="h-5 w-5 fill-amber-500 text-amber-500" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{avgRating}</div>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{reviews.length}</div>
                  <p className="text-sm text-muted-foreground">Total Reviews</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-lg">
                  <ThumbsUp className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="text-2xl font-bold">{pendingCount}</div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-2">
                {ratingDistribution.slice(0, 3).map((item) => (
                  <div key={item.rating} className="flex items-center gap-2 text-sm">
                    <span className="w-8">{item.rating}★</span>
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-muted-foreground">{item.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="pb-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle className="text-lg">All Reviews</CardTitle>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search reviews..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 w-full sm:w-48"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={ratingFilter} onValueChange={setRatingFilter}>
                  <SelectTrigger className="w-full sm:w-32">
                    <SelectValue placeholder="Rating" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ratings</SelectItem>
                    <SelectItem value="5">5 Stars</SelectItem>
                    <SelectItem value="4">4 Stars</SelectItem>
                    <SelectItem value="3">3 Stars</SelectItem>
                    <SelectItem value="2">2 Stars</SelectItem>
                    <SelectItem value="1">1 Star</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredReviews.map((review) => (
                <div key={review.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-primary/10 text-primary">
                          {review.customer.split(" ").map((n) => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{review.customer}</span>
                          <StarRating rating={review.rating} />
                        </div>
                        <p className="text-sm text-muted-foreground">{review.date}</p>
                      </div>
                    </div>
                    <Badge
                      className={
                        review.status === "approved"
                          ? "bg-emerald-100 text-emerald-800"
                          : review.status === "pending"
                          ? "bg-amber-100 text-amber-800"
                          : "bg-red-100 text-red-800"
                      }
                    >
                      {review.status.charAt(0).toUpperCase() + review.status.slice(1)}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-3">
                    <img
                      src={review.productImage}
                      alt={review.product}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <span className="text-sm font-medium">{review.product}</span>
                  </div>

                  <div>
                    <h4 className="font-medium">{review.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{review.content}</p>
                  </div>

                  {review.reply && (
                    <div className="bg-muted/50 rounded-lg p-3 mt-2">
                      <p className="text-sm font-medium">Your Reply:</p>
                      <p className="text-sm text-muted-foreground">{review.reply}</p>
                    </div>
                  )}

                  <div className="flex items-center gap-2 pt-2 border-t">
                    {review.status === "pending" && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1"
                          onClick={() => updateStatus(review.id, "approved")}
                        >
                          <Check className="h-3 w-3" />
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1"
                          onClick={() => updateStatus(review.id, "rejected")}
                        >
                          <X className="h-3 w-3" />
                          Reject
                        </Button>
                      </>
                    )}
                    {!review.reply && (
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-1"
                            onClick={() => setSelectedReview(review)}
                          >
                            <MessageSquare className="h-3 w-3" />
                            Reply
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Reply to Review</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 py-4">
                            <div className="bg-muted/50 p-3 rounded-lg">
                              <p className="text-sm font-medium">{review.customer}'s review:</p>
                              <p className="text-sm text-muted-foreground mt-1">{review.content}</p>
                            </div>
                            <Textarea
                              placeholder="Write your reply..."
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              rows={4}
                            />
                            <div className="flex justify-end gap-3">
                              <Button variant="outline" onClick={() => { setReplyText(""); setSelectedReview(null); }}>
                                Cancel
                              </Button>
                              <Button onClick={() => submitReply(review.id)} disabled={!replyText.trim()}>
                                Send Reply
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

import { Star, ThumbsUp, MessageSquare } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface Review {
  id: string;
  customer: string;
  initials: string;
  product: string;
  rating: number;
  comment: string;
  date: string;
}

const reviews: Review[] = [
  {
    id: "1",
    customer: "Anita Verma",
    initials: "AV",
    product: "Banarasi Silk Saree",
    rating: 5,
    comment: "Absolutely beautiful saree! The quality is amazing and the color is exactly as shown.",
    date: "2 hours ago",
  },
  {
    id: "2",
    customer: "Ritu Kapoor",
    initials: "RK",
    product: "Anarkali Suit",
    rating: 4,
    comment: "Great fitting and lovely embroidery work. Delivery was fast.",
    date: "5 hours ago",
  },
  {
    id: "3",
    customer: "Sunita Devi",
    initials: "SD",
    product: "Cotton Kurti Set",
    rating: 5,
    comment: "Perfect for daily wear. Very comfortable fabric.",
    date: "1 day ago",
  },
];

export function RecentReviews() {
  return (
    <div className="stat-card animate-fade-up" style={{ animationDelay: "250ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-display text-lg font-semibold">Recent Reviews</h3>
          <p className="text-sm text-muted-foreground">Customer feedback</p>
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-success/10">
          <Star className="h-4 w-4 fill-success text-success" />
          <span className="text-sm font-semibold text-success">4.8</span>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="p-3 rounded-xl bg-muted/50 space-y-2">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {review.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{review.customer}</p>
                  <p className="text-xs text-muted-foreground">{review.product}</p>
                </div>
              </div>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-warning text-warning" />
                ))}
              </div>
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2">{review.comment}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{review.date}</span>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <ThumbsUp className="h-3 w-3" />
                  <span>Helpful</span>
                </button>
                <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                  <MessageSquare className="h-3 w-3" />
                  <span>Reply</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

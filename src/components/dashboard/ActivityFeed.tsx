import { Package, ShoppingCart, Star, Truck } from "lucide-react";

const activities = [
  {
    id: "1",
    type: "order",
    icon: ShoppingCart,
    title: "New order received",
    description: "Order #1234 - Banarasi Silk Saree",
    amount: "₹8,999",
    time: "2 min ago",
    color: "bg-primary/10 text-primary",
  },
  {
    id: "2",
    type: "shipped",
    icon: Truck,
    title: "Order shipped",
    description: "Order #1230 dispatched via BlueDart",
    time: "15 min ago",
    color: "bg-info/10 text-info",
  },
  {
    id: "3",
    type: "stock",
    icon: Package,
    title: "Stock updated",
    description: "Added 50 units of Cotton Kurtis",
    time: "1 hour ago",
    color: "bg-success/10 text-success",
  },
  {
    id: "4",
    type: "review",
    icon: Star,
    title: "New 5-star review",
    description: "Lehenga Choli received excellent rating",
    time: "2 hours ago",
    color: "bg-warning/10 text-warning",
  },
];

export function ActivityFeed() {
  return (
    <div className="stat-card animate-fade-up" style={{ animationDelay: "350ms" }}>
      <div className="mb-4">
        <h3 className="font-display text-lg font-semibold">Activity Feed</h3>
        <p className="text-sm text-muted-foreground">Latest store activity</p>
      </div>

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border" />

        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="relative flex items-start gap-4 pl-9">
              <div
                className={`absolute left-0 flex h-8 w-8 items-center justify-center rounded-full ${activity.color}`}
              >
                <activity.icon className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium truncate">{activity.title}</p>
                  {activity.amount && (
                    <span className="text-sm font-semibold text-success">{activity.amount}</span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground truncate">{activity.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

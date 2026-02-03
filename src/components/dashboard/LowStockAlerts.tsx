import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface StockAlert {
  id: string;
  product: string;
  category: string;
  stock: number;
  threshold: number;
}

const alerts: StockAlert[] = [
  { id: "1", product: "Chanderi Silk Saree", category: "Ethnic Wear", stock: 3, threshold: 10 },
  { id: "2", product: "Cotton Kurti (Blue)", category: "Kurtis", stock: 5, threshold: 15 },
  { id: "3", product: "Palazzo Pants (Black)", category: "Bottom Wear", stock: 2, threshold: 10 },
  { id: "4", product: "Maxi Dress (Floral)", category: "Western Wear", stock: 4, threshold: 12 },
];

export function LowStockAlerts() {
  return (
    <div className="stat-card animate-fade-up" style={{ animationDelay: "300ms" }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-warning/10">
            <AlertTriangle className="h-4 w-4 text-warning" />
          </div>
          <div>
            <h3 className="font-display font-semibold">Low Stock Alerts</h3>
            <p className="text-xs text-muted-foreground">{alerts.length} items need attention</p>
          </div>
        </div>
        <Button variant="outline" size="sm">
          Manage
        </Button>
      </div>

      <div className="space-y-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">{alert.product}</p>
                <p className="text-xs text-muted-foreground">{alert.category}</p>
              </div>
              <span className="text-sm font-semibold text-warning">
                {alert.stock} left
              </span>
            </div>
            <Progress
              value={(alert.stock / alert.threshold) * 100}
              className="h-1.5"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

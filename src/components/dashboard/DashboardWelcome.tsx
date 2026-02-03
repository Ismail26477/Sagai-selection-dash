import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export function DashboardWelcome() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 animate-fade-up">
      <div>
        <h1 className="font-display text-2xl lg:text-3xl font-bold text-foreground">
          Welcome back! 👋
        </h1>
        <p className="text-muted-foreground mt-1">
          Here's what's happening with your store today.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" className="gap-2">
          <Calendar className="h-4 w-4" />
          <span className="hidden sm:inline">{today}</span>
          <span className="sm:hidden">Today</span>
        </Button>
        <Button className="gradient-rose border-0">
          Add Product
        </Button>
      </div>
    </div>
  );
}

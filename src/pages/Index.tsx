import {
  ShoppingBag,
  IndianRupee,
  Package,
  Users,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { DashboardWelcome } from "@/components/dashboard/DashboardWelcome";
import { StatCard } from "@/components/dashboard/StatCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { CategoryChart } from "@/components/dashboard/CategoryChart";
import { RecentOrdersTable } from "@/components/dashboard/RecentOrdersTable";
import { LowStockAlerts } from "@/components/dashboard/LowStockAlerts";
import { RecentReviews } from "@/components/dashboard/RecentReviews";
import { ActivityFeed } from "@/components/dashboard/ActivityFeed";

const stats = [
  {
    title: "Total Orders",
    value: "1,284",
    change: "+12% from last month",
    changeType: "positive" as const,
    icon: ShoppingBag,
    iconBgClass: "gradient-rose",
  },
  {
    title: "Total Revenue",
    value: "₹18,45,600",
    change: "+8.2% from last month",
    changeType: "positive" as const,
    icon: IndianRupee,
    iconBgClass: "gradient-gold",
  },
  {
    title: "Total Products",
    value: "456",
    change: "24 added this week",
    changeType: "neutral" as const,
    icon: Package,
    iconBgClass: "gradient-sage",
  },
  {
    title: "Total Customers",
    value: "3,847",
    change: "+156 new this month",
    changeType: "positive" as const,
    icon: Users,
    iconBgClass: "gradient-teal",
  },
];

const Index = () => {
  return (
    <DashboardLayout>
      <DashboardWelcome />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6 mb-6">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.title}
            {...stat}
            delay={index * 50}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mb-6">
        <div className="lg:col-span-2">
          <SalesChart />
        </div>
        <CategoryChart />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 lg:gap-6 mb-6">
        <div className="xl:col-span-2">
          <RecentOrdersTable />
        </div>
        <LowStockAlerts />
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <RecentReviews />
        <ActivityFeed />
      </div>
    </DashboardLayout>
  );
};

export default Index;

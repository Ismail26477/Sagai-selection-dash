import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const data = [
  { name: "Sarees", value: 35, color: "hsl(350, 60%, 55%)" },
  { name: "Kurtis", value: 28, color: "hsl(38, 70%, 55%)" },
  { name: "Lehengas", value: 18, color: "hsl(145, 45%, 45%)" },
  { name: "Western", value: 12, color: "hsl(185, 50%, 45%)" },
  { name: "Others", value: 7, color: "hsl(20, 10%, 60%)" },
];

export function CategoryChart() {
  return (
    <div className="stat-card animate-fade-up" style={{ animationDelay: "150ms" }}>
      <div className="mb-4">
        <h3 className="font-display text-lg font-semibold">Sales by Category</h3>
        <p className="text-sm text-muted-foreground">Product distribution</p>
      </div>

      <div className="flex items-center gap-4">
        <div className="h-[180px] w-[180px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(30, 20%, 88%)",
                  borderRadius: "12px",
                  boxShadow: "0 4px 16px -4px rgba(0,0,0,0.1)",
                }}
                formatter={(value: number) => [`${value}%`, "Share"]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="flex-1 space-y-2">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">{item.name}</span>
              </div>
              <span className="text-sm font-semibold">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

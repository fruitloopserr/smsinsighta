import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, AlertCircle, DollarSign } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Insights = () => {
  const categorySpending = [
    { name: "Utilities", value: 15420, color: "#3b82f6" },
    { name: "Shopping", value: 22680, color: "#8b5cf6" },
    { name: "Food & Dining", value: 8340, color: "#10b981" },
    { name: "Transport", value: 4230, color: "#f59e0b" },
    { name: "Investments", value: 31200, color: "#ec4899" },
  ];

  const dailySpending = [
    { day: "Mon", amount: 1850 },
    { day: "Tue", amount: 2340 },
    { day: "Wed", amount: 1920 },
    { day: "Thu", amount: 3120 },
    { day: "Fri", amount: 2680 },
    { day: "Sat", amount: 4210 },
    { day: "Sun", amount: 1560 },
  ];

  const monthlyTrend = [
    { month: "May", spending: 78420 },
    { month: "Jun", spending: 85320 },
    { month: "Jul", spending: 92140 },
    { month: "Aug", spending: 88650 },
    { month: "Sep", spending: 81870 },
  ];

  const totalSpending = categorySpending.reduce((sum, cat) => sum + cat.value, 0);
  const avgDailySpending = dailySpending.reduce((sum, day) => sum + day.amount, 0) / dailySpending.length;
  const lastMonthSpending = monthlyTrend[monthlyTrend.length - 2].spending;
  const currentMonthSpending = monthlyTrend[monthlyTrend.length - 1].spending;
  const monthlyChange = ((currentMonthSpending - lastMonthSpending) / lastMonthSpending) * 100;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">
            Spending Insights Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            AI-powered financial analysis from your SMS data
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid md:grid-cols-3 gap-6">
          <InsightCard
            icon={<DollarSign className="w-6 h-6" />}
            title="Average Daily Spending"
            value={`₹${avgDailySpending.toLocaleString()}`}
            description="Based on recent transaction patterns"
            type="info"
          />
          <InsightCard
            icon={<TrendingUp className="w-6 h-6" />}
            title="Highest Spending Category"
            value="Investments"
            description="₹31,200 spent this month"
            type="success"
          />
          <InsightCard
            icon={monthlyChange < 0 ? <TrendingDown className="w-6 h-6" /> : <TrendingUp className="w-6 h-6" />}
            title="Monthly Comparison"
            value={`${monthlyChange > 0 ? "+" : ""}${monthlyChange.toFixed(1)}%`}
            description={monthlyChange < 0 ? "Spending decreased ✓" : "Spending increased"}
            type={monthlyChange < 0 ? "success" : "warning"}
          />
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Which category eats most of my money?
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categorySpending}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categorySpending.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 text-center">
              <p className="text-sm text-muted-foreground">
                Total spending: ₹{totalSpending.toLocaleString()}
              </p>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Daily Spending Pattern
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailySpending}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                <Bar dataKey="amount" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 text-center">
              <p className="text-sm text-muted-foreground">
                Average: ₹{avgDailySpending.toLocaleString()} per day
              </p>
            </div>
          </Card>

          <Card className="p-6 md:col-span-2">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Monthly Spending Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="spending"
                  stroke="hsl(var(--primary))"
                  strokeWidth={3}
                  name="Monthly Spending"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Summary Alert */}
        <Card className="p-6 bg-muted border-l-4 border-l-primary">
          <div className="flex gap-4">
            <AlertCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground">
                AI-Powered Insights Summary
              </h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  • Your average daily spending is <strong className="text-foreground">₹{avgDailySpending.toLocaleString()}</strong>,
                  with weekends showing higher activity
                </li>
                <li>
                  • <strong className="text-foreground">Investments</strong> account for the largest portion (38%) of your spending,
                  followed by Shopping (28%)
                </li>
                <li>
                  • Compared to last month, you've {monthlyChange < 0 ? "reduced" : "increased"} spending by{" "}
                  <strong className={monthlyChange < 0 ? "text-success" : "text-warning"}>
                    {Math.abs(monthlyChange).toFixed(1)}%
                  </strong>
                  {monthlyChange < 0 ? " - Great job!" : " - Consider budgeting"}
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

interface InsightCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  description: string;
  type: "success" | "warning" | "info";
}

const InsightCard = ({ icon, title, value, description, type }: InsightCardProps) => {
  const colorMap = {
    success: "text-success",
    warning: "text-warning",
    info: "text-primary",
  };

  return (
    <Card className="p-6">
      <div className="flex items-start gap-4">
        <div className={`p-3 bg-muted rounded-lg ${colorMap[type]}`}>{icon}</div>
        <div className="space-y-1 flex-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
    </Card>
  );
};

export default Insights;

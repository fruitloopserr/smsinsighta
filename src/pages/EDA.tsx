import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const EDA = () => {
  const navigate = useNavigate();

  // Sample data for visualizations
  const categoryData = [
    { name: "Financial", value: 376, color: "#3b82f6" },
    { name: "Non-Financial", value: 1980, color: "#94a3b8" },
  ];

  const amountDistribution = [
    { range: "0-1000", count: 145 },
    { range: "1000-3000", count: 98 },
    { range: "3000-5000", count: 67 },
    { range: "5000-10000", count: 44 },
    { range: "10000+", count: 22 },
  ];

  const messageLength = [
    { category: "Short (< 50)", count: 892 },
    { category: "Medium (50-100)", count: 1102 },
    { category: "Long (> 100)", count: 362 },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">
            Exploratory Data Analysis
          </h1>
          <p className="text-muted-foreground text-lg">
            Statistical insights and data distribution
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Message Category Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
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
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Transaction Amount Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={amountDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--primary))" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Message Length Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={messageLength}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--accent))" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-foreground">
              Key Statistics
            </h3>
            <div className="space-y-4">
              <StatRow label="Total Messages" value="2,356" />
              <StatRow label="Financial Messages" value="376 (16%)" />
              <StatRow label="Avg Message Length" value="87 characters" />
              <StatRow label="Unique Merchants" value="142" />
              <StatRow label="Date Range" value="May 2025 - Sep 2025" />
              <StatRow
                label="Avg Transaction Amount"
                value="₹2,847"
                highlight
              />
            </div>
          </Card>
        </div>

        <div className="flex justify-end pt-4">
          <Button size="lg" onClick={() => navigate("/training")}>
            Proceed to Model Training <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

interface StatRowProps {
  label: string;
  value: string;
  highlight?: boolean;
}

const StatRow = ({ label, value, highlight }: StatRowProps) => (
  <div className="flex justify-between items-center py-2 border-b border-border last:border-0">
    <span className="text-muted-foreground">{label}</span>
    <span
      className={`font-semibold ${
        highlight ? "text-primary text-lg" : "text-foreground"
      }`}
    >
      {value}
    </span>
  </div>
);

export default EDA;

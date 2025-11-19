import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, AlertCircle, ArrowRight } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface CleaningStats {
  totalMessages: number;
  duplicatesRemoved: number;
  normalizedMessages: number;
  punctuationCleaned: number;
  finalCount: number;
}

const Cleaning = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [stats, setStats] = useState<CleaningStats | null>(null);

  useEffect(() => {
    // Simulate data cleaning process
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          // Simulate cleaning results
          setStats({
            totalMessages: 2404,
            duplicatesRemoved: 48,
            normalizedMessages: 2356,
            punctuationCleaned: 2356,
            finalCount: 2356,
          });
          return 100;
        }
        return prev + 10;
      });
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Data Cleaning</h1>
          <p className="text-muted-foreground text-lg">
            Preprocessing and cleaning your SMS datasets
          </p>
        </div>

        <Card className="p-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Cleaning Progress</span>
                <span className="text-sm font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>

            {stats && (
              <div className="grid md:grid-cols-2 gap-6 pt-6">
                <StatCard
                  icon={<CheckCircle className="w-6 h-6 text-primary" />}
                  label="Total Messages"
                  value={stats.totalMessages.toLocaleString()}
                  description="Original dataset size"
                />
                <StatCard
                  icon={<XCircle className="w-6 h-6 text-destructive" />}
                  label="Duplicates Removed"
                  value={stats.duplicatesRemoved.toLocaleString()}
                  description="Identical messages filtered"
                />
                <StatCard
                  icon={<CheckCircle className="w-6 h-6 text-success" />}
                  label="Normalized Messages"
                  value={stats.normalizedMessages.toLocaleString()}
                  description="Text standardization applied"
                />
                <StatCard
                  icon={<CheckCircle className="w-6 h-6 text-success" />}
                  label="Final Dataset Size"
                  value={stats.finalCount.toLocaleString()}
                  description="Clean messages ready for analysis"
                />
              </div>
            )}

            {stats && (
              <div className="bg-muted rounded-lg p-6 space-y-4">
                <h3 className="font-semibold text-foreground flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  Cleaning Steps Applied
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Duplicate message removal
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Text normalization (lowercase, whitespace trimming)
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Punctuation standardization
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    Special character handling
                  </li>
                </ul>
              </div>
            )}

            {stats && (
              <div className="flex justify-end pt-4">
                <Button size="lg" onClick={() => navigate("/eda")}>
                  Continue to EDA <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
}

const StatCard = ({ icon, label, value, description }: StatCardProps) => (
  <Card className="p-6">
    <div className="flex items-start gap-4">
      <div className="p-3 bg-muted rounded-lg">{icon}</div>
      <div className="space-y-1 flex-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{description}</p>
      </div>
    </div>
  </Card>
);

export default Cleaning;

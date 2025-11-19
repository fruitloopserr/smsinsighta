import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, ArrowRight, TrendingUp } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Training = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [trainingComplete, setTrainingComplete] = useState(false);

  const trainingData = [
    { epoch: 1, accuracy: 0.72, loss: 0.48 },
    { epoch: 2, accuracy: 0.81, loss: 0.35 },
    { epoch: 3, accuracy: 0.87, loss: 0.24 },
    { epoch: 4, accuracy: 0.91, loss: 0.17 },
    { epoch: 5, accuracy: 0.94, loss: 0.12 },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTrainingComplete(true);
          return 100;
        }
        return prev + 5;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-foreground">Model Training</h1>
          <p className="text-muted-foreground text-lg">
            Training text classifier on labeled SMS data
          </p>
        </div>

        <Card className="p-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Training Progress</span>
                <span className="text-sm font-medium">{progress}%</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>

            {trainingComplete && (
              <>
                <div className="grid md:grid-cols-3 gap-6 pt-6">
                  <MetricCard
                    label="Final Accuracy"
                    value="94.2%"
                    icon={<TrendingUp className="w-6 h-6 text-success" />}
                  />
                  <MetricCard
                    label="Precision"
                    value="92.8%"
                    icon={<CheckCircle className="w-6 h-6 text-success" />}
                  />
                  <MetricCard
                    label="Recall"
                    value="93.5%"
                    icon={<CheckCircle className="w-6 h-6 text-success" />}
                  />
                </div>

                <Card className="p-6 bg-muted">
                  <h3 className="text-lg font-semibold mb-4 text-foreground">
                    Training Metrics Over Epochs
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={trainingData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="epoch" label={{ value: "Epoch", position: "insideBottom", offset: -5 }} />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="accuracy"
                        stroke="hsl(var(--success))"
                        strokeWidth={2}
                        name="Accuracy"
                      />
                      <Line
                        type="monotone"
                        dataKey="loss"
                        stroke="hsl(var(--destructive))"
                        strokeWidth={2}
                        name="Loss"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>

                <div className="bg-muted rounded-lg p-6 space-y-4">
                  <h3 className="font-semibold text-foreground">Model Details</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Algorithm</p>
                      <p className="font-medium text-foreground">
                        TF-IDF + Logistic Regression
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Training Samples</p>
                      <p className="font-medium text-foreground">376 labeled SMS</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Features</p>
                      <p className="font-medium text-foreground">
                        5000 TF-IDF features
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Cross-Validation</p>
                      <p className="font-medium text-foreground">5-fold CV</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <Button size="lg" onClick={() => navigate("/insights")}>
                    View Insights Dashboard{" "}
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

interface MetricCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
}

const MetricCard = ({ label, value, icon }: MetricCardProps) => (
  <Card className="p-6">
    <div className="flex items-start gap-4">
      <div className="p-3 bg-muted rounded-lg">{icon}</div>
      <div className="space-y-1 flex-1">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-bold text-foreground">{value}</p>
      </div>
    </div>
  </Card>
);

export default Training;

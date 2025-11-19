import { NavLink } from "@/components/NavLink";
import { Upload, Droplets, BarChart3, Cpu, LineChart } from "lucide-react";

const Navigation = () => {
  const navItems = [
    { path: "/", label: "Upload", icon: Upload },
    { path: "/cleaning", label: "Cleaning", icon: Droplets },
    { path: "/eda", label: "EDA", icon: BarChart3 },
    { path: "/training", label: "Training", icon: Cpu },
    { path: "/insights", label: "Insights", icon: LineChart },
  ];

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/80">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <LineChart className="w-6 h-6 text-primary" />
            <span className="font-bold text-lg text-foreground">SMS Analyzer</span>
          </div>
          <div className="flex gap-1">
            {navItems.map(({ path, label, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                activeClassName="text-primary bg-primary/10"
              >
                <Icon className="w-4 h-4" />
                <span className="hidden md:inline">{label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;

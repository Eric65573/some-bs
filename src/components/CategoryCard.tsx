import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  useCaseCount: number;
  gradient: string;
}

const CategoryCard = ({ title, description, icon: Icon, useCaseCount, gradient }: CategoryCardProps) => {
  return (
    <Card className="card-glow group cursor-pointer border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader className="space-y-4">
        <div className={`w-16 h-16 rounded-2xl ${gradient} flex items-center justify-center mb-4`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        <div>
          <CardTitle className="text-xl mb-2">{title}</CardTitle>
          <CardDescription className="text-muted-foreground">
            {description}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            {useCaseCount} use cases
          </span>
          <Link to={`/use-cases?category=${encodeURIComponent(title)}`}>
            <Button variant="ai" size="sm" className="group-hover:translate-x-1 transition-transform">
              Explore
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default CategoryCard;
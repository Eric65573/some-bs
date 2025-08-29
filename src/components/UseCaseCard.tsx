import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Zap } from "lucide-react";

interface UseCaseCardProps {
  title: string;
  description: string;
  category: string;
  tags: string[];
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  impact: "Low" | "Medium" | "High";
}

const UseCaseCard = ({ title, description, category, tags, difficulty, impact }: UseCaseCardProps) => {
  const getDifficultyColor = (level: string) => {
    switch (level) {
      case "Beginner": return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Intermediate": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Advanced": return "bg-red-500/20 text-red-400 border-red-500/30";
      default: return "bg-muted";
    }
  };

  const getImpactColor = (level: string) => {
    switch (level) {
      case "High": return "text-accent";
      case "Medium": return "text-yellow-400";
      case "Low": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  return (
    <Card className="card-glow group cursor-pointer border-border/50 bg-card/50 backdrop-blur-sm h-full">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-xs">
                {category}
              </Badge>
              <Badge variant="outline" className={`text-xs ${getDifficultyColor(difficulty)}`}>
                {difficulty}
              </Badge>
            </div>
            <CardTitle className="text-lg group-hover:gradient-text transition-all duration-300">
              {title}
            </CardTitle>
          </div>
          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
        </div>
        <CardDescription className="text-sm leading-relaxed">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-border/50">
            <div className="flex items-center gap-2">
              <Zap className={`w-4 h-4 ${getImpactColor(impact)}`} />
              <span className="text-sm text-muted-foreground">
                {impact} Impact
              </span>
            </div>
            <span className="text-xs text-muted-foreground">
              Learn more →
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default UseCaseCard;
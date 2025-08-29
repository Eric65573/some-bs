import CategoryCard from "@/components/CategoryCard";
import { 
  Brain, 
  Heart, 
  GraduationCap, 
  Building2, 
  Palette, 
  ShoppingCart,
  Car,
  Shield,
  TrendingUp,
  Gamepad2,
  Mic,
  Camera
} from "lucide-react";

const Categories = () => {
  const categories = [
    {
      title: "Healthcare",
      description: "AI applications in medical diagnosis, drug discovery, and patient care",
      icon: Heart,
      useCaseCount: 89,
      gradient: "bg-gradient-to-br from-red-500 to-pink-600",
    },
    {
      title: "Education",
      description: "Personalized learning, automated grading, and educational assistance",
      icon: GraduationCap,
      useCaseCount: 67,
      gradient: "bg-gradient-to-br from-blue-500 to-indigo-600",
    },
    {
      title: "Business & Finance",
      description: "Fraud detection, risk assessment, and automated decision making",
      icon: Building2,
      useCaseCount: 124,
      gradient: "bg-gradient-to-br from-green-500 to-emerald-600",
    },
    {
      title: "Creative Arts",
      description: "AI-powered design, music generation, and content creation",
      icon: Palette,
      useCaseCount: 45,
      gradient: "bg-gradient-to-br from-purple-500 to-violet-600",
    },
    {
      title: "E-commerce",
      description: "Recommendation systems, chatbots, and inventory management",
      icon: ShoppingCart,
      useCaseCount: 78,
      gradient: "bg-gradient-to-br from-orange-500 to-red-600",
    },
    {
      title: "Transportation",
      description: "Autonomous vehicles, route optimization, and traffic management",
      icon: Car,
      useCaseCount: 56,
      gradient: "bg-gradient-to-br from-cyan-500 to-blue-600",
    },
    {
      title: "Cybersecurity",
      description: "Threat detection, malware analysis, and security monitoring",
      icon: Shield,
      useCaseCount: 42,
      gradient: "bg-gradient-to-br from-gray-600 to-gray-800",
    },
    {
      title: "Marketing",
      description: "Customer segmentation, ad targeting, and campaign optimization",
      icon: TrendingUp,
      useCaseCount: 93,
      gradient: "bg-gradient-to-br from-yellow-500 to-orange-600",
    },
    {
      title: "Gaming",
      description: "NPC behavior, procedural generation, and player analytics",
      icon: Gamepad2,
      useCaseCount: 34,
      gradient: "bg-gradient-to-br from-pink-500 to-rose-600",
    },
    {
      title: "Speech & Audio",
      description: "Voice recognition, text-to-speech, and audio processing",
      icon: Mic,
      useCaseCount: 61,
      gradient: "bg-gradient-to-br from-teal-500 to-cyan-600",
    },
    {
      title: "Computer Vision",
      description: "Image recognition, object detection, and visual analysis",
      icon: Camera,
      useCaseCount: 87,
      gradient: "bg-gradient-to-br from-indigo-500 to-purple-600",
    },
    {
      title: "Research & Science",
      description: "Data analysis, hypothesis generation, and research acceleration",
      icon: Brain,
      useCaseCount: 72,
      gradient: "bg-gradient-to-br from-emerald-500 to-teal-600",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Explore AI by <span className="gradient-text">Category</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how artificial intelligence is revolutionizing different industries
            and transforming the way we work, learn, and live.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <CategoryCard
              key={index}
              title={category.title}
              description={category.description}
              icon={category.icon}
              useCaseCount={category.useCaseCount}
              gradient={category.gradient}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
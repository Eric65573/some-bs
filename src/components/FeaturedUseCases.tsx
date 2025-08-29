import UseCaseCard from "@/components/UseCaseCard";

const FeaturedUseCases = () => {
  const featuredUseCases = [
    {
      title: "AI-Powered Medical Diagnosis",
      description: "Machine learning algorithms analyze medical images to detect diseases like cancer, helping doctors make faster and more accurate diagnoses.",
      category: "Healthcare",
      tags: ["Computer Vision", "Deep Learning", "Medical Imaging"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Personalized Learning Platforms",
      description: "Adaptive AI systems that customize educational content based on individual learning styles, pace, and comprehension levels.",
      category: "Education",
      tags: ["Natural Language Processing", "Recommendation Systems", "Analytics"],
      difficulty: "Intermediate" as const,
      impact: "High" as const,
    },
    {
      title: "Fraud Detection Systems",
      description: "Real-time AI monitoring of financial transactions to identify suspicious patterns and prevent fraudulent activities.",
      category: "Finance",
      tags: ["Anomaly Detection", "Machine Learning", "Real-time Analytics"],
      difficulty: "Advanced" as const,
      impact: "High" as const,
    },
    {
      title: "Smart Content Recommendation",
      description: "AI algorithms that analyze user behavior and preferences to suggest relevant products, movies, or content.",
      category: "E-commerce",
      tags: ["Collaborative Filtering", "Machine Learning", "User Analytics"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
    {
      title: "Automated Customer Support",
      description: "Intelligent chatbots that understand natural language and provide instant, accurate responses to customer inquiries.",
      category: "Business",
      tags: ["Natural Language Processing", "Chatbots", "Automation"],
      difficulty: "Beginner" as const,
      impact: "Medium" as const,
    },
    {
      title: "AI Art Generation",
      description: "Creative AI models that generate unique artwork, designs, and visual content based on text prompts and style preferences.",
      category: "Creative",
      tags: ["Generative AI", "Computer Vision", "Style Transfer"],
      difficulty: "Intermediate" as const,
      impact: "Medium" as const,
    },
  ];

  return (
    <section className="py-24 px-6 bg-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Use Cases</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore some of the most impactful and innovative AI applications
            that are already changing the world today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredUseCases.map((useCase, index) => (
            <UseCaseCard
              key={index}
              title={useCase.title}
              description={useCase.description}
              category={useCase.category}
              tags={useCase.tags}
              difficulty={useCase.difficulty}
              impact={useCase.impact}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedUseCases;
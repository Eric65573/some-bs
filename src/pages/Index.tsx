import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedUseCases from "@/components/FeaturedUseCases";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Categories />
      <FeaturedUseCases />
    </div>
  );
};

export default Index;

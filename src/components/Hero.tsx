import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/ai-hero.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="AI Technology Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background/90" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles className="w-6 h-6 text-accent" />
          <span className="text-accent font-medium tracking-wide">Discover AI Applications</span>
        </div>
        
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight">
          <span className="gradient-text">AI Use Cases</span>
          <br />
          <span className="text-foreground">Directory</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
          Explore hundreds of practical AI applications across industries. From healthcare to education, 
          discover how artificial intelligence is transforming the world.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Link to="/use-cases">
            <Button variant="hero" size="lg" className="group">
              Browse Categories
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Button variant="outline" size="lg">
            Latest AI News
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold gradient-text">500+</div>
            <div className="text-muted-foreground">Use Cases</div>
          </div>
          <div>
            <div className="text-3xl font-bold gradient-text">15</div>
            <div className="text-muted-foreground">Industries</div>
          </div>
          <div>
            <div className="text-3xl font-bold gradient-text">100+</div>
            <div className="text-muted-foreground">Companies</div>
          </div>
          <div>
            <div className="text-3xl font-bold gradient-text">Daily</div>
            <div className="text-muted-foreground">Updates</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
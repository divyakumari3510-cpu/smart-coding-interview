import { Link } from "react-router-dom";
import { Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const Index = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center animate-fade-in space-y-6">
      <div className="flex items-center justify-center gap-3">
        <Code2 className="h-12 w-12 text-primary" />
        <h1 className="font-display text-4xl font-bold">SmartCode</h1>
      </div>
      <p className="text-lg text-muted-foreground max-w-md mx-auto">Smart Coding Interview & Practice Platform</p>
      <div className="flex gap-3 justify-center">
        <Button asChild className="gradient-primary text-primary-foreground"><Link to="/login">Sign In</Link></Button>
        <Button asChild variant="outline"><Link to="/register">Get Started</Link></Button>
      </div>
    </div>
  </div>
);

export default Index;

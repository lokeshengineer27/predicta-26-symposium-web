import { useNavigate } from "react-router-dom";
import { ArrowLeft, Code2, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

const categories = [
  {
    title: "Technical Events",
    description: "Showcase your coding, design & analytical skills",
    icon: Code2,
    path: "/technical",
    glow: "glow-cyan",
  },
  {
    title: "Non-Technical Events",
    description: "Games, quizzes, sports & creative fun",
    icon: Gamepad2,
    path: "/non-technical",
    glow: "glow-purple",
  },
];

const EventCategories = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      <div className="flex-1 max-w-4xl mx-auto w-full px-4 py-12">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="mb-8 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        <h1 className="text-4xl sm:text-5xl font-bold text-gradient text-center mb-12">
          Event Categories
        </h1>

        <div className="grid sm:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <button
              key={cat.title}
              onClick={() => navigate(cat.path)}
              className={`group rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-8 text-left transition-all duration-300 hover:scale-[1.03] hover:border-primary/50 ${cat.glow.replace("glow", "hover:glow")}`}
            >
              <cat.icon className="h-12 w-12 text-primary mb-4 transition-transform group-hover:scale-110" />
              <h2 className="text-2xl font-bold text-foreground mb-2">{cat.title}</h2>
              <p className="text-muted-foreground">{cat.description}</p>
            </button>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventCategories;

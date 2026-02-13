import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CountdownTimer from "@/components/CountdownTimer";
import Footer from "@/components/Footer";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 text-center gap-10">
        <div className="space-y-4">
          <div className="inline-block px-6 py-2 rounded-full bg-cyan-500/20 text-cyan-400 
               font-semiold tracking-wide animate-pulse">
               18 February 2026
          </div>
          <h1 className="text-5xl sm:text-7xl font-extrabold text-gradient leading-tight">
            PREDICTA'26
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-cyan-400 tracking-wide">
            A NATIONAL LEVEL SYMPOSIUM
          </p>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto">
            GLOBAL INSTITUTE OF ENGINEERING AND TECHNOLOGY <br /> 
            DEPARTMENT OF <br /> ARTIFICIAL INTELLIGENCE & DATA SCIENCE 
          </p>
        </div>

        <CountdownTimer />

        <Button
          size="lg"
          onClick={() => navigate("/categories")}
          className="text-lg px-12 py-6 rounded-full glow-cyan font-bold tracking-wide hover:scale-105 transition-transform"
        >
          Get Started
        </Button>
      </div>
      <Footer />
    </div>
  );
};

export default LandingPage;

import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import type { EventData } from "@/data/events";

interface Props {
  title: string;
  events: EventData[];
}

const EventListPage = ({ title, events }: Props) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      <div className="flex-1 max-w-5xl mx-auto w-full px-4 py-12">
        <Button
          variant="ghost"
          onClick={() => navigate("/categories")}
          className="mb-8 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        <h1 className="text-4xl sm:text-5xl font-bold text-gradient text-center mb-12">
          {title}
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((ev) => (
            <button
              key={ev.slug}
              onClick={() => navigate(`/event/${ev.slug}`)}
              className="group rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 text-left transition-all duration-300 hover:scale-[1.03] hover:border-primary/50 hover:glow-cyan"
            >
              <span className="text-4xl mb-4 block">{ev.icon}</span>
              <h3 className="text-xl font-semibold text-foreground group-hover:text-gradient transition-colors">
                {ev.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {ev.rules.length} rules • Tap to view
              </p>
            </button>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default EventListPage;

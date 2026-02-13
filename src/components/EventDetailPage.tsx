import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import Footer from "@/components/Footer";
import type { EventData } from "@/data/events";

const EventDetailPage = ({ event }: { event: EventData }) => {
  const [showQr, setShowQr] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-8">
        <Button
          variant="ghost"
          onClick={() =>
            navigate(event.category === "technical" ? "/technical" : "/non-technical")
          }
          className="mb-6 text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" /> Back
        </Button>

        {/* Header */}
        <div className="rounded-2xl overflow-hidden border border-border bg-card/60 backdrop-blur-sm mb-8">
          <div className="h-48 sm:h-56 flex items-center justify-center bg-gradient-to-br from-primary/20 via-accent/20 to-primary/10">
            <span className="text-7xl">{event.icon}</span>
          </div>
          <div className="p-6 sm:p-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gradient mb-2">
              {event.title}
            </h1>
            <span className="text-xs uppercase tracking-widest text-muted-foreground">
              {event.category === "technical"
                ? "Technical Event"
                : "Non-Technical Event"}
            </span>
          </div>
        </div>

        {/* Rules */}
        <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-sm p-6 sm:p-8 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-foreground">
            Rules & Guidelines
          </h2>
          <ul className="space-y-3">
            {event.rules.map((rule, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-muted-foreground"
              >
                <span className="mt-1 h-2 w-2 rounded-full bg-primary shrink-0" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center">
          <Button
            size="lg"
            className="px-10 glow-cyan text-base font-semibold"
            onClick={() => setShowQr(true)}
          >
            Register Now
          </Button>
        </div>

        <Dialog open={showQr} onOpenChange={setShowQr}>
          <DialogContent className="sm:max-w-md bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-center text-gradient text-xl">
                Scan to Register
              </DialogTitle>
            </DialogHeader>
            <div className="flex flex-col items-center gap-4 py-4">
              <div className="rounded-xl bg-white p-4">
                <img
                  src="/paper-qr.png"
                  alt="Registration QR Code"
                  className="w-56 h-56"
                />
              </div>
              <p className="text-sm text-muted-foreground text-center">
                Scan this QR code to register for{" "}
                <span className="font-semibold text-foreground">
                  {event.title}
                </span>
              </p>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      <Footer />
    </div>
  );
};

export default EventDetailPage;

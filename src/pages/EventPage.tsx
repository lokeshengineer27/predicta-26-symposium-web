import { useParams, Navigate } from "react-router-dom";
import EventDetailPage from "@/components/EventDetailPage";
import { allEvents } from "@/data/events";

const EventPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const event = allEvents.find((e) => e.slug === slug);

  if (!event) return <Navigate to="/categories" replace />;

  return <EventDetailPage event={event} />;
};

export default EventPage;

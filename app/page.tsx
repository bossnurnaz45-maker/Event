import { eventsMock } from "../lib/eventsMock";
import EventDashboard from "./components/EventDashboard/EventDashboard";

export default function Home() {
  const initialEvents = eventsMock;

  return <EventDashboard initialEvents={initialEvents} />;
}

import { Button } from "@/components/button";
import { Card, CardContent } from "@/components/card";
import { ArrowRight, Calendar } from "lucide-react";

export default function EventCard({ event = {} }) {
  // Add safety check for event prop
  if (!event || Object.keys(event).length === 0) {
    return (
      <div className="rounded-xl shadow-lg p-6 bg-white text-gray-500">
        <p>No event data available</p>
      </div>
    );
  }

  const cardClasses = event.isFeatured
    ? "bg-dark-green text-white"
    : "bg-white text-text-green";

  const buttonClasses = event.isFeatured
    ? "bg-primary-green text-white hover:bg-primary-green/90"
    : "bg-text-green text-white hover:bg-text-green/90";

  const detailButtonClasses = event.isFeatured
    ? "text-white hover:underline"
    : "text-text-green hover:underline";

  return (
    <Card className={`rounded-xl shadow-lg p-6 flex flex-col ${cardClasses}`}>
      <CardContent className="p-0 flex-grow">
        <div className="flex items-center gap-3 mb-4">
          <Calendar
            className={`h-6 w-6 ${
              event.isFeatured ? "text-white" : "text-text-green"
            }`}
          />
          <h3 className="text-xl font-semibold">
            {event.title || "Untitled Event"}
          </h3>
        </div>
        <p
          className={`text-sm leading-relaxed ${
            event.isFeatured ? "text-gray-200" : "text-gray-600"
          }`}
        >
          {event.description || "No description available"}
        </p>
      </CardContent>
      <div className="mt-6 flex flex-col sm:flex-row gap-3">
        <Button className={`px-6 py-3 rounded-lg ${buttonClasses}`}>
          Book A Seat <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        <Button
          variant="link"
          className={`px-0 py-0 h-auto ${detailButtonClasses}`}
        >
          Event Details <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
}

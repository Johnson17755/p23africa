import { ArrowRight } from "lucide-react";

// EventCard component with consistent styling
const EventCard = ({ event }) => {
  return (
    <div
      className={`
      bg-white/10 
      backdrop-blur-sm 
      border border-white/20 
      rounded-xl 
      p-6 
      hover:bg-white/15 
      transition-all 
      duration-300 
      ${event.isFeatured ? "ring-2 ring-white/30" : ""}
    `}
    >
      <h3 className="text-xl font-semibold mb-3 text-white">{event.title}</h3>
      <p className="text-gray-200 leading-relaxed">{event.description}</p>
      {event.isFeatured && (
        <div className="mt-4">
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
            Featured
          </span>
        </div>
      )}
    </div>
  );
};

const events = [
  {
    id: "1",
    title: "Event Name", // This card is below the header on the left
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    id: "2",
    title: "Vision & Execution", // Featured card, top-left of right section
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    isFeatured: true,
  },
  {
    id: "3",
    title: "Event Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    id: "4",
    title: "Event Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    id: "5",
    title: "Event Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
];

export default function Cards() {
  return (
    <div className="min-h-screen bg-emerald-600 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-green-900"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10 container mx-auto px-14 py-12 md:py-20">
        {/* Header and Cards Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
          {/* Left Section: Header + Card below header */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Upcoming Event For The Year
            </h1>
            <p className="text-lg md:text-xl text-gray-200">
              Explore upcoming events tailored to equip, connect, and empower
              businesses across Africa and beyond.
            </p>
            <button className="mt-4 w-fit px-6 py-3 rounded-lg text-green-800 bg-white hover:bg-gray-100 flex items-center transition-colors duration-200">
              See All Events <ArrowRight className="ml-2 h-5 w-5" />
            </button>
            {/* Card placed below the header, visible on all screen sizes */}
            <div className="mt-8">
              <EventCard event={events[0]} />
            </div>
          </div>

          {/* Right Section: Remaining 4 cards */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            {/* Top row of 2 cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <EventCard event={events[1]} /> {/* Vision & Execution */}
              <EventCard event={events[2]} />
            </div>
            {/* Bottom row of 2 cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <EventCard event={events[3]} />
              <EventCard event={events[4]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/button";
import { Card, CardContent } from "@/components/card";

export default function EventListing() {
  const [activeTab, setActiveTab] = useState("all");

  const events = [
    {
      id: 1,
      title: "Vision & Execution",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      featured: true,
    },
    {
      id: 2,
      title: "Event Name",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      featured: false,
    },
    {
      id: 3,
      title: "Event Name",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      featured: false,
    },
    {
      id: 4,
      title: "Event Name",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      featured: false,
    },
    {
      id: 5,
      title: "Event Name",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-28 py-8">
        {/* Filter Tabs */}
        <div className="block lg:hidden">
          <div className="flex bg-white rounded-t-lg shadow-lg overflow-hidden w-fit mb-8">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-8 py-4 font-semibold text-lg transition-colors ${
                activeTab === "all"
                  ? "bg-emerald-800 text-white"
                  : "bg-white text-emerald-800 hover:bg-gray-50"
              }`}
            >
              All Event
            </button>
            <button
              onClick={() => setActiveTab("brn")}
              className={`px-8 py-4 font-semibold text-lg transition-colors ${
                activeTab === "brn"
                  ? "bg-emerald-800 text-white"
                  : "bg-white text-emerald-800 hover:bg-gray-50"
              }`}
            >
              BRN Only
            </button>
          </div>
        </div>

        {/* Main Grid with Title Section and Events */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Title Section */}
          <div className="b text-white p-8 rounded-none lg:col-span-1">
            <h1 className="text-3xl lg:text-4xl font-bold mb-6">
              Upcoming Event For The Year
            </h1>
            <p className="text-emerald-100 mb-8 leading-relaxed">
              Explore upcoming events tailored to equip, connect, and empower
              businesses across Africa and beyond.
            </p>
            <Button className="bg-white text-emerald-600 hover:bg-gray-100 px-6 py-3 font-semibold rounded-xl">
              See All Events
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Event Cards */}
          {events.map((event, index) => (
            <Card
              key={event.id}
              className={`shadow-lg hover:shadow-xl transition-shadow duration-300 ${
                index === 0 ? "rounded-none" : "rounded-2xl"
              } ${
                event.featured
                  ? "bg-emerald-800 text-white"
                  : "bg-white text-gray-800"
              }`}
            >
              <CardContent className="p-6 pt-4 pb-4 max-h-[350px] flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar
                    className={`h-8 w-8 ${
                      event.featured ? "text-white" : "text-emerald-600"
                    }`}
                  />
                  <h3 className="text-xl font-bold">{event.title}</h3>
                </div>

                <p
                  className={`mb-6 flex-grow leading-relaxed ${
                    event.featured ? "text-emerald-100" : "text-gray-600"
                  }`}
                >
                  {event.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant={event.featured ? "outline" : "default"}
                    className={`flex-1 ${
                      event.featured
                        ? "border-white text-white hover:bg-white hover:text-emerald-800"
                        : "bg-emerald-600 hover:bg-emerald-700 text-white"
                    } rounded-xl font-semibold`}
                  >
                    Book A Seat
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>

                  <Button
                    variant="ghost"
                    className={`flex-1 ${
                      event.featured
                        ? "text-white hover:bg-emerald-700"
                        : "text-emerald-600 hover:bg-emerald-50"
                    } rounded-xl font-semibold`}
                  >
                    Event Details
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const slideFromLeft = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const slideFromRight = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const slideFromTop = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-[#E8F5F0] relative overflow-hidden">
      <motion.div
        className="container mx-auto px-23 py-8 lg:py-16 "
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header Text */}
        <motion.div
          className="text-center lg:text-right mb-8 lg:mb-12 lg:pr-8"
          variants={slideFromTop}
        >
          <h1 className="text-4xl md:text-5xl lg:text-4xl xl:text-7xl font-bold text-[#1B4B3A] leading-tight mb-2">
            Gaining Knowledge
          </h1>
          <p className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-[#1B4B3A] font-light">
            Through Connection.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
          {/* Left Side - Geometric Elements */}
          <motion.div
            className="order-2 lg:order-1 flex justify-center lg:justify-start"
            variants={slideFromLeft}
          >
            <div className="relative w-full max-w-sm lg:max-w-md">
              {/* Geometric Shapes Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                {/* Top Row */}
                <div className="flex gap-3">
                  <div className="w-30 h-30 bg-[#76ab98] rounded-full flex items-center justify-center">
                    <ArrowDown className="h-14 w-14" />
                  </div>

                  <div className="w-20 h-20 bg-[#E67E47] rounded-t-full"></div>
                </div>
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-[#A8C8BC] rounded-t-full"></div>
                  <div className="w-20 h-20 bg-[#1B4B3A] rounded-t-full"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                {/* Middle Row */}
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-[#A8C8BC] rounded-b-full"></div>
                  <div className="w-20 h-20 bg-[#E67E47] relative overflow-hidden rounded-b-full">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-full h-full bg-white opacity-30">
                        <svg className="w-full h-full" viewBox="0 0 40 40">
                          <defs>
                            <pattern
                              id="chevron1"
                              patternUnits="userSpaceOnUse"
                              width="8"
                              height="8"
                            >
                              <path
                                d="M0 4L4 0L8 4L4 8Z"
                                fill="none"
                                stroke="white"
                                strokeWidth="1"
                              />
                            </pattern>
                          </defs>
                          <rect width="40" height="40" fill="url(#chevron1)" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-[#1B4B3A] rounded-b-full"></div>
                  <div className="w-20 h-20 bg-[#D4A574] rounded-b-full"></div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {/* Bottom Row */}
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-[#E67E47] relative overflow-hidden rounded-full">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 17L17 7M17 7H7M17 7V17"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="w-20 h-20 bg-[#E67E47] relative overflow-hidden">
                    <div className="absolute inset-0">
                      <svg className="w-full h-full" viewBox="0 0 40 40">
                        <defs>
                          <pattern
                            id="spiral1"
                            patternUnits="userSpaceOnUse"
                            width="20"
                            height="20"
                          >
                            <circle
                              cx="10"
                              cy="10"
                              r="8"
                              fill="none"
                              stroke="white"
                              strokeWidth="1"
                            />
                            <circle
                              cx="10"
                              cy="10"
                              r="5"
                              fill="none"
                              stroke="white"
                              strokeWidth="1"
                            />
                            <circle
                              cx="10"
                              cy="10"
                              r="2"
                              fill="none"
                              stroke="white"
                              strokeWidth="1"
                            />
                          </pattern>
                        </defs>
                        <rect width="40" height="40" fill="url(#spiral1)" />
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-20 h-20 bg-[#1B4B3A]"></div>
                  <div className="w-20 h-20 bg-[#E67E47] relative overflow-hidden">
                    <div className="absolute inset-0">
                      <svg className="w-full h-full" viewBox="0 0 40 40">
                        <defs>
                          <pattern
                            id="spiral2"
                            patternUnits="userSpaceOnUse"
                            width="20"
                            height="20"
                          >
                            <circle
                              cx="10"
                              cy="10"
                              r="8"
                              fill="none"
                              stroke="white"
                              strokeWidth="1"
                            />
                            <circle
                              cx="10"
                              cy="10"
                              r="5"
                              fill="none"
                              stroke="white"
                              strokeWidth="1"
                            />
                            <circle
                              cx="10"
                              cy="10"
                              r="2"
                              fill="none"
                              stroke="white"
                              strokeWidth="1"
                            />
                          </pattern>
                        </defs>
                        <rect width="40" height="40" fill="url(#spiral2)" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Testimonials */}
          <motion.div
            className="order-1 lg:order-2 relative space-y-8"
            variants={slideFromRight}
          >
            {/* Decorative dotted curves */}
            <svg
              className="absolute -top-8 right-0 w-40 h-32 text-gray-400 opacity-60 hidden lg:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4,4"
            >
              <path d="M10 10 Q30 5 50 15 Q70 25 80 45" />
              <circle cx="85" cy="50" r="3" fill="currentColor" />
            </svg>

            <svg
              className="absolute top-1/2 -right-8 w-32 h-40 text-gray-400 opacity-60 hidden lg:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4,4"
            >
              <path d="M20 10 Q40 30 30 50 Q20 70 40 80" />
              <circle cx="45" cy="85" r="3" fill="currentColor" />
            </svg>

            <svg
              className="absolute bottom-0 -left-8 w-32 h-32 text-gray-400 opacity-60 hidden lg:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4,4"
            >
              <path d="M80 80 Q50 70 30 50 Q10 30 20 10" />
              <circle cx="15" cy="5" r="3" fill="currentColor" />
            </svg>

            {/* First Testimonial - Woman */}
            <div className="relative">
              <div className="flex items-start gap-4 max-w-lg">
                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=120&width=120"
                    alt="Professional woman testimonial"
                    width={120}
                    height={120}
                    className="rounded-2xl object-cover shadow-lg"
                  />
                </div>
                <div className="flex-1 relative">
                  <div className="bg-white rounded-2xl p-4 shadow-lg relative">
                    <div className="absolute -left-2 top-4 w-4 h-4 bg-white rotate-45 shadow-lg"></div>
                    <p className="text-sm text-gray-700 font-medium leading-relaxed">
                      {
                        '"The Event was an enriching experience, that provided valuable insights"'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Second Testimonial - Man */}
            <div className="relative lg:ml-12">
              <div className="flex items-start gap-4 max-w-lg">
                <div className="relative">
                  <Image
                    src="/placeholder.svg?height=120&width=120"
                    alt="Professional man testimonial"
                    width={120}
                    height={120}
                    className="rounded-2xl object-cover shadow-lg"
                  />
                </div>
                <div className="flex-1 relative">
                  <div className="bg-white rounded-2xl p-4 shadow-lg relative">
                    <div className="absolute -left-2 top-4 w-4 h-4 bg-white rotate-45 shadow-lg"></div>
                    <p className="text-sm text-gray-700 font-medium leading-relaxed">
                      {
                        '"A distinguished gathering that offered opportunities for learning and networking"'
                      }
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Third Element - Additional Text */}
            <motion.div
              className="text-center lg:text-left mt-8"
              variants={slideFromTop}
            >
              <p className="text-lg text-[#1B4B3A] font-medium italic">
                "Gain knowledge through connection."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

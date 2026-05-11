import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

/**
 * Birthday Greeting Website
 * 
 * Design Philosophy: Elegant Celebration
 * - Premium gold and champagne color palette
 * - Smooth fade transitions between sections
 * - Responsive gallery layout
 * - Auto-close functionality with manual fallback
 */

export default function Home() {
  const [currentSection, setCurrentSection] = useState<"landing" | "gallery" | "thankyou">("landing");
  const [countdownSeconds, setCountdownSeconds] = useState(5);

  // Handle gallery display
  const handleOpenGallery = () => {
    setCurrentSection("gallery");
  };

  // Handle thank you message display
  const handleShowThankYou = () => {
    setCurrentSection("thankyou");
  };

  // Auto-close countdown effect
  useEffect(() => {
    if (currentSection !== "thankyou") return;

    const timer = setInterval(() => {
      setCountdownSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Attempt to close window
          window.close();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentSection]);

  // Gallery images - includes user's provided image plus placeholders
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&q=80&w=400&h=500",
      alt: "Birthday Cake",
    },
    {
      src: "https://images.unsplash.com/photo-1530103043960-ef38714abb15?auto=format&fit=crop&q=80&w=400&h=500",
      alt: "Colorful Balloons",
    },
    {
      src: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&q=80&w=400&h=500",
      alt: "Celebration Moment",
    },
    {
      src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=400&h=500",
      alt: "Party Decorations",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-amber-100 flex items-center justify-center p-4">
      {/* Landing Section */}
      {currentSection === "landing" && (
        <div className="animate-in fade-in duration-800 max-w-2xl w-full">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-12 text-center">
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-amber-700 mb-6">
              A Special Surprise
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
              Today is a day to celebrate someone truly wonderful. We've put together a few cherished memories just for you.
            </p>
            <Button
              onClick={handleOpenGallery}
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              Open Your Greeting
            </Button>
          </div>
        </div>
      )}

      {/* Gallery Section */}
      {currentSection === "gallery" && (
        <div className="animate-in fade-in duration-800 max-w-4xl w-full">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-12">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-amber-700 mb-10 text-center">
              Cherished Moments
            </h2>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-lg aspect-[3/4] shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>

            {/* Action Button */}
            <div className="text-center">
              <Button
                onClick={handleShowThankYou}
                className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              >
                Click Here
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Thank You Section */}
      {currentSection === "thankyou" && (
        <div className="animate-in fade-in duration-800 max-w-2xl w-full">
          <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl p-8 md:p-12 text-center">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-rose-500 mb-6">
              Thank You!
            </h2>

            <p className="text-lg md:text-xl text-gray-700 mb-6 leading-relaxed">
              Thank you for being such an amazing part of our lives. Your presence brings joy to everyone around you. We hope your birthday is as spectacular as you are!
            </p>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Wishing you a year filled with love, laughter, and endless happiness.
            </p>

            {/* Close Button */}
            <Button
              onClick={() => window.close()}
              className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 mb-6"
            >
              Close Now
            </Button>

            {/* Countdown Text */}
            <p className="text-sm text-gray-500 italic">
              {countdownSeconds > 0
                ? `This window will automatically close in ${countdownSeconds} second${countdownSeconds !== 1 ? "s" : ""}...`
                : "Note: If the window didn't close automatically, you can safely close this tab now."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

import React from "react";

const AnnouncementBar = () => {
  const announcements = [
    "Free Shipping on All Orders Over $500",
    "Easy 30 Days Returns",
    "Shop Smarter. Live Better.",
  ];

  return (
    <div className="w-full min-h-9 bg-primary px-3 py-2 flex items-center justify-center">
      {/* Mobile */}
      <p className="md:hidden text-white text-xs sm:text-sm font-medium text-center">
        {announcements[0]}
      </p>

      {/* Tablet and Desktop */}
      <div className="hidden md:flex items-center justify-center gap-4 lg:gap-6">
        {announcements.map((announcement, index) => (
          <React.Fragment key={announcement}>
            {index > 0 && <span className="h-4 w-px bg-white/40" />}

            <p className="text-white text-xs lg:text-sm font-medium whitespace-nowrap">
              {announcement}
            </p>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;

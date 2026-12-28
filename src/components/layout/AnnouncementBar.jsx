import React from "react";

const AnnouncementBar = () => {
  return (
    <div className="w-full h-9 bg-primary py-1 flex items-center justify-center">
      <div className="flex items-center gap-4">
        <p className="text-white text-sm font-medium">
          Free Shipping on All Orders Over &#8377; 500
        </p>
        <span className="h-4 w-px bg-white/40" />
        <p className="text-white text-sm font-medium">Easy 30 Days Returns</p>
        <span className="h-4 w-px bg-white/40" />
        <p className="text-white text-sm font-medium">
          Shop Smarter. Live Better.
        </p>
      </div>
    </div>
  );
};

export default AnnouncementBar;

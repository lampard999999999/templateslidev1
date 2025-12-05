import React from "react";
export default function SlideBase({ children, footer=true }) {
  return (
    <div className="w-[1920px] h-[1080px] bg-white px-24 py-16 flex flex-col justify-between font-sans">
      <div className="flex-1">{children}</div>
      {footer && <div className="text-right text-[#44494D] text-xl mt-4">www.viettel.com.vn</div>}
    </div>
  );
}
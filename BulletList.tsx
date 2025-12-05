import React from "react";
export default function BulletList({ items }) {
  return (
    <ul className="space-y-4 text-3xl text-[#1A1A1A]">
      {items.map((item, i) => (
        <li key={i} className="flex gap-4 leading-snug">
          <div className="w-3 h-3 rounded-full bg-[#EE0033] mt-3 shrink-0"></div>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
};
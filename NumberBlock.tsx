export default function NumberBlock({ value, label }) {
  return (
    <div className="flex flex-col items-center p-8 rounded-2xl bg-[#F2F2F2]">
      <div className="text-7xl font-black text-[#EE0033]">{value}</div>
      <div className="text-3xl text-[#44494D] mt-2">{label}</div>
    </div>
  );
};
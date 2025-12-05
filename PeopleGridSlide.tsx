import SlideBase from "../components/SlideBase";
import SlideTitle from "../components/SlideTitle";
export default function PeopleGridSlide({ title, people }) {
  return (
    <SlideBase>
      <SlideTitle text={title} />
      <div className="grid grid-cols-4 gap-12 mt-10">
        {people.map((p, i) => (
          <div key={i} className="p-4 rounded-xl bg-[#F2F2F2]">
            <div className="text-2xl font-bold">{p.name}</div>
            <div className="text-xl text-[#44494D]">{p.role}</div>
          </div>
        ))}
      </div>
    </SlideBase>
  );
}
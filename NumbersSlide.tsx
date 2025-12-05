import SlideBase from "../components/SlideBase";
import SlideTitle from "../components/SlideTitle";
import NumberBlock from "../components/NumberBlock";
export default function NumbersSlide({ title, items }) {
  return (
    <SlideBase>
      <SlideTitle text={title} />
      <div className="grid grid-cols-3 gap-16 mt-12">
        {items.map((i, idx) => (
          <NumberBlock key={idx} value={i.value} label={i.label} />
        ))}
      </div>
    </SlideBase>
  );
}
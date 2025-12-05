import SlideBase from "../components/SlideBase";
import SlideTitle from "../components/SlideTitle";
export default function TwoColumnSlide({ title, left, right }) {
  return (
    <SlideBase>
      <SlideTitle text={title} />
      <div className="grid grid-cols-2 gap-16 mt-8">
        <div>{left}</div>
        <div>{right}</div>
      </div>
    </SlideBase>
  );
}
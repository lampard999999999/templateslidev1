import SlideBase from "../components/SlideBase";
import SlideTitle from "../components/SlideTitle";
import BulletList from "../components/BulletList";
export default function BulletSlide({ title, bullets }) {
  return (
    <SlideBase>
      <SlideTitle text={title} />
      <BulletList items={bullets} />
    </SlideBase>
  );
}
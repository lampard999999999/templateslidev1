import SlideBase from "../components/SlideBase";
import SlideTitle from "../components/SlideTitle";
export default function TitleSlide() {
  return (
    <SlideBase footer={false}>
      <div className="flex flex-col justify-center items-start h-full">
        <SlideTitle text="THEO CÁCH CỦA BẠN" />
        <h2 className="text-4xl text-[#44494D]">Kiến tạo tương lai</h2>
      </div>
    </SlideBase>
  );
}
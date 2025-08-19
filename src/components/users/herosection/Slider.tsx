import Slider from "react-slick";
import { useRef } from "react";
import { BsArrowLeftSquare, BsArrowRightSquare } from "react-icons/bs";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type HeroSliderProps = {
  children: JSX.Element | JSX.Element[] | any;
  autoPlay: boolean,
  infinite: boolean,
};

const HeroSlider = ({ children, autoPlay, infinite }: HeroSliderProps): JSX.Element => {
  const slides = Array.isArray(children) ? children : [children];
  const showArrows = slides.length > 1;

  const settings = {
    infinite: infinite && slides.length > 1,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: autoPlay && slides.length > 1,
    speed: 1500,
    autoplaySpeed: 5000,
    cssEase: "linear",
    arrows: false,
  };

  const sliderRef = useRef<Slider | null>(null);

  const handleNext = () => {
    if (sliderRef.current) {
      sliderRef.current.slickNext();
    }
  };

  const handlePrev = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPrev();
    }
  };

  return (
    <>
      <div className="overflow-hidden relative">
        <Slider {...settings} ref={sliderRef}>
          {children}
        </Slider>
      </div>
      
      {showArrows && (
        <div className="w-full text-center">
          <button onClick={handlePrev} className="p-3 mx-3 text-3xl">
            <BsArrowLeftSquare />
          </button>
          <button onClick={handleNext} className="p-3 mx-3 text-3xl">
            <BsArrowRightSquare />
          </button>
        </div>
      )}
    </>
  );
};

export default HeroSlider;

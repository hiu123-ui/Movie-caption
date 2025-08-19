import React from "react";
import CarouselMovie from "./components/CarouselMovie";
import ListMovie from "./components/ListMovie";
import Section from "../../HOC/sesion";
import { useMediaQuery } from "react-responsive";

const HomePage = () => {
  const isDestop = useMediaQuery({
    minWidth: 1024,
  });
  const isTablet = useMediaQuery({
    minWidth: 640,
    maxWidth: 1024,
  });
  const isMobile = useMediaQuery({
    maxWidth: 639,
  });
  return (
    <div>
      <CarouselMovie />

      <Section title={"Danh sách phim"}>
        <ListMovie />
      </Section>

      {/* <Section title={"Lịch chiếu phim"}>
      <div className="bg-yellow-500 h-96"></div>
    </Section> */}

      <br />
      <br />
      <br />
      <br />
      <div className="h-20 bg-black sm:bg-amber-600  md:bg-red-400   "></div>
      <br />
      <br />
      {isMobile && <div className="h-20 bg-black">Desktop</div>}
      {isTablet && <div className="h-20 sm:bg-amber-600">Desktop</div>}
      {isDestop && <div className="h-20 md:bg-red-400 ">Tablet</div>}
      <br />
      <br />
    </div>
  );
};

export default HomePage;

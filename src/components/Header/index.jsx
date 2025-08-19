import React from "react";
import NavbarDestopTablet from "./NavbarDestopTablet";
import NavbarMobile from "./NavbarMobile";
import useResponsive from "../../hook/useResponsive";
const HeaderPage = () => {
  const {isDestop, isTablet, isMobile} = useResponsive();
  return (
    <div className="px-14 py-6 bg-black flex justify-between">
      <div className="text-white text-2xl font-bold">BC85 MOVIE</div>
      {isDestop && <NavbarDestopTablet />}
      {isTablet && <NavbarDestopTablet />}
      {isMobile && <NavbarMobile />}
    </div>
  );
};

export default HeaderPage;

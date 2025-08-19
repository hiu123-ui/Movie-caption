import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setLogoutAction } from "../../stores/user";

const NavbarDestopTablet = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { infoUser } = useSelector((state) => state.userSlice);



  const handleLogout = () => {
    dispatch(setLogoutAction());
  };
  return (
    <div>
      {infoUser ? (
        <div className="text-white">
          <span
            className="cursor-progress"
            onClick={() => {
              navigate("/info");
            }}
          >
            {infoUser?.hoTen}
          </span>
          <button
            onClick={handleLogout}
            className=" bg-pink-500 px-2 py-2 rounded-2xl ml-2"
          >
            Đăng xuất
          </button>
        </div>
      ) : (
        <div className="text-white">
          <button
            onClick={() => {
              navigate("/login");
            }}
            className="px-2 py-1 rounded bg-purple-400 "
          >
            Đăng nhập
          </button>
          <button
            onClick={() => {
              navigate("/register");
            }}
            className="ml-2 px-2 py-1 rounded bg-white text-black"
          >
            Đăng ký
          </button>
        </div>
      )}
    </div>
  );
};

export default NavbarDestopTablet;

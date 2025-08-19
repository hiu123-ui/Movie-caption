import { axiosCustom } from "./config";

export const userService = {
  login: (infoUser) => {
    return axiosCustom.post("/QuanLyNguoiDung/DangNhap", infoUser);
  },
  getinfoUser:() => {
    return axiosCustom.post("/QuanLyNguoiDung/ThongTinTaiKhoan");
  },
  updateInfoUser:()=>{
    return axiosCustom.put("/QuanLyNguoiDung/CapNhatThongTinNguoiDung",infoUser);

  },
  getListUser: () => {
    return axiosCustom.get("/QuanLyNguoiDung/LayDanhSachNguoiDung");
  },
  deleteUser: (taiKhoan) => {
    return https.delete(`/api/QuanLyNguoiDung/XoaNguoiDung?TaiKhoan=${taiKhoan}`);
  }
  
};

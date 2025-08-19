import React, { useEffect, useState } from "react";
import { Button, Form, Input, message } from "antd";
import { userService } from "../../service/userService";
import { useDispatch, useSelector } from "react-redux";
import { setInfoUserAction } from "../../stores/user";
import { keysLocalStorage, localStorageUtil } from "../../util/localStorage";
import { useNavigate } from "react-router-dom";
import Lottie from "lottie-react";
import MovieAction from "../../asset/Movie.json";

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { infoUser } = useSelector((state) => state.userSlice);

  useEffect(() => {
    if (infoUser) {
      navigate("/");
    }
  }, [infoUser]);

  const onFinish = async (values) => {
    try {
      const responseLogin = await userService.login(values);
      const infoUser = responseLogin.data.content;

      dispatch(setInfoUserAction(infoUser));
      localStorageUtil.set(keysLocalStorage.INFO_USER, infoUser);
      navigate("/");
    } catch (error) {
      console.log("Login error:", error);
      message.error("Tài khoản hoặc mật khẩu không đúng!");
    }
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className="flex items-center justify-center rounded-3xl bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-md w-full ">
        <div className="flex justify-center mb-6">
          <div className="w-32 h-32">
            <Lottie animationData={MovieAction} loop autoplay />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-center mb-6">Đăng nhập</h3>

        <Form
          name="loginForm"
          layout="vertical"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            label="Tên đăng nhập"
            name="taiKhoan"
            rules={[{ required: true, message: "Vui lòng nhập tên đăng nhập!" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="matKhau"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
          >
            <Input.Password />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
};

export default LoginPage;

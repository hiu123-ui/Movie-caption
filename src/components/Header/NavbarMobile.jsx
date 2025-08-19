import React from "react";
import { useState } from "react";
import { Button, Drawer } from "antd";

const NavbarMobile = () => {
  const [open, setOpen] = useState(false);
  const showDrawer = () => {
    setOpen(true);
  };
  const onClose = () => {
    setOpen(false);
  };
  return (
    <div>
      <Button type="primary" onClick={showDrawer}>
        Open
      </Button>
      <Drawer
      
        title="Basic Drawer"
        closable={{ "aria-label": "Close Button" }}
        placement="left"
        onClose={onClose}
        width={200}
        open={open}
      >
        <button className="ml-2 flex bg-blue-500 rounded">Đăng nhập</button>  
        <button className="ml-2 bg-blue-500 rounded t-3px">Đăng ký</button>
      </Drawer>
    </div>
  );
};

export default NavbarMobile;

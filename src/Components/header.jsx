import React from "react";
import style from "./header.module.css";
import Userimage from "../assets/userimage.png";

function Header() {
  return (
    <>
      <div className={style.headerleft}></div>
      <div className={style.headerright}>
        <div className={style.imagecontent}>
          <img src={Userimage} alt="" className={style.img} />
        </div>
        <div className={style.content}>
          <p> Good Morning</p>
          <p> Admin</p>
        </div>
      </div>
    </>
  );
}

export default Header;

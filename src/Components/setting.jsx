import Userimage from "../assets/userimage.png";
import style from "./setting.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
export default function Settings() {
  return (
    <>
      <div className={style.container}>
        <div>
          <img src={Userimage} alt="User-image" className={style.img} />
        </div>
        <div className={`${style.center} ${style.p} `}>
          <div>
            <p className={style.bold}>ACCOUNT_NAME</p>
            <p>
              Account_username
              <span>
                <p>Account_user_id</p>
              </span>
            </p>
          </div>

          <div className={style.contact}>
            <p className={style.bold}>
              CONTACT DETAILS &nbsp;&nbsp;&nbsp;
              <Link className={style.a} to="/#">
                UPDATE
              </Link>
            </p>

            <div className={style.email}>
              <p>Email:</p>
              <p className={style.bold}>
                ruturajyadav@domain.tls&nbsp;
                <span className={style.verified}><Link to='/#'>verified</Link></span>
              </p>
            </div>
            <div className={style.phone}>
              <p>Phone:</p>
              <p className={style.bold}>
                +91-1234567890 &nbsp;<span className={style.verified}><Link to='/#'>verified</Link></span>
              </p>
            </div>
          </div>

          <div className={style.business}>
            <p className={style.bold}>
              BUSINESS DETAILS&nbsp;&nbsp;&nbsp;
              <span>
                <a className={style.a} href="#">
                  UPDATE
                </a>
              </span>
            </p>
            <div className={style.businesscontainer}>
              <p >Address</p>
              <p className={style.bold}>steet address line 1 Landmark/Area optional</p>
            </div>
            <div className={style.businesscontainer} >
              <p>State</p>
              <p className={style.bold}>State_Name</p>
            </div>
            <div className={style.businesscontainer}>
              <p>PIN</p>
              <p className={style.bold}>111 222</p>
            </div>
            <div className={style.businesscontainer}>
              <p>GST IN</p>
              <p className={style.bold}>27ABCD1234EEEE</p>
            </div>
            <div className={style.businesscontainer} >
              <p>Place of supply</p>
              <p className={style.bold}>State_code(xx)</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

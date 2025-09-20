import React from "react";
import style from "./billing.module.css";
import { Table } from "react-bootstrap";
function billing() {
  return (
    <>
      <div className={style.header}>
        <div className={style.wallet}>
          <p>Account Wallet</p>
          <p className={style.bold}>
            INR 234.56 &nbsp;
            <span> <a href="#">+Add</a></span>
          </p>
  
        </div>
        <div className={style.unpaidinvoice}>
          <p>Unpaid invoices</p>
          <p className={style.bold}>INR 12345.00</p>
        </div>
        <div className={style.unpaiddebit}>
          <p >Unpaid Debit Note</p>
          <p className={style.bold}>INR 00.00</p>
        </div>
      </div>

      <div className={style.message} >
      <p className={style.bold}>YOUR TRANSACTIONS WITH ZENMAIL.CLOUD</p>
      </div>

      <div>
        <Table  className={`table table-sm ${style.table}`}>
          <tbody>
            <tr>
              <td>3-Apr-2025</td>
              <td className={style.bold}>Invoice  <a href="#">view</a></td>
              <td>New Order placed ORD_ID:23456</td>
              <td className={style.bold}>INR234.00</td>
            </tr>
            <tr>
             <td>5-Apr-2025</td>
              <td className={style.bold}>Reciept <a href="#">view</a></td>
              <td>Payment Received ORD_ID:23456</td>
              <td className={style.bold}>INR323.98</td>
            </tr>
          </tbody>

        </Table>
      </div>
    </>
  );
}

export default billing;

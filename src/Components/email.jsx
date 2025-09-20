import style from "./email.module.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Table } from "react-bootstrap";
import { Link } from "react-router-dom";

function Email() {
  return (
    <>
      <div className={style.firsttable}>
        <Table className={`table table-sm ${style.table}`}>
          <tbody>
            <tr>
              <td className={style.bold}>Mailbox</td>
              <td>0135</td>
              <td className={style.bold}>
                MX Records
                &nbsp;
                  <Link to='#'>Update</Link> 
              </td>
            </tr>
            <tr>
              <td>Active</td>
              <td className={style.statusactive}>0132</td>
              <td>SPF</td>
            </tr>
            <tr>
              <td>Suspended</td>
              <td className={style.statussuspended}>0002</td>
              <td>DKIM</td>
            </tr>
            <tr>
              <td>On-Hold</td>
              <td className={style.statusonhold}>0001</td>
              <td>Not blacklist</td>
            </tr>
          </tbody>
        </Table>
        <div className={style.createmail} >
          <a className={style.bold} href="#" >+Create mailbox </a>
          <a href="#">Import bulk</a>
          <a href="#">Bulk action</a>
        </div>
      </div>

      <div className={style.secondtable}>
        <Table className={style.table}>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Quata</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Yadav Ruturaj</td>
              <td>john.example@tutorialspoint.com</td>
              <td>25</td>
              <td className={style.statusactive}>
                <a href="#">Active</a>
              </td>
              <td></td>
            </tr>
            <tr>
              <td>Yadav Ruturaj</td>
              <td>john.example@tutorialspoint.com</td>
              <td>25</td>
              <td className={style.statusactive}>
                <a href="#">Active</a>
              </td>
              <td></td>
            </tr>
            <tr>
              <td>Yadav Ruturaj</td>
              <td>john.example@tutorialspoint.com</td>
              <td>25</td>
              <td className={style.statussuspended}>
                <a href="#">Suspended</a>
              </td>
              <td></td>
            </tr>
          </tbody>
        </Table>
      </div>
    </>
  );
}

export default Email;

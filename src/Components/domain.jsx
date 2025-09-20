import "bootstrap/dist/css/bootstrap.min.css";
import { Table } from "react-bootstrap";
import style from "./domain.module.css";
export default function Domain() {
  return (
    <>
    <div className={style.header}>
      <a href="#"className={style.domain}>+ Add Domain</a>
    </div>
      <div>
        <Table className={`table ${style.table}`}>
          <thead>
            <tr >
              <th>Mailbox Domains</th>
              <th>Emails Users</th>
              <th>Billing</th>
              <th>Renew Due</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td >domain1.tld</td>
              <td>135</td>
              <td>Active</td>
              <td className={style.nonbold}>22-AUG-2025</td>
            </tr>
            <tr>
              <td colSpan={1}>domain1Eefwew.tld</td>
              <td>135</td>
              <td>Active</td>
              <td className={style.nonbold}>23-AUG-2025</td>
            </tr>
             <tr>
              <td colSpan={1}>domain1Eefwew.tld</td>
              <td>135</td>
              <td>Active</td>
              <td className={style.nonbold}>23-AUG-2025</td>
            </tr>
          </tbody>
        </Table>
      </div>
    </>
  );
}

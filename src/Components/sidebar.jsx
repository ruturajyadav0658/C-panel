import { Link } from "react-router-dom";
import './sidebar.css';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <nav>
        <Link to="/domain" >Domain</Link>
        <Link to="/email" >Email</Link>
        <Link to="/billing" >Billing</Link>
        <Link to="/settings" >Settings</Link>
        
      </nav>
    </div>
  );
}

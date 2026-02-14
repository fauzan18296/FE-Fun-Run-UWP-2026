import FeatherIcon from "feather-icons-react";
import { Link } from 'react-router'

export default function AdminLogin() {
  return (
    <Link 
      to= {'/login'}
      title="Admin Login"
      style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 100, background: "#2c3e50", color: "white", width: "50px", height: "50px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", boxShadow: "0 4px 15px rgba(0,0,0,0.2)", fontSize: "1.3rem" }}
    >
      <FeatherIcon icon={'user'} />
    </Link>
  );
}
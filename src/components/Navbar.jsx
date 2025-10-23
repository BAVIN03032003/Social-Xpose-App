import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import "./Navbar.css"; 

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-4 sticky-top shadow">
      <Link className="navbar-brand" to="/"><img src="/images/logo1.png" alt="logo"width="80" height="80" /> 
      <span style={{ color:"rgb(156, 18, 156)",fontSize:14 }}>SCOCIAL</span><span style={{color:"#00bfff",fontSize:14}}>XPOSE</span></Link>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navLinks">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse justify-content-center" id="navLinks">
  <ul className="navbar-nav gap-5">
    <li className="nav-item fs-5 ">
      <NavLink to="/" end className="nav-link">Home</NavLink>
    </li>
    <li className="nav-item fs-5">
      <NavLink to="/about" className="nav-link">About Us</NavLink>
    </li>
    <li className="nav-item fs-5">
      <NavLink to="/services" className="nav-link">Services</NavLink>
    </li>
    <li className="nav-item fs-5">
      <NavLink to="/blogs" className="nav-link">Blogs</NavLink>
    </li>
    <li className="nav-item fs-5">
      <NavLink to="/contact" className="nav-link">Contact Us</NavLink>
    </li>
  </ul>
</div>
    </nav>
  );
}
export default Navbar;

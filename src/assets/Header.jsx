import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";
import { useAuth } from "../context/auth";
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useCart } from "../context/cart";

function Header() {
  const [cart,setCart] = useCart();
  const [auth, setAuth] = useAuth();
  function handleLogout(){
    localStorage.removeItem("auth");
    setAuth({
      user:null,
      token:null
    })
  }
  return (
    <div>
      <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand to="/">Online Shopping</Navbar.Brand>
          <Nav className="ms-auto">
            <NavLink to="/">Home</NavLink>
            {!auth.user ? (
              // { when user is not login then show sign in and sign up if user login then show sign out}
              <>
                <NavLink to="/signin">Signin</NavLink>
                <NavLink to="/signup">Signup</NavLink>
              </>
            ) : (
            <NavDropdown title={auth.user.name} id="basic-nav-dropdown">
              <NavLink to={`dashboard/${auth?.user?.role === 1 ? "admin":"user"}`} className="dropdown-item">Dashboard</NavLink>
              <NavLink to="/signin" onClick={handleLogout} className="dropdown-item">Signout</NavLink>
            </NavDropdown>              
            )}

            <NavLink to="/cartitems">
              <FaShoppingCart />
              <sup>{cart.length}</sup>
            </NavLink>
          </Nav>
        </Container>
      </Navbar>
    </div>
  );
}

export default Header;

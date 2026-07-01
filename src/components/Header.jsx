import { Container, Nav, Navbar, Button } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { Moon, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

import GoogleLoginButton from "./GoogleLoginButton";
import { logout } from "../redux/authSlice";
import { ROUTE } from "../models/routerPath";


function Header({ theme, toggleTheme }) {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();

  return (
    <Navbar sticky="top" className="app-navbar shadow-sm" expand="lg">
      <Container>
        <Navbar.Brand
          as={Link}
          to={ROUTE.HOME}
          className="navbar-brand-custom"
        >
          🌸 Orchid Collection
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="main-nav-links align-items-lg-center gap-2">
            <Nav.Link as={NavLink} to={ROUTE.HOME} end>
              Home
            </Nav.Link>

            <Nav.Link as={NavLink} to={ROUTE.NATURAL}>
              Natural
            </Nav.Link>

            <Nav.Link as={NavLink} to={ROUTE.ABOUT}>
              About
            </Nav.Link>

            {user && (
              <Nav.Link as={NavLink} to={ROUTE.CREATE}>
                Create
              </Nav.Link>
            )}

            <Nav.Link as={NavLink} to={ROUTE.CONTACT}>
              Contact
            </Nav.Link>

            <Nav.Link as={NavLink} to={ROUTE.PROFILE}>
              Profile
            </Nav.Link>
          </Nav>

          <div className="navbar-actions">
            <Button
              variant="outline-primary"
              onClick={toggleTheme}
              className="theme-btn"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </Button>

            {user ? (
              <Button variant="light" onClick={() => dispatch(logout())}>
                Logout
              </Button>
            ) : (
              <GoogleLoginButton />
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
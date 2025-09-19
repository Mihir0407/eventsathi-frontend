import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/Eventsathilogo.png";
import defaultAvatar from "../assets/user.png"; // Ensure this file exists
import {
  Navbar,
  Nav,
  Container,
  Dropdown,
  Image,
} from "react-bootstrap";
import "./Navbar.css";

function NavigationBar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) setUserName(storedName);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <Navbar
      bg="light"
      expand="lg"
      sticky="top"
      className="shadow-sm"
      style={{
        background: "linear-gradient(90deg, #f75990, #fd8b63)",
      }}
    >
      <Container>
        {/* Brand + Logo */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src={logo}
            alt="EventSathi Logo"
            style={{
              height: "100px",
              width: "180px",
              marginRight: "10px",
              transform: "scale(1.7)",
            }}
          />
          <span
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: "1.3rem",
              marginTop: "20px",
            }}
          ></span>
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="navbar-nav"
          style={{ backgroundColor: "#fff" }}
        />

        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto d-flex align-items-center">
            <Nav.Link as={Link} to="/" className="text-white">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/about" className="text-white">
              About Us
            </Nav.Link>

            {/* If logged in */}
            {token && (
              <>
                <Nav.Link as={Link} to="/dashboard" className="text-white">
                  Dashboard
                </Nav.Link>
                <Nav.Link as={Link} to="/create-event" className="text-white">
                  Create Event
                </Nav.Link>
              </>
            )}

            {/* If NOT logged in */}
            {!token && (
              <>
                <Nav.Link as={Link} to="/login" className="text-white">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/signup" className="text-white">
                  Sign Up
                </Nav.Link>
              </>
            )}

            {/* User dropdown when logged in */}
            {token && (
              <Dropdown align="end">
                <Dropdown.Toggle
                  variant="link"
                  className="text-white d-flex align-items-center"
                  style={{ textDecoration: "none" }}
                >
                  <Image
                    src={defaultAvatar}
                    roundedCircle
                    style={{
                      width: "35px",
                      height: "35px",
                      marginRight: "8px",
                    }}
                  />
                  <span style={{ fontWeight: "500" }}>{userName}</span>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item as={Link} to="/account">
                    Account Details
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;

"use client";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.offsetTop - navbarHeight;

      window.scrollTo({
        top: elementPosition,
        behavior: "smooth",
      });
    }
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      scrollToSection(sectionId);
    }
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    padding: "1rem 2rem",
    transition: "all 0.3s ease",
    backgroundColor: isScrolled || isMobileMenuOpen ? "white" : "transparent",
    boxShadow:
      isScrolled || isMobileMenuOpen ? "0 2px 10px rgba(0,0,0,0.1)" : "none",
  };

  const brandStyle = {
    fontWeight: "500",
    color: isScrolled || isMobileMenuOpen ? "black" : "white",
    textDecoration: "none",
    // uppercase
    textTransform: "uppercase",
  };

  const linkStyle = {
    color: isScrolled || isMobileMenuOpen ? "#333" : "white",
    textDecoration: "none",
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    fontWeight: "500",
    transition: "color 0.3s ease",
  };

  const mobileMenuStyle = {
    display: isMobileMenuOpen ? "flex" : "none",
    flexDirection: "column",
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    backgroundColor: "white",
    padding: "1rem",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  };

  return (
    <nav style={navStyle}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Brand */}
        <a
          href="#"
          style={brandStyle}
          className="lg:text-xl"
          onClick={(e) => handleNavClick(e, "home")}
        >
          Vaibhav Photography
        </a>

        {/* Desktop Menu */}
        <div
          style={{ alignItems: "center", gap: "2rem" }}
          className="hidden lg:flex"
        >
          <a
            href="#"
            style={linkStyle}
            onClick={(e) => handleNavClick(e, "home")}
          >
            Home
          </a>
          <a
            href="#about"
            style={linkStyle}
            onClick={(e) => handleNavClick(e, "about")}
          >
            About
          </a>
          <a
            href="#services"
            style={linkStyle}
            onClick={(e) => handleNavClick(e, "services")}
          >
            Services
          </a>
          <a
            href="#projects"
            style={linkStyle}
            onClick={(e) => handleNavClick(e, "projects")}
          >
            Projects
          </a>
          <a
            href="#testimonials"
            style={linkStyle}
            onClick={(e) => handleNavClick(e, "testimonials")}
          >
            Testimonials
          </a>
          <a
            href="#contact"
            style={linkStyle}
            onClick={(e) => handleNavClick(e, "contact")}
          >
            Contact
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMobileMenu}
          style={{
            background: "none",
            border: "none",
            fontSize: "1.5rem",
            color: isScrolled || isMobileMenuOpen ? "#333" : "white",
            cursor: "pointer",
          }}
          className="lg:hidden"
        >
          ☰
        </button>

        {/* Mobile Menu */}
        <div style={mobileMenuStyle} className="lg:hidden">
          <a
            href="#"
            style={{ ...linkStyle, color: "#333" }}
            onClick={(e) => handleNavClick(e, "home")}
          >
            Home
          </a>
          <a
            href="#about"
            style={{ ...linkStyle, color: "#333" }}
            onClick={(e) => handleNavClick(e, "about")}
          >
            About
          </a>
          <a
            href="#services"
            style={{ ...linkStyle, color: "#333" }}
            onClick={(e) => handleNavClick(e, "services")}
          >
            Services
          </a>
          <a
            href="#projects"
            style={{ ...linkStyle, color: "#333" }}
            onClick={(e) => handleNavClick(e, "projects")}
          >
            Projects
          </a>
          <a
            href="#testimonials"
            style={{ ...linkStyle, color: "#333" }}
            onClick={(e) => handleNavClick(e, "testimonials")}
          >
            Testimonials
          </a>
          <a
            href="#contact"
            style={{ ...linkStyle, color: "#333" }}
            onClick={(e) => handleNavClick(e, "contact")}
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

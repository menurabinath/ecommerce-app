import { Link, useLocation } from "react-router-dom";
import React from "react";
import styles from "./Navbar.module.css";

function Navbar() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? `${styles.navLink} ${styles.active}` : styles.navLink;
  };
  return (
    <nav className={styles.navbar}>
      <div className={styles.navLinks}>
        <Link to="/" className={isActive("/")}>
          Home
        </Link>
        <Link to="/product/1" className={isActive("/product/1")}>
          Product
        </Link>
        <Link to="/cart" className={isActive("/cart")}>
          Cart
        </Link>
        <Link to="/profile" className={isActive("/profile")}>
          Profile
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

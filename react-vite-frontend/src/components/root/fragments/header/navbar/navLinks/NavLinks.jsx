import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import AuthenticationService from "../../../../../../api/authentication/AuthenticationService";
import { NavLink } from "react-router-dom";
import styles from "../../../../../../css/Navbar.module.css";
import LogoutConfirmPopUp from "../../../../fragments/popUps/LogoutConfirmPopUp";

const NavLinks = () => {
  const userLogged = AuthenticationService.isUserLoggedIn();
  const businessLogged = AuthenticationService.isBusinessLoggedIn();
  const location = useLocation();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogoutClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setShowLogoutConfirm(true);
  };

  const handleLogoutConfirm = () => {
    setShowLogoutConfirm(false);
    AuthenticationService.logout();
  };

  const handleLogoutCancel = () => {
    setShowLogoutConfirm(false);
  };

  return (
    <>
      {userLogged && (
        <ul className={styles.nav_links}>
          <li >
            <NavLink to="/user-home" className={styles.nav_link}>Home</NavLink>
          </li>
          <li >
            <NavLink to="/test" className={styles.nav_link}>Discover</NavLink>
          </li>
          <li >
            <NavLink to="my-hobbies" className={styles.nav_link}>
              MyHobbies
            </NavLink>
          </li>
          <li >
            <NavLink className={styles.nav_link} to="account-user">Account</NavLink>
          </li>
          <li>
            <NavLink 
              to="/"  
              className={styles.nav_link}
              onClick={handleLogoutClick}
            > 
              Logout
            </NavLink>
          </li>
        </ul>
      )}

      {businessLogged && (
        <ul className={styles.nav_links}>
          <li >
            <NavLink className={styles.nav_link} to="/business-home">Home</NavLink>
          </li>
          <li >
            <NavLink className={styles.nav_link} to="create-offer">Create offer</NavLink>
          </li>
          <li >
            <NavLink className={styles.nav_link} to="account-business">Account</NavLink>
          </li>
          <li>
            <NavLink 
              className={styles.nav_link} 
              to="/"
              onClick={handleLogoutClick}
            > 
              Logout
            </NavLink>
          </li>
        </ul>
      )}

      {!userLogged && !businessLogged && (
        <ul className={styles.nav_links}>
          {location.pathname !== "/signup" && location.pathname !== "/" && (
            <li >
              <NavLink className={styles.nav_link} to="/signup">Sign up</NavLink>
            </li>
          )}
          {location.pathname !== "/register-business" && (
            <li >
              <NavLink className={styles.nav_link} to="register-business">Register Bizz</NavLink>
            </li>
          )}
          {location.pathname !== "/login" && (
            <li >
              <NavLink className={styles.nav_link} to="login">Login</NavLink>
            </li>
          )}
        </ul>
      )}
      
      <LogoutConfirmPopUp
        isOpen={showLogoutConfirm}
        onClose={handleLogoutCancel}
        onConfirm={handleLogoutConfirm}
      />
    </>
  );
};

export default NavLinks;

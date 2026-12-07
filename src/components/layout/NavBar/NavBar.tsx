import { useState } from "react";
import { NavLink } from "react-router";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "../../ui/ThemeToggle/ThemeToggle";

import classes from './NavBar.module.css';

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen((prev) => !prev);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    const getLink = ({isActive} : {isActive: boolean}) => isActive ? `${classes.link_item} ${classes.active}` : classes.link_item;

  return (
    <header className={classes.nav_container}>
      <div className={classes.nav_inner}>
      <div className={classes.nav_brand}>
        <h2>Nicoly S. Souza</h2>
      </div>

      <nav
        className={`${classes.nav_link} ${isOpen ? classes.open : ""}`}
        id="navigation-menu">
        <ul>
          <li>
            <NavLink to="/" end className={getLink} onClick={closeMenu}>
              <span className={classes.nav_text}>Home</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/sobre" className={getLink} onClick={closeMenu}>
              <span className={classes.nav_text}>Sobre</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/projetos" className={getLink} onClick={closeMenu}>
              <span className={classes.nav_text}>Projetos</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/servicos" className={getLink} onClick={closeMenu}>
              <span className={classes.nav_text}>Servico</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className={classes.nav_actions}>
        <ThemeToggle />

        <button
          type="button"
          className={classes.menu_button}
          onClick={toggleMenu}
          aria-label={isOpen ? "Fechar menu de navegacao" : "Abrir menu de navegacao"}
          aria-expanded={isOpen}
          aria-controls="navigation-menu"
        >
          {isOpen ? <FiX className={classes.menu_icon} /> : <FiMenu className={classes.menu_icon} />}
        </button>
       </div>
      </div>
    </header>
  )
}

export default NavBar

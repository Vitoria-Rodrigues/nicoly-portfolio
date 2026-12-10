import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import ThemeToggle from "../../ui/ThemeToggle/ThemeToggle";

import classes from './NavBar.module.css';

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "sobre", label: "Sobre" },
  { id: "projetos", label: "Projetos" },
  { id: "servicos", label: "Serviços" },
] as const;

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("home");

    useEffect(() => {
        const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
        if (sections.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visible[0]?.target.id) {
                    setActiveSection(visible[0].target.id);
                }
            },
            {
                rootMargin: "-30% 0px -55% 0px",
                threshold: [0.1, 0.25, 0.5],
            },
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    const toggleMenu = () => {
        setIsOpen((prev) => !prev);
    };

    const handleNavClick = (sectionId: string) => {
        setActiveSection(sectionId);
        setIsOpen(false);
    };

    const getLinkClass = (sectionId: string) =>
        activeSection === sectionId ? `${classes.link_item} ${classes.active}` : classes.link_item;

  return (
    <header className={classes.nav_container}>
      <div className={classes.nav_inner}>
      <div className={classes.nav_brand}>
        <a
          href="#home"
          className={classes.brand_name}
          onClick={() => handleNavClick("home")}>
          Nicoly S. Souza
        </a>
      </div>

      <nav
        className={`${classes.nav_link} ${isOpen ? classes.open : ""}`}
        id="navigation-menu">
        <ul>
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={getLinkClass(id)}
                onClick={() => handleNavClick(id)}>
                <span className={classes.nav_text}>{label}</span>
              </a>
            </li>
          ))}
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

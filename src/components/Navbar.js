import React, { useState, useEffect, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const links = ["Home", "About", "Services", "Work", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  // close when clicking outside
  useEffect(() => {
    function onDoc(e) {
      if (open && menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  return (
    <header className="navbar">
      <div className="brand">Leo9 Clone</div>

      <nav>
        <ul className="navlinks">
          {links.map((l) => (
            <li key={l}><a href={"#"+l.toLowerCase()}>{l}</a></li>
          ))}
        </ul>

        <button
          aria-label="menu"
          className="menu-btn"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <FiX size={18} /> : <FiMenu size={18} />}
        </button>

        {open && (
          <ul className="mobile-menu" ref={menuRef}>
            {links.map((l) => (
              <li key={l}><a href={"#"+l.toLowerCase()} onClick={() => setOpen(false)} style={{color:'#fff', textDecoration:'none'}}>{l}</a></li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}

// import React from "react";

// const Navbar = () => {
//   return (
//     <nav className="navbar">
//       <div className="logo gradient-text">PORTFOLIO</div>

//       <ul className="nav-links">
//         <li><a href="#hero">Home</a></li>
//         <li><a href="#projects">Projects</a></li>
//         <li><a href="#contact">Contact</a></li>
//         <li><a href="#about">About</a></li>
//       </ul>
//     </nav>
//   );
// };

// export default Navbar;  











import React, { useState } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo gradient-text">PORTFOLIO</div>

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><a href="#hero">Home</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
        <li><a href="#about">About</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
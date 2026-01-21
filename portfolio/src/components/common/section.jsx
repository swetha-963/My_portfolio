import React from "react";

const Section = ({ id, children }) => {
  return (
    <section id={id} className="section">
      {children}
    </section>
  );
};

export default Section;

import React, {useContext} from "react";
import "./Skills.scss";
import SoftwareSkill from "../../components/softwareSkills/SoftwareSkill";
import {skillsSection} from "../../portfolio";
import {Fade} from "react-reveal";
import StyleContext from "../../contexts/StyleContext";

export default function Skills() {
  const {isDark} = useContext(StyleContext);
  if (!skillsSection.display) {
    return null;
  }
  return (
    <div className={isDark ? "dark-mode main" : "main"} id="skills">
      <Fade bottom duration={1000}>
        <section className="skills-content">
          <svg
            className="skills-background-doodle"
            viewBox="0 0 1200 660"
            aria-hidden="true"
          >
            <path d="M22 185c22-36 48-29 39-10-6 13-26 5-18-7 7-11 27-14 43-7" />
            <path d="m1110 56 8 19 19 8-19 7-8 20-7-20-19-7 19-8z" />
            <path d="M1164 333c-20-17-36 2-21 15 14 12 31-6 15-15-12-7-26 5-31 18" />
            <path d="M46 501c21 10 30 2 24-10-7-13-28-8-21 7 6 11 22 8 33 1" />
            <path d="m1050 610 5 12 12 5-12 5-5 12-5-12-12-5 12-5z" />
            <circle cx="1104" cy="225" r="4" />
            <path d="M1060 268v14m-7-7h14" />
          </svg>
          <header className="skills-header">
            <p className="skills-eyebrow">MY FOCUS</p>
            <h1
              className={isDark ? "dark-mode skills-heading" : "skills-heading"}
            >
              {skillsSection.title}
            </h1>
            <p
              className={
                isDark
                  ? "dark-mode subTitle skills-text-subtitle"
                  : "subTitle skills-text-subtitle"
              }
            >
              {skillsSection.subTitle}
            </p>
          </header>
          <div className="skills-focus-grid">
            {skillsSection.focusAreas.map((area, index) => (
              <article className="skills-focus-card" key={area.title}>
                <span className="skills-focus-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{area.title}</h2>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
          <div className="skills-tools">
            <div className="skills-tools-header">
              <h2>Tools I work with</h2>
              <p>Technologies I use to build, analyze, and ship.</p>
            </div>
            <SoftwareSkill />
          </div>
        </section>
      </Fade>
    </div>
  );
}

import React, {useContext, useState} from "react";
import {Fade} from "react-reveal";
import "./Greeting.scss";
import portrait from "../../assets/images/hadi-akbar-portrait.jpeg";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {greeting} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const {isDark} = useContext(StyleContext);
  const [activeDoodle, setActiveDoodle] = useState(null);
  if (!greeting.displayGreeting) {
    return null;
  }

  return (
    <Fade bottom duration={1000} distance="40px">
      <div className="greet-main" id="greeting">
        <div className="greeting-main">
          <div className="greeting-text-div">
            <div className="greeting-copy">
              <p className="greeting-eyebrow">
                <span className="greeting-eyebrow-dot" aria-hidden="true" />
                Computer Science · Data &amp; Analytics
              </p>
              <h1
                className={isDark ? "dark-mode greeting-text" : "greeting-text"}
              >
                {greeting.title}
                <span className="greeting-code-mark" aria-hidden="true">
                  {"</>"}
                </span>
              </h1>
              <p
                className={
                  isDark
                    ? "dark-mode greeting-text-p"
                    : "greeting-text-p subTitle"
                }
              >
                {greeting.subTitle}
              </p>
              <div id="resume" className="resume-anchor"></div>
              <div className="button-greeting-div">
                <a
                  className="main-button greeting-primary-button"
                  href="#contact"
                >
                  Contact me
                </a>
                {greeting.resumeLink && (
                  <a
                    id="view-resume"
                    href={greeting.resumeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="main-button greeting-secondary-button"
                  >
                    View my resume
                  </a>
                )}
              </div>
              <div className="greeting-socials">
                <SocialMedia />
              </div>
            </div>
          </div>
          <div className="greeting-image-div">
            <button
              type="button"
              className={`greeting-interactive-doodle greeting-interactive-doodle--star${
                activeDoodle === "star" ? " is-active" : ""
              }`}
              aria-label="Toggle the star doodle"
              aria-pressed={activeDoodle === "star"}
              onClick={() =>
                setActiveDoodle(activeDoodle === "star" ? null : "star")
              }
            >
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path d="m50 7 11 30 32 13-32 11-11 32-11-32L7 50l32-13z" />
              </svg>
            </button>
            <button
              type="button"
              className={`greeting-interactive-doodle greeting-interactive-doodle--orbit${
                activeDoodle === "orbit" ? " is-active" : ""
              }`}
              aria-label="Toggle the orbit doodle"
              aria-pressed={activeDoodle === "orbit"}
              onClick={() =>
                setActiveDoodle(activeDoodle === "orbit" ? null : "orbit")
              }
            >
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <ellipse
                  cx="50"
                  cy="50"
                  rx="30"
                  ry="17"
                  transform="rotate(-28 50 50)"
                />
                <circle cx="75" cy="34" r="5" />
                <circle cx="29" cy="62" r="3" />
              </svg>
            </button>
            <button
              type="button"
              className={`greeting-interactive-doodle greeting-interactive-doodle--spark${
                activeDoodle === "spark" ? " is-active" : ""
              }`}
              aria-label="Toggle the sparkle doodle"
              aria-pressed={activeDoodle === "spark"}
              onClick={() =>
                setActiveDoodle(activeDoodle === "spark" ? null : "spark")
              }
            >
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path d="M50 12v76M12 50h76M27 27l46 46M73 27 27 73" />
              </svg>
            </button>
            <div className="greeting-portrait-wrap">
              <svg
                className="greeting-doodle"
                viewBox="0 0 520 600"
                aria-hidden="true"
              >
                <path d="M20 154c20-32 42-27 35-10-5 12-24 5-17-5 6-10 23-13 37-7" />
                <path d="m476 52 7 17 17 7-17 6-7 18-6-18-17-6 17-7z" />
                <path d="M491 336c-17-15-31 1-18 12 12 10 27-5 13-13-10-6-22 4-27 15" />
                <path d="M18 431c18 9 26 2 21-8-6-11-24-7-18 6 5 9 19 7 28 1" />
                <path d="m425 570 5 11 11 4-11 5-5 11-4-11-11-5 11-4z" />
                <circle cx="495" cy="225" r="3" />
                <path d="M51 82v12m-6-6h12" />
              </svg>
              <img
                className="greeting-portrait"
                alt="Hadi Akbar, a computer science student at the University of New Brunswick"
                src={portrait}
              />
            </div>
          </div>
        </div>
      </div>
    </Fade>
  );
}

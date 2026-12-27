import React, {useContext} from "react";
import "./Footer.scss";
import {Fade} from "react-reveal";
import emoji from "react-easy-emoji";
import StyleContext from "../../contexts/StyleContext";

export default function Footer() {
  const {isDark} = useContext(StyleContext);
  return (
    <Fade bottom duration={1000} distance="5px">
      <div className="footer-div">
        <p className={isDark ? "dark-mode footer-text" : "footer-text"}>
          {emoji("Made with ❤️ by Hadi Akbar")}
        </p>
        <p
          className={isDark ? "dark-mode footer-copyright" : "footer-copyright"}
        >
          © {new Date().getFullYear()}{" "}
          <a
            href="https://hasoftwares.com.pk"
            target="_blank"
            rel="noopener noreferrer"
          >
            HA Softwares
          </a>
        </p>
      </div>
    </Fade>
  );
}

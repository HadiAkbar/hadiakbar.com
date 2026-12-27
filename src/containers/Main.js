import React, {useEffect, useState} from "react";
import Header from "../components/header/Header";
import Bruce from "../components/bruce/Bruce";
import Greeting from "./greeting/Greeting";
import Skills from "./skills/Skills";
import StackProgress from "./skillProgress/skillProgress";
import WorkExperience from "./workExperience/WorkExperience";
import Projects from "./projects/Projects";
import StartupProject from "./StartupProjects/StartupProject";
import Achievement from "./achievement/Achievement";
import Blogs from "./blogs/Blogs";
import Footer from "../components/footer/Footer";
import Talks from "./talks/Talks";
import Podcast from "./podcast/Podcast";
import Education from "./education/Education";
import ScrollToTopButton from "./topbutton/Top";
import Twitter from "./twitter-embed/twitter";
import Profile from "./profile/Profile";
import SplashScreen from "./splashScreen/SplashScreen";
import {splashScreen} from "../portfolio";
import {StyleProvider} from "../contexts/StyleContext";
import {useLocalStorage} from "../hooks/useLocalStorage";
import "./Main.scss";

const Main = () => {
  const [isDark, setIsDark] = useLocalStorage("isDark", true);
  const [isShowingSplashAnimation, setIsShowingSplashAnimation] =
    useState(true);
  const [isBruceGreetingVisible, setIsBruceGreetingVisible] = useState(true);

  useEffect(() => {
    if (splashScreen.enabled) {
      const splashTimer = setTimeout(
        () => setIsShowingSplashAnimation(false),
        splashScreen.duration
      );
      return () => {
        clearTimeout(splashTimer);
      };
    }
  }, []);

  useEffect(() => {
    const bruceGreetingTimer = setTimeout(
      () => setIsBruceGreetingVisible(false),
      7000
    );
    return () => clearTimeout(bruceGreetingTimer);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    let animationFrame = 0;

    const updateScrollProgress = () => {
      if (animationFrame) {
        return;
      }
      animationFrame = window.requestAnimationFrame(() => {
        const scrollableHeight = root.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0
            ? Math.min(window.scrollY / scrollableHeight, 1)
            : 0;
        root.style.setProperty("--scroll-progress", progress.toString());
        animationFrame = 0;
      });
    };

    window.addEventListener("scroll", updateScrollProgress, {passive: true});
    window.addEventListener("resize", updateScrollProgress);
    updateScrollProgress();

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }
      root.style.removeProperty("--scroll-progress");
    };
  }, []);

  const changeTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={isDark ? "dark-mode site-shell" : "site-shell"}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="site-doodle-layer" aria-hidden="true">
        <svg className="site-doodle site-doodle--spiral" viewBox="0 0 100 100">
          <path d="M18 74c-12-12-7-36 9-42 14-5 25 11 17 22-7 10-22 4-14-6 5-5 12-1 11 4" />
        </svg>
        <svg className="site-doodle site-doodle--star" viewBox="0 0 100 100">
          <path d="m50 8 10 32 32 10-32 10-10 32-10-32L8 50l32-10z" />
        </svg>
        <svg className="site-doodle site-doodle--wave" viewBox="0 0 100 100">
          <path d="M8 56c12-34 24 34 38 0s25 34 46-2" />
        </svg>
        <svg className="site-doodle site-doodle--orbit" viewBox="0 0 100 100">
          <circle cx="48" cy="53" r="28" strokeDasharray="4 8" />
          <circle cx="77" cy="36" r="4" />
        </svg>
        <svg className="site-doodle site-doodle--spark" viewBox="0 0 100 100">
          <path d="M50 18v64M18 50h64" />
        </svg>
        <svg className="site-doodle site-doodle--loop" viewBox="0 0 100 100">
          <path d="M15 60c9-25 26-22 25-7-1 11-15 12-16 2-1-10 15-18 31-12 17 6 28 17 40 6" />
        </svg>
        <svg
          className="site-doodle site-doodle--star-small"
          viewBox="0 0 100 100"
        >
          <path d="m50 20 7 23 23 7-23 7-7 23-7-23-23-7 23-7z" />
        </svg>
      </div>
      <div className="site-bruce-flight-layer">
        <button
          type="button"
          className={`site-bruce-flight${
            isBruceGreetingVisible ? " is-active" : ""
          }`}
          aria-label="Bruce, Hadi's favourite blue-and-gold macaw. Click to hear him say hello."
          aria-pressed={isBruceGreetingVisible}
          onClick={() => setIsBruceGreetingVisible(!isBruceGreetingVisible)}
        >
          <Bruce className="bruce-bird" />
          {isBruceGreetingVisible && (
            <span className="site-bruce-greeting" aria-live="polite">
              Hey, I&apos;m Bruce, Hadi&apos;s favourite blue-and-gold macaw!
            </span>
          )}
        </button>
      </div>
      <StyleProvider value={{isDark: isDark, changeTheme: changeTheme}}>
        <div className="site-content">
          {isShowingSplashAnimation && splashScreen.enabled ? (
            <SplashScreen />
          ) : (
            <>
              <Header />
              <Greeting />
              <Skills />
              <StackProgress />
              <Education />
              <WorkExperience />
              <Projects />
              <StartupProject />
              <Achievement />
              <Blogs />
              <Talks />
              <Twitter />
              <Podcast />
              <Profile />
              <Footer />
              <ScrollToTopButton />
            </>
          )}
        </div>
      </StyleProvider>
    </div>
  );
};

export default Main;

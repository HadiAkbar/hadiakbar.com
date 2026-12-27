/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Hadi Akbar",
  title: "Hello, I'm Hadi",
  subTitle: emoji(
    "Fourth-year Bachelor of Computer Science (BCS) student at the University of New Brunswick, with a focus on Business Intelligence, Data Analytics, and Machine Learning. My experience includes data visualization, database management, predictive modelling, and cloud technologies. My interests lie in leveraging data to improve business operations and support informed decision-making."
  ),
  resumeLink: `${process.env.PUBLIC_URL}/Hadi Resume.pdf`, // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/HadiAkbar",
  linkedin: "https://www.linkedin.com/in/hadi-akbar/",
  gmail: "contact@hadiakbar.com",
  //gitlab: "gitlab link",
  //facebook: "fb link",
  //stackoverflow: "stackOverFlow link",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle:
    "Turning data into clearer decisions through business intelligence, analytics, and machine learning.",
  focusAreas: [
    {
      title: "Business Intelligence",
      description:
        "Building dashboards and reports that connect stakeholder needs to actionable insights."
    },
    {
      title: "Data Analytics",
      description:
        "Using databases and visualizations to uncover patterns and support better decisions."
    },
    {
      title: "Machine Learning",
      description:
        "Applying predictive models to classification and real-world data problems."
    }
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      displayName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      displayName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      displayName: "Sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      displayName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      displayName: "React",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      displayName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "swift",
      displayName: "Swift",
      fontAwesomeClassname: "fab fa-swift"
    },
    {
      skillName: "npm",
      displayName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      displayName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "power-bi",
      displayName: "Power BI",
      fontAwesomeClassname: "fas fa-chart-bar"
    },
    {
      skillName: "tableau",
      displayName: "Tableau",
      fontAwesomeClassname: "fas fa-chart-pie"
    },
    {
      skillName: "aws",
      displayName: "AWS",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "firebase",
      displayName: "Firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      displayName: "Python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      displayName: "Docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "University of New Brunswick",
      logo: require("./assets/images/unbLogo.png"),
      subHeader: "Bachelor of Computer Science",
      duration: "2024 - Present",
      desc: "Currently pursuing a degree in Computer Science.",
      descBullets: [
        "Gained foundational knowledge in programming, algorithms, and software development.",
        "Engaged in projects and coursework that enhanced problem-solving and coding skills.",
        "Participated in collaborative learning experiences and coding competitions."
      ]
    }
  ]
};

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Business Intelligence (Power BI & Tableau)",
      progressPercentage: "85%"
    },
    {
      Stack: "Python & Data Analytics",
      progressPercentage: "80%"
    },
    {
      Stack: "SQL & Data Management",
      progressPercentage: "85%"
    },
    {
      Stack: "Machine Learning & Predictive Modeling",
      progressPercentage: "75%"
    }
  ],
  displayCodersrank: false
};

// Work experience section

const workExperiences = {
  display: true,
  experience: [
    /*{
      role: "Founder",
      company: "HA Softwares",
      companylogo: require("./assets/images/haSoftwaresLogo.png"), // Add your startup logo here
      date: "Present",
      desc: "Founded HA Softwares",
      descBullets: [
        "Started my own software venture focused on building creative and impactful applications",
        "Experimenting with full-stack development, branding, and product-market fit for future projects"
      ]
    },*/
    {
      role: "Business Intelligence Co-op",
      company: "J.D. Irving, Limited",
      companylogo: require("./assets/images/irvingLogo.png"),
      date: "Jan 2027 – Present",
      desc: "Supported the Pulp & Paper Division's BI modernization by helping migrate Tableau reports to Power BI, documenting stakeholder requirements, and developing dashboards that informed business decisions."
    },
    {
      role: "Customer Service Representative",
      company: "CircleK",
      companylogo: require("./assets/images/circleklogo.png"), // Add your startup logo here
      date: "Aug 2026 – Present",
      desc: "Handled point-of-sale transactions and payment processing while supporting daily customer service operations."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true when public/profile.json is generated during build
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects",
  subtitle: "Some of the latest things I’ve built and worked on.",
  projects: [
    {
      image: require("./assets/images/Spam-Ham-Detection.png"), // Add a project image
      projectName: "Spam-Ham Detection",
      projectDesc:
        "A machine learning model to classify emails as spam or ham with high accuracy.",
      footerLink: [
        {
          name: "Github Repo",
          url: "https://github.com/HadiAkbar/Spam-Message-Detection-Using-Pattern-Recognition" // Replace with actual repo
        }
      ]
    },

    {
      image: require("./assets/images/exo.jpg"), // Add a project image
      projectName: "Exoplanet Classification and Habitable Analysis",
      projectDesc:
        "Final project for my Data Mining course, includes classification of exoplanets using different models and does a habitability analysis based on the data.",
      footerLink: [
        {
          name: "Github Repo",
          url: "https://github.com/HadiAkbar/Exoplanet-Classification-and-Habitability-Analysis/blob/main/Exoplanet_Classification_and_Habitability_Analysis.ipynb" // Replace with actual repo
        }
      ]
    },
    {
      image: require("./assets/images/musicalChairs.png"), // Add a project image
      projectName: "Musical Chairs Game",
      projectDesc:
        "A fun and interactive JavaFX-based desktop game with player input, animations, and media integration.",
      footerLink: [
        {
          name: "Download Game",
          url: "https://drive.google.com/uc?export=download&id=1FMZBm0SfPa7LRG9X8lXF-mhFWsGi-n8M" // Replace with actual repo
        }
      ]
    },
    {
      image: require("./assets/images/polytimeVerifier.png"), // Add another project image
      projectName: "PolyTime Verifier",
      projectDesc:
        "Python implementations of polynomial-time verifiers for three classic NP decision problems: PACKING, SUBSETSUM and PARTITION.",
      footerLink: [
        {
          name: "View Project",
          url: "https://github.com/HadiAkbar/Polytime-Verifiers" // Replace with actual repo
        }
      ]
    }
  ],
  display: true // Set false to hide this section
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements and Highlights 🏆"),
  subtitle: "Proud moments from my journey so far.",
  achievementsCards: [
    {
      title: "App of the Day – Design Nominees",
      subtitle:
        "Received 'App of the Day' recognition from Design Nominees for creative design and functionality.",
      image: require("./assets/images/designNomineesLogo.png"),
      imageAlt: "Design Nominees Logo",
      footerLink: [
        {
          name: "Verify Certificate",
          url: "https://www.designnominees.com/apps/ha-messenger" // Replace with your actual certificate link
        }
      ]
    }
  ],
  display: true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true when public/blogs.json is generated during build
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "https://anchor.fm/codevcast/embed/episodes/DevStory---Saad-Pasta-from-Karachi--Pakistan-e9givv/a-a15itvo"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  //number: "",
  email_address: "contact@hadiakbar.com"
};

// Twitter Section

const twitterDetails = {
  userName: "HadiAkbarT", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};

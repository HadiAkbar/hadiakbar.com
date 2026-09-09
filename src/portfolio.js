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
    "3rd Year Computer Science Student at University of New Brunswick. Interested in Data Analysis, Machine Learning, and Software Development. Always eager to learn and explore new technologies."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1TpeITWaZOhjxtU366XY99KuMMNNuIuQa/view?usp=sharing", // Set to empty to hide the button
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
  subTitle: "My Tech Stack incudes the following!",
  skills: [
    
  ],


  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "swift",
      fontAwesomeClassname: "fab fa-swift"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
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
      Stack: "Machine Learning & Python",
      progressPercentage: "80%"
    },

    {
      Stack: "x86 Assembly & C",
      progressPercentage: "75%"
    },

    {
      Stack: "SQL & Databases",
      progressPercentage: "85%"
    },
    {
      Stack: "Frontend (HTML, CSS, JS)",
      progressPercentage: "90%"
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
      role: "Customer Service Representative",
      company: "CircleK",
      companylogo: require("./assets/images/circleklogo.png"), // Add your startup logo here
      date: "Sep 2026 – Present",
      desc: "Part of the customer service team, assisting customers and ensuring smooth operations.",
      descBullets: [
        "Providing excellent customer service and support",
        "Handling transactions and maintaining store standards"
      ]
    },
    {
      role: "Team Member",
      company: "Burger King",
      companylogo: require("./assets/images/burgerkinglogo.png"),
      date: "May 2026 – Aug 2026",
      desc: "Summer Seasonal Team Member, assisting in food preparation and customer service.",
      descBullets: [
        "Focused on delivering quality service and maintaining a clean work environment"
      ]
    }
    ,{
      role: "Store Associate",
      company: "Giant Tiger",
      companylogo: require("./assets/images/giantTigerLogo.png"),
      date: "Sep 2024 – Aug 2026",
      desc: "Supporting store operations while balancing full-time Computer Science studies.",
      descBullets: [
        "Consistently reliable under pressure in a fast-paced retail environment",
        "Demonstrated strong work ethic and time management"
      ]
    }
  ]
};


/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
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
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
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

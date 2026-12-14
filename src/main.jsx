import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";

import {
  Github,
  Linkedin,
  Youtube,
  Mail,
  MapPin,
  Download,
  ExternalLink,
  Code,
  Brain,
  Laptop,
  GraduationCap,
  Trophy,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Terminal,
  Cpu,
  Send
} from "lucide-react";

import "./styles.css";

const profile = {
  name: "Ronit Tiwari",
  email: "ronittiwari99@gmail.com",
  university: "SAGE University, Indore",
  github: "https://github.com/ronittiwari99-ship-it",
  linkedin: "https://www.linkedin.com/in/ronit-tiwari-02b39335b/",
  youtube: "https://youtube.com/@reel_with_code"
};

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Achievements", id: "achievements" },
  { name: "Education", id: "education" },
  { name: "Contact", id: "contact" }
];

const skillGroups = [
  {
    title: "Programming Languages",
    icon: <Code />,
    skills: ["Python", "Java (Basic)"]
  },
  {
    title: "AI & Technology",
    icon: <Brain />,
    skills: [
      "Artificial Intelligence",
      "Prompt Engineering",
      "AI Tools",
      "Chatbot Development",
      "Computer Vision",
      "NLP Fundamentals"
    ]
  },
  {
    title: "Core Concepts",
    icon: <Cpu />,
    skills: [
      "Object-Oriented Programming",
      "Basic DSA",
      "Problem Solving",
      "Debugging",
      "Software Development"
    ]
  },
  {
    title: "Tools & Platforms",
    icon: <Laptop />,
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook"]
  }
];

const projects = [
  {
    number: "01",
    title: "AI Assistant – Jarvis",
    description:
      "Developed an AI-based assistant for automated tasks and user interaction.",
    technologies: ["Python", "AI Tools"]
  },
  {
    number: "02",
    title: "AI Chatbot",
    description:
      "Developed an AI-based chatbot for automated user interaction and query responses.",
    technologies: ["Python", "AI", "NLP"]
  },
  {
    number: "03",
    title: "LoRa Communication System",
    description:
      "Built a long-range, low-power wireless communication system for IoT applications.",
    technologies: ["LoRa Protocol", "IoT", "Python"]
  },
  {
    number: "04",
    title: "Fire Detection & Alert System",
    description:
      "Developed a system for fire detection and automated safety alerts.",
    technologies: ["Python", "AI Tools", "Computer Vision"]
  },
  {
    number: "05",
    title: "SyllabusSync AI",
    description:
      "An AI-powered academic planning agent that analyzes syllabus PDFs, creates study plans, tracks progress and reschedules missed tasks.",
    technologies: ["Python", "Streamlit", "LLM"]
  }
];

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-label">{label}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href =
      `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="app-shell">

      {/* NAVBAR */}

      <header className="topbar">

        <a href="#home" className="logo">
          <span className="logo-mark">R</span>
          Ronit<span className="accent">.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </nav>

      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero" id="home">

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <div className="availability">
              <span className="status-dot"></span>
              Available for Opportunities
            </div>

            <p className="hero-intro">HELLO, I'M</p>

            <h1>
              Ronit <span>Tiwari</span>
            </h1>

            <h2>
              Computer Science / Information Technology
            </h2>

            <p className="hero-description">
              I am passionate about Python, Artificial Intelligence
              and Software Development. I enjoy exploring new
              technologies and building projects that solve
              real-world problems.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="primary-btn">
                Explore My Work <ArrowUpRight />
              </a>

              <a
  href={`${import.meta.env.BASE_URL}resume1.pdf`}
  className="secondary-btn"
  download
>
  Download Resume <Download />
</a>

            </div>

            <div className="hero-socials">

              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github />
              </a>

              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin />
              </a>

              <a href={profile.youtube} target="_blank" rel="noreferrer">
                <Youtube />
              </a>

            </div>

          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >

            <div className="profile-glow"></div>

            <div className="profile-frame">
              <img
                src={`${import.meta.env.BASE_URL}tillu%20photo.jpeg`}
                alt="Ronit Tiwari"
                className="profile-photo"
              />
            </div>

            <div className="floating-card card-one">
              <Terminal />
              Python Developer
            </div>

            <div className="floating-card card-two">
              <Sparkles />
              AI Enthusiast
            </div>

          </motion.div>

        </section>

        {/* ABOUT SECTION */}

        <section className="section-wrap" id="about">

          <SectionHeading
            label="GET TO KNOW ME"
            title="About Me"
            description="A little introduction about my journey and interests."
          />

          <div className="about-grid">

            <div className="about-text">

              <h3>Learning, Building & Exploring Technology.</h3>

              <p>
                I am a Computer Science and Information Technology
                student at SAGE University, Indore, with a strong
                interest in Python programming, Artificial Intelligence
                and Software Development.
              </p>

              <p>
                I enjoy exploring new technologies, improving my
                programming skills and learning through practical
                projects.
              </p>

              <p>
                My career goal is to become a Software Developer
                and AI Engineer.
              </p>

            </div>

            <div className="about-facts">

              <div className="fact-card">
                <GraduationCap />
                <div>
                  <span>Education</span>
                  <h4>B.Tech CS & IT</h4>
                </div>
              </div>

              <div className="fact-card">
                <MapPin />
                <div>
                  <span>University</span>
                  <h4>SAGE University, Indore</h4>
                </div>
              </div>

              <div className="fact-card">
                <Code />
                <div>
                  <span>Primary Interest</span>
                  <h4>Python & AI</h4>
                </div>
              </div>

              <div className="fact-card">
                <Brain />
                <div>
                  <span>Career Goal</span>
                  <h4>Software Developer / AI Engineer</h4>
                </div>
              </div>

            </div>

          </div>

        </section>

        {/* SKILLS SECTION */}

        <section className="section-wrap" id="skills">

          <SectionHeading
            label="MY EXPERTISE"
            title="Technical Skills"
            description="Technologies and tools I am learning and working with."
          />

          <div className="skills-grid">

            {skillGroups.map((group, index) => (

              <motion.div
                className="skill-card"
                key={group.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >

                <div className="skill-icon">
                  {group.icon}
                </div>

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>

              </motion.div>

            ))}

          </div>

        </section>

        {/* PROJECTS SECTION */}

        <section className="section-wrap" id="projects">

          <SectionHeading
            label="WHAT I'VE BUILT"
            title="My Projects"
            description="Some projects that represent my learning and technical interests."
          />

          <div className="projects-grid">

            {projects.map((project, index) => (

              <motion.div
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >

                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>
                  <Code />
                </div>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

              </motion.div>

            ))}

          </div>

        </section>

        {/* ACHIEVEMENTS */}

        <section className="section-wrap" id="achievements">

          <SectionHeading
            label="MILESTONES"
            title="Achievements & Certifications"
            description="Experiences and certifications from my learning journey."
          />

          <div className="achievement-card">

            <div className="achievement-icon">
              <Trophy />
            </div>

            <div className="achievement-content">

              <span className="achievement-label">
                HACKATHON ACHIEVEMENT
              </span>

              <h3>CodePuneThinkers HackWithPune</h3>

              <p>
                Qualified as a Round 3 Finalist and secured a
                place in the Top 50 teams out of 1000+ registered
                teams as part of TEAM INNOVATRIX.
              </p>

              <span className="achievement-badge">
                Top 50 Finalist
              </span>

            </div>

          </div>

          <div className="certification-box">

            <h3>Certifications & Participation</h3>

            <p>
              IIT Indore Symposium, Google Analytics Certificate,
              Red Hat Linux Certificate, LoRa Protocol Certificate.
            </p>

          </div>

        </section>

        {/* EDUCATION */}

        <section className="section-wrap" id="education">

          <SectionHeading
            label="MY JOURNEY"
            title="Education"
            description="My academic background."
          />

          <div className="education-card">

            <div className="education-icon">
              <GraduationCap />
            </div>

            <div>
              <span className="education-date">
                Expected Graduation: 2028
              </span>

              <h3>Bachelor of Technology</h3>

              <h4>Computer Science & Information Technology</h4>

              <p>{profile.university}</p>
            </div>

          </div>

        </section>

        {/* CURRENTLY LEARNING */}

        <section className="section-wrap" id="learning">

          <div className="learning-card">

            <div>
              <span className="section-label">
                GROWING EVERY DAY
              </span>

              <h2>Currently Learning</h2>

              <p>
                Exploring new technologies and improving my
                technical knowledge.
              </p>

              <div className="learning-tags">
                <span>Python</span>
                <span>Artificial Intelligence</span>
                <span>Machine Learning</span>
                <span>Data Structures</span>
                <span>Software Development</span>
              </div>

            </div>

            <div className="learning-symbol">
              <Brain size={75} />
            </div>

          </div>

        </section>

        {/* CONTACT SECTION */}

        <section className="section-wrap" id="contact">

          <SectionHeading
            label="GET IN TOUCH"
            title="Let's Connect"
            description="Have an opportunity or want to discuss technology? Feel free to reach out."
          />

          <div className="contact-grid">

            <div className="contact-info">

              <h3>Let's start a conversation.</h3>

              <p>
                I am open to learning opportunities, internships,
                collaborations and connecting with people
                interested in technology.
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="contact-item"
              >
                <Mail />
                {profile.email}
              </a>

              <div className="contact-item">
                <MapPin />
                Indore, Madhya Pradesh, India
              </div>

              <div className="contact-socials">

                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Github />
                </a>

                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin />
                </a>

                <a href={profile.youtube} target="_blank" rel="noreferrer">
                  <Youtube />
                </a>

              </div>

            </div>

            <form className="contact-form" onSubmit={handleSubmit}>

              <label htmlFor="name">Your Name</label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="email">Your Email</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="message">Your Message</label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                required
              ></textarea>

              <button type="submit" className="primary-btn">
                Send Message <Send />
              </button>

              <small>
                This form opens your email application to send the message.
              </small>

            </form>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="logo">
          <span className="logo-mark">R</span>
          Ronit<span className="accent">.</span>
        </a>

        <p>Designed & Built by Ronit Tiwari</p>

        <p className="copyright">
          © {new Date().getFullYear()} Ronit Tiwari. All rights reserved.
        </p>

      </footer>

    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
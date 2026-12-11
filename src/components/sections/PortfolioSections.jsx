import { ArrowDownToLine, ArrowUpRight, BookOpen, Braces, Cloud, Database, Layers3, Mail, MapPin, Network, Phone } from "lucide-react";
import { PERSONAL_INFO } from "../../utils/constants";
import ScrollReveal from "../animations/ScrollReveal";

const experiences = [
  {
    role: "Software Engineering Intern",
    organization: "Unicom SD",
    date: "2026",
    type: "Internship",
    stack: ["Angular", ".NET", "Microsoft Azure", "SQL Server", "Payment gateways"],
    points: [
      "Developed web application features using Angular and .NET through practical training and development tasks.",
      "Explored cloud application development and deployment concepts using Microsoft Azure.",
      "Worked with SQL stored procedures to understand database operations and data processing.",
    ],
  },
  {
    role: "Intern Software Engineer",
    organization: "NoviTech R&D Private Limited",
    date: "2024",
    type: "Internship · India",
    stack: ["React", "TypeScript", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    points: [
      "Contributed to full-stack development in an Agile Scrum team, using Jira for sprint and task management.",
      "Implemented role-based access control and built modular frontend components with React and TypeScript.",
      "Worked with MongoDB to manage application records and inventory in a scalable project structure.",
    ],
  },
  {
    role: "Proactive SDN Traffic Management",
    organization: "University research project",
    date: "2026 — Present",
    type: "Research",
    stack: ["Python", "Gymnasium", "Stable-Baselines3", "Mininet", "Ryu"],
    points: [
      "Designed a proactive master–slave SDN architecture using realistic network topologies.",
      "Integrated deep reinforcement learning agents for dynamic traffic prediction and flow control.",
      "Reduced network energy consumption while maintaining low latency across simulated environments.",
    ],
  },
];

const projects = [
  {
    number: "01",
    title: "ExploreJaffna",
    subtitle: "Jaffna tourism guide & admin dashboard",
    description:
      "A cross-platform tourism experience featuring JWT authentication, guest access restrictions, Google Maps, and a role-based admin dashboard.",
    year: "2025",
    type: "Mobile · Web",
    stack: ["React Native", "Expo", "React", "TypeScript", "Supabase", "Google Maps"],
    visual: "project-visual-map",
    visualLabel: "DISCOVER · JAFFNA",
    visualText: ["A place worth finding."],
  },
  {
    number: "02",
    title: "SYNC",
    subtitle: "Centralized software deployment system",
    description:
      "A desktop control-node application that automates software deployment and remote management across Windows and Linux machines.",
    year: "2026",
    type: "Desktop · DevOps",
    stack: ["Python", "Ansible", "Docker", "WinRM", "PowerShell", "SSH"],
    visual: "project-visual-terminal",
    visualLabel: "SYNC // DEPLOY",
    visualText: ["One control node.", "Many connected machines."],
  },
  {
    number: "03",
    title: "A Book Publishing Platform",
    subtitle: "A home for authors and readers",
    description:
      "A full-stack platform for authors to upload and manage books, with role-based access, reader experiences, and secure paid-book purchases.",
    year: "2026 — Present",
    type: "Full-stack web",
    stack: ["Next.js", "Supabase", "Tailwind CSS", "Payment gateway"],
    visual: "project-visual-book",
    visualLabel: "THE READING ROOM",
    visualText: ["Stories find", "their readers."],
  },
];

const skillGroups = [
  { title: "Languages", icon: Braces, items: ["Java", "JavaScript", "TypeScript", "Python", "PHP", "C"] },
  { title: "Frontend", icon: Layers3, items: ["React", "Next.js", "React Native", "Angular", "Tailwind CSS"] },
  { title: "Backend & data", icon: Database, items: ["Node.js", "Express.js", ".NET", "REST APIs", "MongoDB", "MySQL", "Supabase", "Appwrite", "SSMS"] },
  { title: "Cloud, DevOps & tools", icon: Cloud, items: ["Azure", "Docker", "Ansible", "Git", "VS Code", "Linux", "Postman", "MATLAB", "PowerShell"] },
  { title: "Foundations", icon: Network, items: ["OOP", "MVC", "JWT", "Networking", "Cisco Packet Tracer"] },
];

const SectionHeading = ({ eyebrow, title, detail, number }) => (
  <ScrollReveal className="section-heading">
    <p className="eyebrow eyebrow-dark">{eyebrow} <span>{number}</span></p>
    <div className="heading-row">
      <h2>{title}</h2>
      {detail && <p className="heading-detail">{detail}</p>}
    </div>
  </ScrollReveal>
);

export const Experience = () => (
  <section className="section section-paper" id="experience">
    <div className="page-wrap">
      <SectionHeading
        eyebrow="Experience & research"
        number="02"
        title={<>Learning by building<br /><span className="muted-heading">and asking better questions.</span></>}
        detail="Industry experience and research shaped by curiosity, collaboration, and hands-on problem solving."
      />
      <div className="timeline">
        {experiences.map((item, index) => (
          <ScrollReveal as="article" className="timeline-item" key={item.role} delay={index * 100}>
            <div className="timeline-marker" />
            <div className="timeline-date">{item.date}</div>
            <div className="timeline-content">
              <div className="timeline-title-row">
                <div><p className="card-kicker">{item.type}</p><h3>{item.role}</h3></div>
                <span className="timeline-org">{item.organization}</span>
              </div>
              <div className="tag-list">{item.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
              <ul className="experience-points">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal className="recognition-strip">
        <div><span className="recognition-mark">↗</span><p><strong>Top 20 teams</strong><small>UOJ Coders V 4.0 Hackathon · 2025</small></p></div>
        <div><span className="recognition-mark">✳</span><p><strong>Full Stack Development</strong><small>Certification completed · 2024</small></p></div>
      </ScrollReveal>
    </div>
  </section>
);

export const Projects = () => (
  <section className="section section-ink" id="projects">
    <div className="page-wrap">
      <SectionHeading
        eyebrow="Selected projects"
        number="03"
        title={<>Ideas turned into<br /><span className="muted-heading">working software.</span></>}
        detail="A selection of academic and personal projects spanning mobile apps, deployment automation, and web publishing."
      />
      <div className="projects-grid">
        {projects.map((project, index) => (
          <ScrollReveal as="article" className="project-card" key={project.number} delay={index * 120}>
            <div className={`project-visual ${project.visual}`}>
              <span className="project-visual-label">{project.visualLabel}</span>
              <span className="project-visual-copy">{project.visualText.map((line) => <span key={line}>{line}</span>)}</span>
              <span className="project-visual-number">{project.number}</span>
            </div>
            <div className="project-content">
              <div className="project-heading">
                <div><p className="project-subtitle">{project.subtitle}</p><h3>{project.title}</h3></div>
                <span className="project-year">{project.year}</span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="tag-list">{project.stack.map((tag) => <span className="tag tag-dark" key={tag}>{tag}</span>)}</div>
              <span className="project-type">{project.type}</span>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <p className="projects-note">Project descriptions reflect my CV. Public repository links can be added when you’re ready to share them.</p>
    </div>
  </section>
);

export const Skills = () => (
  <section className="section section-paper" id="skills">
    <div className="page-wrap">
      <SectionHeading
        eyebrow="Technical toolkit"
        number="04"
        title={<>The tools I use<br /><span className="muted-heading">to make ideas real.</span></>}
        detail="A growing toolkit across application development, data, cloud infrastructure, and core computer science."
      />
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <ScrollReveal as="article" className="skill-group" key={group.title} delay={(index % 3) * 90}>
            <div className="skill-group-header">
              <span className="skill-icon"><group.icon size={17} strokeWidth={1.8} /></span>
              <h3>{group.title}</h3>
              <span className="skill-count">{String(group.items.length).padStart(2, "0")} tools</span>
            </div>
            <div className="tag-list">{group.items.map((skill) => <span className="tag tag-dark" key={skill}>{skill}</span>)}</div>
          </ScrollReveal>
        ))}
        <ScrollReveal as="article" className="skill-group learning-card" delay={180}>
          <div className="skill-group-header">
            <span className="skill-icon"><BookOpen size={17} strokeWidth={1.8} /></span>
            <h3>Always learning</h3>
            <span className="skill-count">03 events</span>
          </div>
          <p className="learning-description">Where I keep sharpening my skills outside the classroom.</p>
          <ol className="learning-events">
            <li><span>01</span>Student Startups & Career Crafting Workshop</li>
            <li><span>02</span>Sri Lanka Student Workshop on Computer Science</li>
            <li><span>03</span>Marketathon × Yarl Salesforce Ohana</li>
          </ol>
        </ScrollReveal>
      </div>
      <ScrollReveal className="skills-footnote">
        <span className="skills-footnote-dot" />
        <span>Technical toolkit</span>
        <span>34 tools · 5 areas</span>
      </ScrollReveal>
    </div>
  </section>
);

export const Contact = () => (
  <section className="section section-contact" id="contact">
    <div className="page-wrap contact-wrap">
      <ScrollReveal className="contact-intro">
        <p className="eyebrow">Have a project in mind? <span>05</span></p>
        <h2>Let’s build<br /><span className="contact-accent">something meaningful.</span></h2>
      </ScrollReveal>
      <ScrollReveal className="contact-bottom" delay={120}>
        <a className="button button-primary" href={`mailto:${PERSONAL_INFO.email}`}>Say hello <ArrowUpRight size={17} /></a>
        <div className="contact-details">
          <a href={`mailto:${PERSONAL_INFO.email}`}><Mail size={16} />{PERSONAL_INFO.email}</a>
          <a href={`tel:${PERSONAL_INFO.phone.replace(/\s/g, "")}`}><Phone size={16} />{PERSONAL_INFO.phone}</a>
          <span><MapPin size={16} />{PERSONAL_INFO.location}</span>
        </div>
      </ScrollReveal>
      <a className="contact-resume" href={PERSONAL_INFO.resume} download><ArrowDownToLine size={15} /> Download my CV</a>
      <footer className="site-footer">
        <a href="#home">ML<span>.</span></a>
        <p>Designed & built with care · {new Date().getFullYear()}</p>
        <div><a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer">GitHub</a><a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></div>
      </footer>
    </div>
  </section>
);

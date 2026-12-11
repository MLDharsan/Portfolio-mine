import { ArrowUpRight, GraduationCap, Languages } from "lucide-react";
import ScrollReveal from "../animations/ScrollReveal";

const About = () => (
  <section className="section section-paper" id="about">
    <div className="page-wrap">
      <ScrollReveal className="section-heading">
        <p className="eyebrow eyebrow-dark">A little about me <span>01</span></p>
        <h2>Building useful things.<br /><span className="muted-heading">Learning at every step.</span></h2>
      </ScrollReveal>
      <div className="about-grid">
        <ScrollReveal className="about-story" delay={100}>
          <p className="lead-copy">
            I’m a Computer Science graduate from the University of Jaffna with hands-on experience
            across full-stack, mobile, and cloud development.
          </p>
          <p>
            From secure role-based applications to network research with deep reinforcement learning,
            I enjoy taking a problem from an early idea to a considered technical solution. I value
            collaborative teams, clean architecture, and staying curious about what technology can do.
          </p>
          <a className="text-link" href="#experience">More about my journey <ArrowUpRight size={16} /></a>
        </ScrollReveal>
        <div className="about-cards">
          <ScrollReveal as="article" className="info-card education-card" delay={180}>
            <div className="card-icon"><GraduationCap size={20} /></div>
            <p className="card-kicker">Education</p>
            <h3>BSc (Hons) in Computer Science</h3>
            <p>University of Jaffna, Sri Lanka</p>
            <p className="prior-education">St. Anthony’s College, Kandy · A/L: B, 2C · O/L: 8A, B</p>
            <span className="card-date">Degree completed</span>
          </ScrollReveal>
          <ScrollReveal as="article" className="info-card languages-card" delay={300}>
            <div className="card-icon"><Languages size={20} /></div>
            <p className="card-kicker">Languages</p>
            <div className="language-row"><span>Tamil</span><small>Native</small></div>
            <div className="language-row"><span>English</span><small>Professional proficiency</small></div>
            <div className="language-row"><span>Sinhala</span><small>Conversational</small></div>
          </ScrollReveal>
        </div>
      </div>
      <ScrollReveal className="about-footnote" delay={120}>
        <span>Beyond the screen</span>
        <p>Student representative · Computer Society member · IEEE Student Branch member</p>
      </ScrollReveal>
    </div>
  </section>
);

export default About;

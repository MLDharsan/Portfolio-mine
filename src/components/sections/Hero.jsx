import { ArrowDown, ArrowDownToLine, ArrowUpRight, Github, Linkedin, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "../../utils/constants";
import ScrollReveal from "../animations/ScrollReveal";
import developerImg from "../../assets/developer-cutout.png";

const Hero = () => (
  <section className="hero" id="home">
    <div className="hero-grid page-wrap">
      <ScrollReveal className="hero-copy" delay={100}>
        <p className="eyebrow">
          <span className="status-dot" />
          <span className="hero-eyebrow-title">Software engineer <span className="hero-eyebrow-divider">×</span> creative problem solver</span>
        </p>
        <h1>
          Muralidharan<br />
          <span className="accent-text">Logadharsan</span>
        </h1>
        <p className="hero-role">Computer Science graduate <span>·</span> Full-stack developer</p>
        <p className="hero-description">
          Building digital products that solve real problems — from full-stack apps to intelligent network systems.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={17} /></a>
          <a className="button button-quiet" href={PERSONAL_INFO.resume} download>
            Download CV <ArrowDownToLine size={17} />
          </a>
        </div>
        <div className="hero-meta">
          <span><MapPin size={15} /> {PERSONAL_INFO.location}</span>
          <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <Github size={17} /> GitHub
          </a>
          <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <Linkedin size={17} /> LinkedIn
          </a>
        </div>
      </ScrollReveal>

      <ScrollReveal className="hero-visual" animation="fade-in" delay={250} duration={1000}>
        <div className="portrait-frame">
          <img src={developerImg} alt="Portrait of Muralidharan Logadharsan" />
          <div className="portrait-caption">
            <span className="caption-mark">ML</span>
            <span><strong>Curious by nature.</strong><small>Engineer by choice.</small></span>
            <ArrowUpRight size={19} />
          </div>
        </div>
        <span className="hero-index">01 / PORTFOLIO</span>
      </ScrollReveal>
    </div>
    <a className="scroll-cue" href="#about"><span>Scroll to discover</span><ArrowDown size={15} /></a>
  </section>
);

export default Hero;

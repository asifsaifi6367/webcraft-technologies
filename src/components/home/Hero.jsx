
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <Container>
        <div className="hero-grid">

          <div className="hero-content">
            <div className="hero-eyebrow">
              <span className="hero-eyebrow-line"></span>
              DIGITAL SOLUTIONS & TECHNOLOGY
            </div>

            <h1>
              Transforming Ideas
              <br />
              Into <span>Digital Reality.</span>
            </h1>

            <p className="hero-description">
              We help businesses establish their digital presence
              through thoughtful design, modern technology and
              practical digital solutions.
            </p>

            <div className="hero-actions">
              <Button href="/contact" variant="primary">
                Let's Talk
                <ArrowUpRight size={18} />
              </Button>

              <Button href="/projects" variant="outline">
                Explore Our Work
              </Button>
            </div>

            <div className="hero-trust-note">
              <CheckCircle2 size={17} />
              <span>Thoughtful solutions. Meaningful digital experiences.</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-visual-glow"></div>

            <div className="hero-card">
              <div className="hero-card-top">
                <span className="hero-card-label">OUR APPROACH</span>
                <span className="hero-card-dot"></span>
              </div>

              <div className="hero-card-main">
                <div className="hero-card-symbol">A.</div>
                <h2>Ideas deserve<br />better technology.</h2>
                <p>
                  Design with purpose.
                  Build with precision.
                  Grow with confidence.
                </p>
              </div>

              <div className="hero-card-bottom">
                <span>WebCraft Technologies</span>
                <span>DIGITAL STUDIO</span>
              </div>
            </div>

            <div className="hero-floating-tag">
              <span className="hero-tag-icon">✦</span>
              <span>Built around your vision</span>
            </div>

            <div className="hero-decoration hero-decoration-one"></div>
            <div className="hero-decoration hero-decoration-two"></div>
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Hero;

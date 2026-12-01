
import { ArrowUpRight, MessageCircle } from "lucide-react";
import Container from "../common/Container";
import Button from "../common/Button";
import "./ContactCTA.css";

const ContactCTA = () => {
  return (
    <section className="contact-cta-section">
      <Container>
        <div className="contact-cta-card">
          <div className="contact-cta-decoration"></div>

          <div className="contact-cta-content">
            <span className="contact-cta-eyebrow">
              <MessageCircle size={15} />
              LET'S WORK TOGETHER
            </span>

            <h2>
              Have an Idea?
              <br />
              <span>Let's Make It Happen.</span>
            </h2>

            <p>
              Whether you need a website, a digital platform or a fresh
              perspective for your business, let's discuss what's possible.
            </p>

            <div className="contact-cta-actions">
              <Button href="/contact" variant="champagne">
                Start a Conversation
                <ArrowUpRight size={18} />
              </Button>

              <span className="contact-cta-note">
                Let's discuss your next project.
              </span>
            </div>
          </div>

          <div className="contact-cta-mark">A.</div>
        </div>
      </Container>
    </section>
  );
};

export default ContactCTA;

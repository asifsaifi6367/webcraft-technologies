
import { ArrowUpRight, Target, Lightbulb, Layers3 } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import "./About.css";

const highlights = [
  {
    icon: Target,
    title: "Purpose Driven",
    description: "Every solution begins with understanding your business goals."
  },
  {
    icon: Lightbulb,
    title: "Thoughtful Ideas",
    description: "We focus on practical ideas that create meaningful experiences."
  },
  {
    icon: Layers3,
    title: "Modern Technology",
    description: "We use modern tools and technology to build digital solutions."
  }
];

const About = () => {
  return (
    <section className="about-section section">
      <Container>
        <div className="about-grid">
          <div className="about-content">
            <SectionHeading
              eyebrow="Who We Are"
              title="A Digital Partner for Your Next Chapter."
              description="WebCraft is a digital solutions and technology brand focused on helping businesses establish and strengthen their digital presence."
              align="left"
            />

            <p className="about-description">
              From creating professional websites to developing practical
              digital experiences, our approach combines creativity,
              technology and a clear understanding of business needs.
            </p>

            <Button href="/about" variant="primary">
              Discover WebCraft
              <ArrowUpRight size={18} />
            </Button>
          </div>

          <div className="about-highlights">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="about-highlight-card" key={item.title}>
                  <div className="about-highlight-icon">
                    <Icon size={23} />
                  </div>

                  <div>
                    <span className="about-highlight-number">
                      0{index + 1}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default About;

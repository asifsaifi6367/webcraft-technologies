
import { Target, Lightbulb, ShieldCheck } from "lucide-react";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import AboutSection from "../components/home/About";
import Process from "../components/home/Process";
import ContactCTA from "../components/home/ContactCTA";
import "./AboutPage.css";

const values = [
  {
    icon: Target,
    title: "Purpose Driven",
    description:
      "Every project starts with understanding your business goals and what you want to achieve.",
  },
  {
    icon: Lightbulb,
    title: "Thoughtful Innovation",
    description:
      "We focus on practical ideas and modern technology to create meaningful digital experiences.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Focused",
    description:
      "We value clear communication, attention to detail and reliable project delivery.",
  },
];

const About = () => {
  return (
    <div className="about-page">
      <section className="about-page-hero">
        <Container>
          <span className="about-page-eyebrow">ABOUT WebCraft</span>
          <h1>
            Technology With Purpose.
            <br />
            <span>Digital Experiences That Matter.</span>
          </h1>
          <p>
            We are building a digital solutions brand focused on helping
            businesses establish and improve their online presence through
            thoughtful design and modern technology.
          </p>
        </Container>
      </section>

      <AboutSection />

      <section className="about-values-section">
        <Container>
          <SectionHeading
            eyebrow="WHAT DRIVES US"
            title="The Principles Behind Our Work."
            description="Our approach is built around understanding, creativity and a commitment to quality."
          />

          <div className="about-values-grid">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article className="about-value-card" key={value.title}>
                  <div className="about-value-icon">
                    <Icon size={25} />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <Process />
      <ContactCTA />
    </div>
  );
};

export default About;

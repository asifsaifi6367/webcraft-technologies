
import {
  MessageCircle,
  ClipboardList,
  Palette,
  Rocket,
} from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import "./Process.css";

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, goals, audience and the challenges you want to solve.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "We define the project scope, structure and a clear direction before development.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Design",
    description:
      "We create a clean, professional experience that reflects your brand and connects with users.",
    icon: Palette,
  },
  {
    number: "04",
    title: "Build & Launch",
    description:
      "We develop, test and prepare your digital solution for launch.",
    icon: Rocket,
  },
];

const Process = () => {
  return (
    <section className="process-section">
      <Container>
        <SectionHeading
          eyebrow="OUR WORK PROCESS"
          title="From First Idea to Final Launch."
          description="A clear and collaborative process to turn your business requirements into digital solutions."
        />

        <div className="process-grid">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <article className="process-card" key={step.number}>
                <div className="process-card-top">
                  <span className="process-number">{step.number}</span>
                  <div className="process-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Process;

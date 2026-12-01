
import {
  Globe,
  Code2,
  ShoppingBag,
  Palette,
  Search,
  Settings,
  ArrowUpRight
} from "lucide-react";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import "./Services.css";

const services = [
  {
    number: "01",
    icon: Globe,
    title: "Website Design",
    description:
      "Professional, responsive and visually engaging websites that establish a strong digital presence."
  },
  {
    number: "02",
    icon: Code2,
    title: "Web Development",
    description:
      "Modern and functional web solutions built around your business requirements."
  },
  {
    number: "03",
    icon: ShoppingBag,
    title: "E-Commerce Solutions",
    description:
      "Online store experiences designed to help businesses showcase and sell their products."
  },
  {
    number: "04",
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Clean, intuitive and user-focused interfaces that make digital experiences easier."
  },
  {
    number: "05",
    icon: Search,
    title: "SEO & Optimization",
    description:
      "Website structure and performance improvements that support better search visibility."
  },
  {
    number: "06",
    icon: Settings,
    title: "Website Maintenance",
    description:
      "Ongoing website updates, improvements and technical support to keep your website maintained."
  }
];

const Services = () => {
  return (
    <section className="services-section section">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Digital Solutions Designed Around Your Business."
          description="From your first website to a complete digital experience, explore solutions designed to support your business goals."
        />

        <div className="services-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <div className="service-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>

                  <span className="service-number">
                    {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a
                  href="/contact"
                  className="service-link"
                  aria-label={`Enquire about ${service.title}`}
                >
                  Discuss your project
                  <ArrowUpRight size={17} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="services-bottom">
          <p>Have a project in mind? Let's discuss your requirements.</p>

          <Button href="/contact" variant="primary">
            Explore Our Services
            <ArrowUpRight size={18} />
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Services;

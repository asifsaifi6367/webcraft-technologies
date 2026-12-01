
import { ArrowUpRight } from "lucide-react";
import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import "./Projects.css";


const projects = [
  {
  number: "01",
  name: "Solaris Energy",
  category: "Independent Project",
  description:
    "A modern solar energy website showcasing sustainable energy solutions, solar panel installations, residential and commercial services, and clean energy benefits.",
  type: "Solar Energy Website",
  image:
    "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=85",
  link: "https://solaris-energy-theta.vercel.app/?utm_source=chatgpt.com",
},
   {
    number: "06",
    name: "Nexora Analytics",
    category: "Concept Project",
    description:
      "A SaaS dashboard concept that presents business performance, analytics and key insights in one place.",
    type: "SaaS Dashboard",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    link: "https://nexora-analytics.vercel.app/",
  },
  {
    number: "02",
    name: "Luxe Fashion Store",
    category: "Concept Project",
    description:
      "A modern fashion e-commerce experience with product collections and a smooth online shopping journey.",
    type: "E-Commerce",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=85",
    link: "https://viraas-fashion-store.vercel.app/",
  },
  {
    number: "03",
    name: "Urban Estate",
    category: "Concept Project",
    description:
      "A premium real estate website concept for discovering properties, exploring listings and generating inquiries.",
    type: "Real Estate",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85",
    link: "https://ascend-homes.vercel.app/",
  },
  {
    number: "04",
    name: "Dine & Delight",
    category: "Concept Project",
    description:
      "A restaurant website concept featuring digital menus, table reservations and an engaging food experience.",
    type: "Restaurant Website",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85",
    link: "https://maison-etoile-iota.vercel.app/",
  },
  {
    number: "05",
    name: "CarePlus Clinic",
    category: "Concept Project",
    description:
      "A professional healthcare website concept with doctor profiles, medical services and appointment information.",
    type: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1000&q=85",
    link: "https://carepoint-hospital-8pp.pages.dev/",
  },
 
];


const Projects = () => {
  return (
    <section className="projects-section">
      <Container>
        <div className="projects-heading-row">
          <SectionHeading
            eyebrow="OUR PORTFOLIO"
            title="What We've Built"
            description="Explore digital experiences and project concepts designed around real-world business needs."
          />

          <Button href="/projects" variant="outline">
            View All Projects <ArrowUpRight size={17} />
          </Button>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            
<article className="project-card" key={project.number}>
  <a
    href={project.link || undefined}
    target={project.link ? "_blank" : undefined}
    rel={project.link ? "noopener noreferrer" : undefined}
    className={`project-visual ${project.className} ${
      project.link ? "project-clickable" : ""
    }`}
    aria-label={
      project.link
        ? `Visit ${project.name} live website`
        : `${project.name} concept project`
    }
  >
    <img
      className="project-image"
      src={project.image}
      alt={project.name}
      loading="lazy"
    />

    <div className="project-visual-overlay" />

    <div className="project-visual-top">
      <span>{project.type}</span>
      <span>{project.number}</span>
    </div>

    <span className="project-visual-brand">
      WebCraft
    </span>

    {project.link && (
      <span className="project-live-link">
        Visit Live Website <ArrowUpRight size={15} />
      </span>
    )}
  </a>

  <div className="project-info">
    <div className="project-meta">
      <span>{project.category}</span>
    </div>

    <div className="project-title-row">
      <h3>{project.name}</h3>
      <ArrowUpRight size={20} />
    </div>

    <p>{project.description}</p>
  </div>
</article>

          ))}
        </div>
      </Container>
    </section>
  );
};

export default Projects;

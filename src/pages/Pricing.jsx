
import { Check, ArrowUpRight } from "lucide-react";
import Container from "../components/common/Container";
import SectionHeading from "../components/common/SectionHeading";
import Button from "../components/common/Button";
import ContactCTA from "../components/home/ContactCTA";
import "./Pricing.css";

const packages = [
  {
    name: "Starter",
    description: "For individuals and small businesses getting started online.",
    price: "₹4,999",
    priceNote: "Starting price",
    features: [
      "Professional website design",
      "Responsive mobile layout",
      "Essential website pages",
      "Contact form integration",
      "Basic SEO setup",
    ],
  },
  {
    name: "Business",
    description: "For growing businesses that need a stronger digital presence.",
    price: "₹9,999",
    priceNote: "Starting price",
    popular: true,
    features: [
      "Everything in Starter",
      "Custom website development",
      "Advanced UI/UX design",
      "Additional business features",
      "Performance optimization",
      "SEO-friendly structure",
    ],
  },
  {
    name: "Premium",
    description: "For businesses looking for advanced digital solutions.",
    price: "₹19,999",
    priceNote: "Starting price",
    features: [
      "Everything in Business",
      "Advanced functionality",
      "Custom integrations",
      "E-commerce capabilities",
      "Priority project coordination",
      "Ongoing support options",
    ],
  },
];

const Pricing = () => {
  return (
    <div className="pricing-page">
      <section className="pricing-hero">
        <Container>
          <span className="pricing-eyebrow">OUR PRICING</span>

          <h1>
            The Right Solution.
            <br />
            <span>For Your Business.</span>
          </h1>

          <p>
            Every business is different. Choose a starting direction and
            let's create a solution that fits your goals and requirements.
          </p>
        </Container>
      </section>

      <section className="pricing-packages">
        <Container>
          <SectionHeading
            eyebrow="OUR PACKAGES"
            title="Simple. Flexible. Business-Focused."
            description="Choose a package that matches your business goals. Final pricing depends on your requirements, features and project scope."
          />

          <div className="pricing-grid">
            {packages.map((plan) => (
              <article
                className={`pricing-card ${
                  plan.popular ? "pricing-card-featured" : ""
                }`}
                key={plan.name}
              >
                {plan.popular && (
                  <span className="pricing-popular">RECOMMENDED</span>
                )}

                <h3>{plan.name}</h3>

                <p className="pricing-description">
                  {plan.description}
                </p>

                <div className="pricing-price">
                  {plan.price}
                </div>

                <p className="pricing-price-note">
                  {plan.priceNote} · Final quote depends on project requirements
                </p>

                <Button
                  href="/contact"
                  variant={plan.popular ? "primary" : "outline"}
                >
                  Discuss Your Project
                  <ArrowUpRight size={17} />
                </Button>

                <div className="pricing-divider"></div>

                <span className="pricing-includes">
                  WHAT'S INCLUDED
                </span>

                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={17} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </div>
  );
};

export default Pricing;

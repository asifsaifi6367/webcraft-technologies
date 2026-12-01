
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      let targetSection = null;

      // Pricing page: directly show pricing cards
      if (pathname === "/pricing") {
        targetSection = document.querySelector(".pricing-packages");
      }

      // Contact page: directly show contact information and form
      else if (pathname === "/contact") {
        targetSection = document.querySelector(".contact-main-section");
      }

      // Scroll to the selected section
      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        // Other pages: start from the top
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "smooth",
        });
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
};

export default ScrollToTop;

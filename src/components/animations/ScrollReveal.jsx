import { createElement } from "react";
import { useScrollReveal } from "../../hooks/UseScrollReveal";

const ScrollReveal = ({
  as: TAG = "div",
  children,
  animation = "fade-up",
  delay = 0,
  duration = 700,
  className = "",
  ...props
}) => {
  const { ref, isVisible } = useScrollReveal();

  return createElement(
    TAG,
    {
      ...props,
      ref,
      className: `scroll-reveal scroll-reveal--${animation}${isVisible ? " is-visible" : ""}${className ? ` ${className}` : ""}`,
      style: { "--reveal-delay": `${delay}ms`, "--reveal-duration": `${duration}ms` },
    },
    children,
  );
};

export default ScrollReveal;

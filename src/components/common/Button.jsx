
import { Link } from "react-router-dom";

const Button = ({
  children,
  variant = "primary",
  href,
  type = "button",
  className = "",
  onClick,
  disabled = false,
  ...props
}) => {
  const buttonClass = `btn btn-${variant} ${className}`.trim();

  if (href?.startsWith("/")) {
    return (
      <Link
        to={href}
        className={buttonClass}
        onClick={onClick}
        {...props}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={buttonClass}
        onClick={onClick}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

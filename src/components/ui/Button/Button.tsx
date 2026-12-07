import type { CSSProperties, ButtonHTMLAttributes } from "react";
import classes from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    title: string;
    variant?: ButtonVariant;
    backgroundColor?: string;
    color?: string;
    border?: string;
}

const Button = ({
    title,
    variant = "primary",
    backgroundColor,
    color,
    border,
    className,
    type = "button",
    ...rest
}: ButtonProps) => {
    const dynamicStyle = {
        "--btn-bgColor": backgroundColor,
        "--btn-color": color,
        "--btn-border": border
    } as CSSProperties;

    const buttonClasses = [classes.btn, classes[variant], className]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      className={buttonClasses}
      style={dynamicStyle}
      type={type}
      {...rest}
    >
      <span>{title}</span>
    </button>
  )
}

export default Button

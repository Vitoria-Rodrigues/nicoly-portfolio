import type {
    AnchorHTMLAttributes,
    ButtonHTMLAttributes,
    CSSProperties,
} from "react";
import classes from "./Button.module.css";

type ButtonVariant = "primary" | "secondary";

interface CommonButtonProps {
    title: string;
    variant?: ButtonVariant;
    backgroundColor?: string;
    color?: string;
    border?: string;
}

type ButtonAsButtonProps = CommonButtonProps &
    ButtonHTMLAttributes<HTMLButtonElement> & {
        href?: undefined;
    };

type ButtonAsAnchorProps = CommonButtonProps &
    AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
    };

type ButtonProps = ButtonAsButtonProps | ButtonAsAnchorProps;

const Button = ({
    title,
    variant = "primary",
    backgroundColor,
    color,
    border,
    className,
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

  if ("href" in rest && rest.href) {
    return (
      <a
        className={buttonClasses}
        style={dynamicStyle}
        {...rest}
      >
        <span>{title}</span>
      </a>
    );
  }

  const { type = "button", ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button
      className={buttonClasses}
      style={dynamicStyle}
      type={type}
      {...buttonRest}
    >
      <span>{title}</span>
    </button>
  )
}

export default Button

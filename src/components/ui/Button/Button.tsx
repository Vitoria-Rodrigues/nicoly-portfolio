import type { CSSProperties, ButtonHTMLAttributes } from "react";
import classes from "./Button.module.css";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    title: string;
    backgroundColor?: string;
    color?: string;
    border?: string;
}

const Button = ({
    title,
    backgroundColor,
    color,
    border,
    type = "button",
    ...rest
}: ButtonProps) => {
    const dynamicStyle = {
        "--btn-bgColor": backgroundColor,
        "--btn-color": color,
        "--btn-border": border
    } as CSSProperties;

  return (
    <button className={classes.btn}
    style={dynamicStyle}
    type={type}
    {...rest}>
        <span>{title}</span>
    </button>
  )
}

export default Button

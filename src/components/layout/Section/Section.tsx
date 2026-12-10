import type { ReactNode } from 'react';
import classes from './Section.module.css';

interface SectionProps {
  id: string;
  surface?: 'primary' | 'secondary';
  eyebrow?: string;
  title?: string;
  borderTop?: boolean;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

const Section = ({
  id,
  surface = 'primary',
  eyebrow,
  title,
  borderTop = true,
  className,
  containerClassName,
  children,
}: SectionProps) => {
  const sectionClasses = [
    classes.section,
    classes[surface],
    borderTop ? classes.bordered : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const innerClasses = [classes.container, containerClassName]
    .filter(Boolean)
    .join(' ');

  return (
    <section id={id} className={sectionClasses}>
      <div className={innerClasses}>
        {(eyebrow || title) && (
          <header className={classes.header}>
            {eyebrow && <span className={classes.eyebrow}>{eyebrow}</span>}
            {title && <h2 className={classes.title}>{title}</h2>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
};

export default Section;

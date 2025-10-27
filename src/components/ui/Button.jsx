import { cva } from "class-variance-authority";

// Define button styles using CVA
const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 dark:focus:ring-offset-dark-bg",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-white hover:bg-gold-100 dark:hover:bg-gold-200 dark:hover:text-black shadow-soft dark:shadow-soft-dark gold-shimmer-bg-hover", // Custom class
        secondary:
          "bg-transparent border border-accent text-accent hover:bg-accent/10 dark:border-gold-200 dark:text-gold-200 dark:hover:bg-gold-200/10",
        ghost:
          "bg-transparent text-light-text dark:text-dark-text hover:bg-gray-100 dark:hover:bg-gray-800",
      },
      size: {
        default: "px-6 py-3 text-sm",
        sm: "px-4 py-2 text-xs",
        lg: "px-8 py-3.5 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

// We need to add a custom style for the gold-shimmer-bg-hover
// Add this to globals.css or shimmer.css
/*
.gold-shimmer-bg-hover {
  position: relative;
  overflow: hidden;
  background-color: var(--accent);
}

.gold-shimmer-bg-hover:hover::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: var(--gold-gradient);
  background-size: 200% 100%;
  animation: goldShimmer 1.5s ease-in-out;
  opacity: 0.8;
}
*/

export function Button({ as: Comp = "button", className, variant, size, ...props }) {
  return (
    <Comp
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  );
}
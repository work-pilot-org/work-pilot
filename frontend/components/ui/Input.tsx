import * as React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", error, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={`form-control flex h-11 py-2 file:border-0 file:bg-transparent file:font-medium ${error ? "border-destructive focus:border-destructive focus:ring-destructive/10" : ""} ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };

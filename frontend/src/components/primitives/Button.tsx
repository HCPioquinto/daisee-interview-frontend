const styles = {
  primary:
    "font-bold text-2xl bg-blue-300 p-8 py-4 mt-4 rounded-md active:bg-blue-500",
  secondary:
    "font-bold text-2xl bg-green-300 p-8 py-4 mt-4 rounded-md active:bg-green-500",
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant: keyof typeof styles;
  children: any;
}

const Button: React.FC<ButtonProps> = (props) => {
  const { variant, children, ...otherProps } = props;
  const classes = styles[variant];

  return (
    <button
      className={`${classes} transition-all active:animate-pulse`}
      {...otherProps}
    >
      {children}
    </button>
  );
};

export default Button;

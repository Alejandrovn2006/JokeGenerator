import "../App.css";

type ButtonProps = {
  action: () => void | Promise<void>;
  children: React.ReactNode;
};

const ActionButton = ({ action, children }: ButtonProps) => {
  return (
    <button
      className="btn"
      onClick={action}
    >
      {children}
    </button>
  );
};

export default ActionButton;
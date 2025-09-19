const Buttons = ({ disabled, children, onClick }) => {
  return (
    <span
      onClick={onClick}
      className={`rounded-2xl text-4xl px-32 py-8 cursor-pointer ${
        disabled ? "bg-blue-200" : "bg-green-400"
      }`}
    >
      {children}
    </span>
  );
};

export default Buttons;   // ✅ default export

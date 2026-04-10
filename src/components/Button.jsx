function Button({ children, onClick, type = 'button', className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`w-full rounded-3xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-purple-500 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-violet-500/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;





export const Button = ({ className = "", children, ...props }: { children: React.ReactNode; className?: string; }) => (
  <button
    className={`w-full cursor-pointer bg-[#f85606] text-white font-medium py-3 rounded-lg hover:bg-[#f85606] transition-all duration-200 shadow-sm hover:shadow-md ${className}`}
    {...props}
  >
    {children}
  </button>
);
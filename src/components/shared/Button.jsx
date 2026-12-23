import React from "react";

export const Button = ({ children, href = "/contact", secondary = false, className = "", onClick }) => {
  const baseClasses = "inline-flex w-full items-center justify-center rounded-full px-8 py-3.5 font-semibold text-white shadow-md transition duration-300";
  const secondaryClasses = "hover:bg-slate-800 dark:hover:bg-white/5";
  const primaryClasses = "bg-slate-900 dark:bg-white";
  const disabledClass = !onClick ? "cursor-wait disabled:opacity-65 disabled:cursor-wait" : "";
  
  const finalClassName = `${baseClasses} ${secondary ? secondaryClasses : primaryClasses} ${disabledClass} ${className}`.trim();

  return (
    <button
      type="button"
      onClick={onClick}
      className={finalClassName}
    >
      {children}
    </button>
  );
};

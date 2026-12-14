import { cloneElement, useId } from "react";

/**
 * Hover/focus tooltip styled to match the dark footer (gray glass card with a
 * primary→purple gradient title). Shows on mouse hover and on keyboard focus.
 * Use align="start" for triggers near the left edge, where a centered tooltip
 * would be clipped.
 */
export const Tooltip = ({ title, content, align = "center", children }) => {
  const tooltipId = useId();
  const alignClasses =
    align === "start" ? "left-0" : "left-1/2 -translate-x-1/2";

  return (
    <span className="group/tooltip relative inline-block">
      {cloneElement(children, { "aria-describedby": tooltipId })}
      <span
        id={tooltipId}
        role="tooltip"
        className={`pointer-events-none absolute bottom-full ${alignClasses} z-20 mb-3 w-64 max-w-[calc(100vw-2rem)] translate-y-1 rounded-xl border border-gray-700/50 bg-gray-800/95 p-3 text-left text-xs leading-relaxed text-gray-200 opacity-0 shadow-2xl backdrop-blur transition-all duration-300 group-hover/tooltip:translate-y-0 group-hover/tooltip:opacity-100 group-focus-within/tooltip:translate-y-0 group-focus-within/tooltip:opacity-100`}
      >
        {title && (
          <span className="mb-1 block bg-gradient-to-r from-primary-400 to-purple-400 bg-clip-text text-sm font-bold text-transparent">
            {title}
          </span>
        )}
        <span className="block">{content}</span>
        <span className="absolute left-1/2 top-full -mt-1.5 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-gray-700/50 bg-gray-800"></span>
      </span>
    </span>
  );
};

export default Tooltip;

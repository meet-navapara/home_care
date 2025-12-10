import { useEffect, useState, useRef } from "react";

export default function GlobalTooltip() {
  const [tooltip, setTooltip] = useState({
    visible: false,
    text: "",
    x: 0,
    y: 0,
    position: "top",
  });

  const tooltipRef = useRef(null);

  // Top-priority positioning function
  const calculateTopPreferredPosition = (targetRect, tooltipText) => {
    // Create temporary element to measure tooltip dimensions
    const tempTooltip = document.createElement("div");
    tempTooltip.className =
      "fixed bg-black text-white px-3 py-2 rounded-md text-xs max-w-xs text-center pointer-events-none z-[1070] whitespace-normal shadow-lg transition-opacity duration-200 ease-in-out break-words invisible absolute -top-[9999px]";
    tempTooltip.textContent = tooltipText;
    document.body.appendChild(tempTooltip);

    const tooltipRect = tempTooltip.getBoundingClientRect();
    const tooltipWidth = Math.min(tooltipRect.width, 300);
    const tooltipHeight = tooltipRect.height;

    document.body.removeChild(tempTooltip);

    const spacing = 12;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Calculate available space
    const spaceTop = targetRect.top - spacing;
    const spaceBottom = viewportHeight - targetRect.bottom - spacing;
    const spaceLeft = targetRect.left - spacing;
    const spaceRight = viewportWidth - targetRect.right - spacing;

    // **PRIORITY 1: TOP POSITION** - Use if there's ANY reasonable space
    if (spaceTop >= tooltipHeight || spaceTop >= 30) {
      return {
        position: "top",
        x: Math.max(
          tooltipWidth / 2,
          Math.min(
            targetRect.left + targetRect.width / 2,
            viewportWidth - tooltipWidth / 2
          )
        ),
        y: targetRect.top - spacing,
        tooltipWidth,
        tooltipHeight,
      };
    }

    // **FALLBACK 2: BOTTOM** - Only if top absolutely doesn't fit
    if (spaceBottom >= tooltipHeight) {
      return {
        position: "bottom",
        x: Math.max(
          tooltipWidth / 2,
          Math.min(
            targetRect.left + targetRect.width / 2,
            viewportWidth - tooltipWidth / 2
          )
        ),
        y: targetRect.bottom + spacing,
        tooltipWidth,
        tooltipHeight,
      };
    }

    // **FALLBACK 3: LEFT** - If vertical positions don't work
    if (spaceLeft >= tooltipWidth) {
      return {
        position: "left",
        x: targetRect.left - spacing,
        y: Math.max(
          tooltipHeight / 2,
          Math.min(
            targetRect.top + targetRect.height / 2,
            viewportHeight - tooltipHeight / 2
          )
        ),
        tooltipWidth,
        tooltipHeight,
      };
    }

    // **FALLBACK 4: RIGHT** - Last resort
    if (spaceRight >= tooltipWidth) {
      return {
        position: "right",
        x: targetRect.right + spacing,
        y: Math.max(
          tooltipHeight / 2,
          Math.min(
            targetRect.top + targetRect.height / 2,
            viewportHeight - tooltipHeight / 2
          )
        ),
        tooltipWidth,
        tooltipHeight,
      };
    }

    // **ABSOLUTE FALLBACK**: Force top even if it doesn't fit perfectly
    return {
      position: "top",
      x: Math.max(
        tooltipWidth / 2,
        Math.min(
          targetRect.left + targetRect.width / 2,
          viewportWidth - tooltipWidth / 2
        )
      ),
      y: Math.max(spacing, targetRect.top - spacing),
      tooltipWidth,
      tooltipHeight,
    };
  };

  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target.closest("[data-tooltip]");
      if (target) {
        const text = target.getAttribute("data-tooltip");
        if (!text.trim()) return;

        const targetRect = target.getBoundingClientRect();
        const optimal = calculateTopPreferredPosition(targetRect, text);

        setTooltip({
          visible: true,
          text,
          x: optimal.x,
          y: optimal.y,
          position: optimal.position,
        });
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target.closest("[data-tooltip]");
      if (target) {
        setTooltip((prev) => ({ ...prev, visible: false }));
      }
    };

    const handleMouseDown = () => {
      setTooltip((prev) => ({ ...prev, visible: false }));
    };

    const handleScroll = () => {
      setTooltip((prev) => ({ ...prev, visible: false }));
    };

    const handleResize = () => {
      setTooltip((prev) => ({ ...prev, visible: false }));
    };

    // Event listeners
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("scroll", handleScroll, true);
    window.addEventListener("resize", handleResize);

    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("scroll", handleScroll, true);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getTooltipClasses = () => {
    const baseClasses =
      "fixed bg-black text-white px-3 py-2 rounded-md text-xs max-w-xs text-center pointer-events-none z-[1070] whitespace-normal shadow-lg transition-opacity duration-200 ease-in-out break-words";

    const positionClasses = {
      top: "-translate-x-1/2 -translate-y-full",
      bottom: "-translate-x-1/2 translate-y-0",
      left: "-translate-x-full -translate-y-1/2",
      right: "translate-x-0 -translate-y-1/2",
    };

    const visibilityClass = tooltip.visible ? "opacity-100" : "opacity-0";

    return `${baseClasses} ${
      positionClasses[tooltip.position] || positionClasses.top
    } ${visibilityClass}`;
  };

  const getArrowClasses = () => {
    const arrowClasses = {
      top: "absolute left-1/2 top-full -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-black",
      bottom:
        "absolute left-1/2 bottom-full -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-b-[6px] border-l-transparent border-r-transparent border-b-black",
      left: "absolute top-1/2 right-0 -translate-y-1/2 translate-x-full w-0 h-0 border-t-[6px] border-b-[6px] border-l-[6px] border-t-transparent border-b-transparent border-l-black",
      right:
        "absolute top-1/2 left-0 -translate-y-1/2 -translate-x-full w-0 h-0 border-t-[6px] border-b-[6px] border-r-[6px] border-t-transparent border-b-transparent border-r-black",
    };

    return arrowClasses[tooltip.position] || arrowClasses.top;
  };

  if (!tooltip.visible) return null;

  return (
    <div
      ref={tooltipRef}
      className={getTooltipClasses()}
      style={{
        top: tooltip.y,
        left: tooltip.x,
      }}
    >
      {tooltip.text}
      <div className={getArrowClasses()} />
    </div>
  );
}

"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { M3eShape, type ShapeName } from "@m3e/react/shape";

export type SegmentedPosition = "single" | "first" | "middle" | "last";

/** Computes the connected-tile seam position for items inside M3eSegmentedSection. */
export function getSegPos(index: number, length: number): SegmentedPosition {
  if (length <= 1) return "single";
  if (index === 0) return "first";
  if (index === length - 1) return "last";
  return "middle";
}

/**
 * Connected vertical section header + 3px-gapped segmented tile group.
 * Pair children with `className="m3e-segmented-tile ..."` and `data-seg-pos={getSegPos(i, len)}`.
 */
export function M3eSegmentedSection({
  id,
  label,
  trailing,
  children,
  className = "",
}: {
  id?: string;
  label?: ReactNode;
  trailing?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`flex flex-col ${id ? "scroll-mt-4" : ""} ${className}`}
    >
      {label || trailing ? (
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-4">
          {label ? (
            <h2 className="thai-safe text-xs font-bold tracking-wide text-primary">
              {label}
            </h2>
          ) : (
            <span />
          )}
          {trailing}
        </div>
      ) : null}
      <div className="flex flex-col gap-[3px]">{children}</div>
    </section>
  );
}

/**
 * Expressive M3E organic shape medallion wrapping `@m3e/react/shape`.
 *
 * Guidelines:
 * - Always pass paired `containerColor` + `color` (e.g. `#FBBC04` + `#2B1D00`).
 * - Never apply CSS `box-shadow` / `shadow-*` to this host — Shadow DOM `clip-path`
 *   leaves `box-shadow` as a visible square around the shape.
 * - Valid ShapeName values include `"7-sided-cookie"`, `"4-leaf-clover"`, `"8-leaf-clover"`,
 *   `"sunny"`, `"very-sunny"`, `"soft-burst"`, `"pill"`, `"arch"`, `"gem"`.
 */
export function M3eShapeMedallion({
  shape,
  hoverShape,
  size = 44,
  containerColor,
  color,
  className = "",
  decorative = true,
  children,
}: {
  shape: ShapeName;
  hoverShape?: ShapeName;
  size?: number;
  containerColor: string;
  color?: string;
  className?: string;
  decorative?: boolean;
  children: ReactNode;
}) {
  const [hovered, setHovered] = useState(false);
  const activeShape = hovered && hoverShape ? hoverShape : shape;

  return (
    <span
      className={`m3e-shape-host relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden={decorative ? "true" : undefined}
      onMouseEnter={hoverShape ? () => setHovered(true) : undefined}
      onMouseLeave={hoverShape ? () => setHovered(false) : undefined}
    >
      <M3eShape
        name={activeShape}
        className="block h-full w-full"
        style={
          {
            "--m3e-shape-size": `${size}px`,
            "--m3e-shape-container-color": containerColor,
            color: color ?? "inherit",
          } as CSSProperties
        }
      >
        <span
          className="absolute inset-0 flex items-center justify-center"
          style={{ color: color ?? "inherit" }}
        >
          {children}
        </span>
      </M3eShape>
    </span>
  );
}

/**
 * Enables desktop mouse drag-to-scroll and vertical-wheel horizontal scrolling on
 * `overflow-x-auto` rails while preserving normal button/chip clicks (< 4px movement).
 */
export function useMouseDragScroll<T extends HTMLElement = HTMLDivElement>(
  activeDep?: unknown,
) {
  const railRef = useRef<T | null>(null);
  const suppressClickRef = useRef(false);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const handleWheel = (event: WheelEvent) => {
      if (
        Math.abs(event.deltaY) > Math.abs(event.deltaX) &&
        rail.scrollWidth > rail.clientWidth
      ) {
        event.preventDefault();
        rail.scrollLeft += event.deltaY;
      }
    };

    rail.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      rail.removeEventListener("wheel", handleWheel);
    };
  }, [activeDep]);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const onPointerDown = (event: ReactPointerEvent<T>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const rail = railRef.current;
    if (!rail || rail.scrollWidth <= rail.clientWidth) return;

    cleanupRef.current?.();
    const startX = event.clientX;
    const startScrollLeft = rail.scrollLeft;
    let moved = false;

    const handleMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      if (!moved && Math.abs(dx) > 4) {
        moved = true;
        setIsDragging(true);
      }
      if (moved) {
        moveEvent.preventDefault();
        rail.scrollLeft = startScrollLeft - dx;
      }
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointercancel", handleUp);
      cleanupRef.current = null;
    };

    const handleUp = () => {
      cleanup();
      if (moved) {
        suppressClickRef.current = true;
        setIsDragging(false);
        window.setTimeout(() => {
          suppressClickRef.current = false;
        }, 80);
      }
    };

    window.addEventListener("pointermove", handleMove, { passive: false });
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointercancel", handleUp);
    cleanupRef.current = cleanup;
  };

  const onDragStart = (event: DragEvent<T>) => {
    event.preventDefault();
  };

  /** Call at the start of inner chip/button onClick handlers so drags don't fire clicks. */
  const shouldSuppressClick = (): boolean => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return true;
    }
    return false;
  };

  return {
    railRef,
    isDragging,
    onPointerDown,
    onDragStart,
    shouldSuppressClick,
  };
}

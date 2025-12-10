import { useEffect, useRef, useState } from "react";

/**
 * Detects if text content is overflowing its container.
 *
 * Useful for showing tooltips when text is truncated with CSS properties like
 * `text-overflow: ellipsis` or `-webkit-line-clamp`.
 *
 * Supports both vertical (multi-line) and horizontal (single-line) overflow detection.
 *
 * @param text - The text content to monitor. Required to trigger re-check of the overflow when the text changes dynamically
 *               (e.g., when component updates with new text string without remounting).
 *
 * @example
 * ```tsx
 * const [textRef, isOverflowing] = useTextOverflow(content);
 * return (
 *   <Tooltip title={isOverflowing ? content : ""}>
 *     <StyledText ref={textRef}>{content}</StyledText>
 *   </Tooltip>
 * );
 * ```
 */
export const useTextOverflow = <T extends HTMLElement = HTMLDivElement>(
    text?: string
): [React.RefObject<T>, boolean] => {
    const ref = useRef<T>(null);
    const [isOverflowing, setIsOverflowing] = useState(false);

    useEffect(() => {
        const element = ref.current;
        if (!element || !text) {
            setIsOverflowing(false);
            return;
        }

        const checkOverflow = () => {
            // Check if content exceeds visible area
            const hasOverflow =
                element.scrollHeight > element.clientHeight ||
                element.scrollWidth > element.clientWidth;
            setIsOverflowing(hasOverflow);
        };

        // Initial check
        checkOverflow();

        // Watch for element resize (e.g., layout changes, other elements appearing)
        const resizeObserver = new ResizeObserver(() => {
            checkOverflow();
        });

        resizeObserver.observe(element);

        return () => {
            resizeObserver.disconnect();
        };
    }, [text]);

    return [ref, isOverflowing];
};

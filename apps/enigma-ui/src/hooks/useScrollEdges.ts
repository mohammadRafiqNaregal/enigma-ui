import { MutableRefObject, useEffect, useRef, useState } from "react";

interface ScrollEdges {
    left: boolean;
    right: boolean;
    top: boolean;
    bottom: boolean;
}

/**
 * Tracks scroll state (left, right, top, bottom) of a container using IntersectionObserver.
 * Injects hidden sentinel DOM nodes into the content ref for boundary detection.
 *
 * @returns [scrollEdges, scrollContainerRef, contentRef]
 * scrollContainerRef: Attach to the element with the scroll CSS (overflow/scrolling styles).
 * contentRef: Optional. Attach to the content element inside the scroll container against which to check edges.
 * If not attached, the hook uses the scroll container's immediate children for sentinel placement.
 */
export function useScrollEdges<
    S extends HTMLElement,
    C extends HTMLElement,
>(): [ScrollEdges, MutableRefObject<S | null>, MutableRefObject<C | null>] {
    const scrollContainerRef = useRef<S | null>(null);
    const contentRef = useRef<C | null>(null);

    const [scrollEdges, setScrollEdges] = useState<ScrollEdges>({
        left: false,
        right: false,
        top: false,
        bottom: false,
    });

    function createSentinels() {
        const createSentinel = (
            location: string,
            styles: string
        ): HTMLDivElement => {
            const sentinel = document.createElement("div");
            sentinel.setAttribute("data-scroll-sentinel", location);
            sentinel.setAttribute("aria-hidden", "true");
            sentinel.style.cssText = `
                position: absolute;
                pointer-events: none;
                visibility: hidden;
                ${styles}
            `;
            return sentinel;
        };

        return {
            top: createSentinel(
                "top",
                "height: 1px; top: 0; left: 0; right: 0;"
            ),
            bottom: createSentinel(
                "bottom",
                "height: 1px; bottom: 0; left: 0; right: 0;"
            ),
            left: createSentinel(
                "left",
                "width: 1px; top: 0; bottom: 0; left: 0;"
            ),
            right: createSentinel(
                "right",
                "width: 1px; bottom: 0; top: 0; right: 0;"
            ),
        };
    }

    function intersectionHandler(entries: IntersectionObserverEntry[]) {
        setScrollEdges((prevScrollState) => {
            const newScrollState = { ...prevScrollState };

            entries.forEach((entry) => {
                const sentinelName = entry.target.getAttribute(
                    "data-scroll-sentinel"
                ) as keyof ScrollEdges;

                newScrollState[sentinelName] = !entry.isIntersecting;
            });

            return newScrollState;
        });
    }

    function initializeObserver(
        scrollContainer: S,
        content: C,
        sentinels: ReturnType<typeof createSentinels>
    ) {
        const observer = new IntersectionObserver(intersectionHandler, {
            root: scrollContainer,
            threshold: 0,
        });

        Object.values(sentinels).forEach((sentinel) => {
            content.appendChild(sentinel);
            observer.observe(sentinel);
        });

        return observer;
    }

    useEffect(() => {
        const scrollContainer = scrollContainerRef.current;
        if (!scrollContainer) return;

        const content =
            contentRef.current ??
            (scrollContainer.firstElementChild as C | null);
        if (!content) return;

        const sentinels = createSentinels();

        const observer = initializeObserver(
            scrollContainer,
            content,
            sentinels
        );

        return () => {
            observer.disconnect();
            Object.values(sentinels).forEach((sentinel) => {
                sentinel.remove();
            });
        };
    }, []);

    return [scrollEdges, scrollContainerRef, contentRef];
}

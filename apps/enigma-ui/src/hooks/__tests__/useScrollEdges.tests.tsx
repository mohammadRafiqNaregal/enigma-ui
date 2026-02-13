import React from "react";
import { render, screen, act, waitFor } from "@testing-library/react";
import { useScrollEdges } from "../useScrollEdges";
import { MockIntersectionObserver } from "../../utils/testUtils";

let originalIntersectionObserver: typeof IntersectionObserver;

const ScrollEdgesComponent = ({
    onEdges,
}: {
    onEdges?: (edges: ReturnType<typeof useScrollEdges>[0]) => void;
}) => {
    const [edges, scrollContainerRef, contentRef] = useScrollEdges<
        HTMLDivElement,
        HTMLDivElement
    >();

    if (onEdges) {
        onEdges(edges);
    }

    return (
        <div data-testid="scroll-container" ref={scrollContainerRef}>
            <div data-testid="scroll-content" ref={contentRef} />
        </div>
    );
};

const ScrollEdgesNoContainerComponent = () => {
    useScrollEdges<HTMLDivElement, HTMLDivElement>();

    return <div data-testid="no-container" />;
};

const ScrollEdgesFallbackComponent = () => {
    const [, scrollContainerRef] = useScrollEdges<
        HTMLDivElement,
        HTMLDivElement
    >();

    return (
        <div data-testid="scroll-container" ref={scrollContainerRef}>
            <div data-testid="scroll-content" />
        </div>
    );
};

const ScrollEdgesNoContentComponent = () => {
    const [, scrollContainerRef] = useScrollEdges<
        HTMLDivElement,
        HTMLDivElement
    >();

    return <div data-testid="scroll-container" ref={scrollContainerRef} />;
};

describe("useScrollEdges", () => {
    beforeAll(() => {
        originalIntersectionObserver = global.IntersectionObserver;
        global.IntersectionObserver =
            MockIntersectionObserver as unknown as typeof IntersectionObserver;
    });

    afterAll(() => {
        global.IntersectionObserver = originalIntersectionObserver;
    });

    beforeEach(() => {
        MockIntersectionObserver.reset();
    });

    it("creates sentinels and observes them", async () => {
        render(<ScrollEdgesComponent />);

        const scrollContainer = screen.getByTestId("scroll-container");
        const content = screen.getByTestId("scroll-content");

        const instances = MockIntersectionObserver.getInstances();
        await waitFor(() => expect(instances).toHaveLength(1));

        const observer = instances[0];
        const sentinels = content.querySelectorAll("[data-scroll-sentinel]");

        expect(sentinels).toHaveLength(4);
        expect(observer.observe).toHaveBeenCalledTimes(4);
        expect(observer.options?.root).toBe(scrollContainer);
    });

    it("updates scroll edges when intersection changes", async () => {
        const onEdges = jest.fn();

        render(<ScrollEdgesComponent onEdges={onEdges} />);

        const content = screen.getByTestId("scroll-content");

        const instances = MockIntersectionObserver.getInstances();

        await waitFor(() => expect(instances).toHaveLength(1));

        const observer = instances[0];
        const leftSentinel = content.querySelector(
            '[data-scroll-sentinel="left"]'
        ) as HTMLElement;

        act(() => {
            observer.trigger([{ target: leftSentinel, isIntersecting: false }]);
        });

        expect(onEdges).toHaveBeenCalledWith(
            expect.objectContaining({ left: true })
        );

        act(() => {
            observer.trigger([{ target: leftSentinel, isIntersecting: true }]);
        });

        expect(onEdges).toHaveBeenCalledWith(
            expect.objectContaining({ left: false })
        );
    });

    it("uses the scroll container child when content ref is unset", async () => {
        render(<ScrollEdgesFallbackComponent />);

        const content = screen.getByTestId("scroll-content");

        const instances = MockIntersectionObserver.getInstances();
        await waitFor(() => expect(instances).toHaveLength(1));

        const sentinels = content.querySelectorAll("[data-scroll-sentinel]");

        expect(sentinels).toHaveLength(4);
    });

    it("disconnects observer and removes sentinels on unmount", async () => {
        const { unmount } = render(<ScrollEdgesComponent />);

        const content = screen.getByTestId("scroll-content");

        const instances = MockIntersectionObserver.getInstances();
        await waitFor(() => expect(instances).toHaveLength(1));

        const observer = instances[0];
        expect(content.querySelectorAll("[data-scroll-sentinel]")).toHaveLength(
            4
        );

        unmount();

        expect(observer.disconnect).toHaveBeenCalledTimes(1);
        expect(content.querySelectorAll("[data-scroll-sentinel]")).toHaveLength(
            0
        );
    });

    it("does nothing when the scroll container has no children", async () => {
        render(<ScrollEdgesNoContentComponent />);

        const scrollContainer = screen.getByTestId("scroll-container");

        const instances = MockIntersectionObserver.getInstances();
        await waitFor(() => expect(instances).toHaveLength(0));
        expect(
            scrollContainer.querySelectorAll("[data-scroll-sentinel]")
        ).toHaveLength(0);
    });

    it("does nothing when scroll container ref is unset", async () => {
        render(<ScrollEdgesNoContainerComponent />);

        const instances = MockIntersectionObserver.getInstances();
        await waitFor(() => expect(instances).toHaveLength(0));
    });
});

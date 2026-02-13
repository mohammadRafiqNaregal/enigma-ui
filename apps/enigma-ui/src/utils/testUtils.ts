export const mockBrowserWindow = () => {
    Object.defineProperty(window, "matchMedia", {
        writable: true,
        value: jest.fn().mockImplementation((query) => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: jest.fn(),
            removeListener: jest.fn(),
            addEventListener: jest.fn(),
            removeEventListener: jest.fn(),
            dispatchEvent: jest.fn(),
        })),
    });
};

type MockEntry = Pick<IntersectionObserverEntry, "target" | "isIntersecting">;

/**
 * Mock replacement for `IntersectionObserver` in tests.
 *
 * @example
 * beforeAll(() => {
 *     global.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;
 * });
 * afterAll(() => { global.IntersectionObserver = originalIntersectionObserver; });
 * beforeEach(() => { MockIntersectionObserver.reset(); });
 *
 * // Simulate an intersection change:
 * const observer = MockIntersectionObserver.getInstances()[0];
 * observer.trigger([{ target: element, isIntersecting: true }]);
 */
export class MockIntersectionObserver {
    private static instances: MockIntersectionObserver[] = [];

    static reset() {
        MockIntersectionObserver.instances = [];
    }

    static getInstances() {
        return MockIntersectionObserver.instances;
    }

    callback: IntersectionObserverCallback;
    options?: IntersectionObserverInit;
    root: Element | Document | null;
    rootMargin: string;
    thresholds: ReadonlyArray<number>;
    observe = jest.fn();
    unobserve = jest.fn();
    disconnect = jest.fn();
    takeRecords = jest.fn();

    constructor(
        callback: IntersectionObserverCallback,
        options?: IntersectionObserverInit
    ) {
        this.callback = callback;
        this.options = options;
        this.root = options?.root ?? null;
        this.rootMargin = options?.rootMargin ?? "0px";
        this.thresholds = [];
        MockIntersectionObserver.instances.push(this);
    }

    trigger(entries: MockEntry[]) {
        this.callback(entries as IntersectionObserverEntry[], this);
    }
}

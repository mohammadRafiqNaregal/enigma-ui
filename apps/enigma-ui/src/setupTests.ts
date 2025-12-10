// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";
import { matchers } from "@emotion/jest";
import { configure } from "@testing-library/react";

configure({ asyncUtilTimeout: 5000 });

// ResizeObserver is not available in jsdom, so we provide a minimal mock
class ResizeObserverMock {
    observe() {
        // Mock implementation - no-op for testing
        return undefined;
    }
    unobserve() {
        // Mock implementation - no-op for testing
        return undefined;
    }
    disconnect() {
        // Mock implementation - no-op for testing
        return undefined;
    }
}

global.ResizeObserver = ResizeObserverMock as typeof ResizeObserver;

// Mocking createObjectURL and revokeObjectURL
const originCreateObjectURL = window.URL.createObjectURL;
window.URL.createObjectURL = jest.fn(() => "");
const originRevokeObjectURL = window.URL.revokeObjectURL;
window.URL.revokeObjectURL = jest.fn(() => "");

// Restore original functions after all tests
afterAll(() => {
    window.URL.createObjectURL = originCreateObjectURL;
    window.URL.revokeObjectURL = originRevokeObjectURL;
});

expect.extend(matchers); // exposes `toHaveStyleRule` for testing emotion applied styles

import { waitFor, screen, act } from "@testing-library/react";
import { Toast } from "../toast";
import { ToastConfig } from "../toast.types";

Toast.setDefaults({
    top: 0,
    bottom: 0,
});

describe("renders Toast", () => {
    const toasts = ["success", "warning", "error", "info", "primary"];

    test(`Custom Toast`, async () => {
        const toastText = `This is custom toast!`;
        act(() => {
            Toast.custom({
                content: toastText,
            });
        });
        const ToastElement = await screen.findByText(toastText);
        expect(ToastElement).toBeInTheDocument();
    });

    test.each(toasts)(`$type Toast`, async (type) => {
        act(() => {
            Toast[type]({
                message: `This is ${type} toast!`,
            });
        });
        await waitFor(() => {
            const ToastElement = document.querySelector(
                `[aria-label='icon-${type}']`
            );
            expect(ToastElement).toBeInTheDocument();
        });
    });
});

describe("Toast placements", () => {
    const placements = [
        {
            placement: "top",
            styles: {
                top: "0px",
            },
        },
        {
            placement: "bottom",
            styles: {
                bottom: "0px",
            },
        },
        {
            placement: "topLeft",
            styles: {
                top: "0px",
                left: "0px",
            },
        },
        {
            placement: "topRight",
            styles: {
                top: "0px",
                right: "0px",
            },
        },
        {
            placement: "bottomLeft",
            styles: {
                bottom: "0px",
                left: "0px",
            },
        },
        {
            placement: "bottomRight",
            styles: {
                bottom: "0px",
                right: "0px",
            },
        },
    ];

    test.each(placements)(
        `Toast at $placement`,
        async ({ placement, styles }) => {
            act(() => {
                Toast.custom({
                    content: `This is ${placement} toast!`,
                    props: {
                        "data-testid": placement,
                    },
                    placement: placement as ToastConfig["placement"],
                });
            });

            const ToastElement = await screen.findByTestId(placement);
            expect(ToastElement.parentElement?.parentElement).toHaveStyle(
                styles
            );
        }
    );
});

describe("Toast lifecycle", () => {
    test(`Render and destroy toast`, async () => {
        const toastId = "test-toast";
        const toastText = `This is a test toast!`;

        act(() => {
            Toast.success({
                content: toastText,
                key: toastId,
                duration: -1,
            });
            Toast.destroy(toastId);
        });

        await waitFor(() => {
            const ToastElement = screen.queryByText(toastText);
            expect(ToastElement).toBeNull();
        });
    });
});

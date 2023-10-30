import { waitFor, screen, act } from "@testing-library/react";
import { Toast } from "../Toast";
import { ToastConfig } from "../Toast.types";

Toast.setDefaults({
    top: 0,
    bottom: 0,
});

describe("renders Toast", () => {
    const toasts = [
        {
            type: "success",
            icon: "check-circle",
        },
        {
            type: "warning",
            icon: "exclamation-circle",
        },
        {
            type: "error",
            icon: "close-circle",
        },
        {
            type: "info",
            icon: "info-circle",
        },
    ];

    test(`Custom Toast`, async () => {
        const toastText = `This is custom toast!`;
        act(() => {
            Toast.custom({
                message: toastText,
            });
        });
        const ToastElement = await screen.findByText(toastText);
        expect(ToastElement).toBeInTheDocument();
    });

    test.each(toasts)(`$type Toast`, async ({ icon, type }) => {
        act(() => {
            Toast[type]({
                message: `This is ${type} toast!`,
            });
        });
        waitFor(() => {
            const ToastElement = document.querySelector(
                `[aria-label='${icon}']`
            );
            expect(ToastElement).toBeInTheDocument();
        });
    });
});

describe("Toast placements", () => {
    const placments = [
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

    test.each(placments)(
        `Toast at $placement`,
        async ({ placement, styles }) => {
            act(() => {
                Toast.custom({
                    message: `This is ${placement} toast!`,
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

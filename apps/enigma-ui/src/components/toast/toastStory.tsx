import React from "react";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "@components/button";
import { Toast } from "./toast";
import { ToastConfig, ToastType } from "./toast.types";

interface ToastStoryProps extends Partial<ToastConfig> {
    type: `${ToastType}`;
}

const showToast = (
    type: `${ToastType}`,
    { placement = "top", content = "" }: Partial<ToastConfig> = {}
) => {
    Toast[type]({
        content: content || `This is ${type} toast on ${placement}!`,
        placement: placement,
    });
};

export const ToastStory = ({
    type = "success",
    placement,
    ...config
}: ToastStoryProps) => {
    return (
        <ThemeProvider>
            <Button onClick={() => showToast(type, { ...config, placement })}>
                {placement ? (
                    <span>Open {placement} Toast</span>
                ) : (
                    <span>Open {type} Toast</span>
                )}
            </Button>
        </ThemeProvider>
    );
};

ToastStory.displayName = "ToastStory";

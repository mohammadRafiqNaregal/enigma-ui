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
    ...config
}: ToastStoryProps) => {
    return (
        <ThemeProvider>
            <Button onClick={() => showToast(type, config)}>
                Open {type} Toast
            </Button>
        </ThemeProvider>
    );
};

ToastStory.displayName = "ToastStory";

import React from "react";
import { Button } from "@components/button";
import { Toast } from "./Toast";
import { ToastConfig } from "./Toast.types";

type ToastTypes = "error" | "info" | "warning" | "custom" | "success";

interface ToastStoryProps extends Partial<ToastConfig> {
    type: ToastTypes;
}

const showToast = (
    type: ToastTypes,
    { placement = "top", message = "" }: Partial<ToastConfig> = {}
) => {
    Toast[type]({
        message: message || `This is ${type} toast on ${placement}!`,
        placement: placement,
    });
};

export const ToastStory = ({ type = "custom", ...config }: ToastStoryProps) => {
    return (
        <Button onClick={() => showToast(type, config)}>
            Open {type} Toast
        </Button>
    );
};

ToastStory.displayName = "ToastStory";

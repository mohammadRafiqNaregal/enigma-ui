import { Children, isValidElement, ReactNode } from "react";

export const useHasComponent = <T>(children: ReactNode, component: T) => {
    let hasSider = false;
    Children.forEach(children, (child) => {
        if (isValidElement(child) && child.type === component) {
            hasSider = true;
        }
    });
    return hasSider;
};

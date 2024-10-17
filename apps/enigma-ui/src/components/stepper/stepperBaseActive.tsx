import React, { SVGProps } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { getStepperActiveIconClass } from "./stepper.styles";

export interface IStepperBaseActive extends SVGProps<SVGSVGElement> {}

export const StepperBaseActive = (props: IStepperBaseActive) => {
    const token = useEnigmaToken();
    const {
        color: { bg, icon },
    } = token;

    return (
        <svg
            {...props}
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
        >
            <circle
                className={getStepperActiveIconClass(token)}
                fill={icon.iconSuccess}
                cx="12"
                cy="12"
                r="10.04"
            />
            <circle fill={bg.surface.surfaceSuccess} cx="12" cy="12" r="3.97" />
        </svg>
    );
};

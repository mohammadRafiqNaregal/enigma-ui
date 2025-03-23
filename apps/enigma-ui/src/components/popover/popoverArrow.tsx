import React from "react";
import { Placement, PlacementAxis } from "@react-aria/overlays";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledSvg } from "./popover.styles";

export const PopoverArrow = ({
    placementAxis,
    ariaPlacement,
    ...props
}: {
    placementAxis: PlacementAxis | null;
    ariaPlacement: Placement | null;
}) => {
    const tokens = useEnigmaToken();

    return (
        <StyledSvg
            tokens={tokens}
            data-placementAxis={placementAxis}
            aria-placement={ariaPlacement}
            {...props}
        >
            <path d="M 0 0 L 5 5 C 6 6 6 6 7 5 L 12 0 Z" />
        </StyledSvg>
    );
};

export default PopoverArrow;

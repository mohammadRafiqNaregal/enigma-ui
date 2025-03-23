import React, { useRef } from "react";
import { useOverlayTriggerState } from "@react-stately/overlays";
import { Overlay, usePopover } from "@react-aria/overlays";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledDiv } from "./popover.styles";
import { IPopoverProps, popoverToPlacementMap } from "./popover.types";
import usePopoverTrigger from "./usePopoverTrigger";
import PopoverArrow from "./popoverArrow";

export const Popover = ({
    children,
    placement = "bottom",
    content,
    trigger = "click",
    isOpen,
    defaultOpen,
    onOpenChange,
    closeOnInteractOutside = true,
    shouldFlip,
    ...props
}: IPopoverProps) => {
    const tokens = useEnigmaToken();
    const popoverRef = useRef(null);
    const triggerRef = useRef<HTMLDivElement | null>(null);
    const state = useOverlayTriggerState({ isOpen, defaultOpen, onOpenChange });
    const triggerActions = usePopoverTrigger(trigger, state);

    const {
        popoverProps,
        arrowProps,
        placement: placementAxis,
    } = usePopover(
        {
            ...props,
            shouldFlip,
            placement: popoverToPlacementMap[placement],
            popoverRef,
            triggerRef,
            shouldCloseOnInteractOutside: (element) => {
                const interactionOnTriggerElement =
                    triggerRef.current?.contains(element) ?? true;
                return !interactionOnTriggerElement && closeOnInteractOutside;
            },
            offset: 8,
        },
        state
    );

    return (
        <>
            <div ref={triggerRef} {...triggerActions}>
                {children}
            </div>
            {state.isOpen && (
                <Overlay>
                    <StyledDiv
                        tokens={tokens}
                        {...popoverProps}
                        ref={popoverRef}
                    >
                        <PopoverArrow
                            placementAxis={placementAxis}
                            ariaPlacement={popoverToPlacementMap[placement]}
                            {...arrowProps}
                        />
                        {content}
                    </StyledDiv>
                </Overlay>
            )}
        </>
    );
};

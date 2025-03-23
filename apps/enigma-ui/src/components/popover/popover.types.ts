import { AriaPopoverProps, Placement } from "@react-aria/overlays";
import { Button } from "@components/button";

export interface IPopoverProps extends Pick<AriaPopoverProps, "shouldFlip"> {
    /**
     * Enigma Button element which will trigger the popover state and
     * aligns itself with respect to
     */
    children: React.ReactElement<React.ComponentProps<typeof Button>>;
    /**
     * Placement of the popover with respect to the trigger.
     * @default 'bottom'
     */
    placement?: PopoverPlacement;
    content: React.ReactNode;
    /**
     * @default 'click'
     */
    trigger?: TriggerAction;
    isOpen?: boolean;
    defaultOpen?: boolean;
    /** Callback when popover's state is changed */
    onOpenChange?: (isOpen: boolean) => void;
    /**
     * This gives you a chance to filter
     * out interaction outside of the overlay that should not dismiss the overlay.
     * By default, onClose will always be called on interaction outside the overlay ref.
     */
    closeOnInteractOutside?: boolean;
}

export type TriggerAction = "click" | "hover" | "focus";

export type PopoverPlacement =
    | "bottom"
    | "bottomLeft"
    | "bottomRight"
    | "top"
    | "topLeft"
    | "topRight"
    | "left"
    | "leftTop"
    | "leftBottom"
    | "right"
    | "rightTop"
    | "rightBottom";

export const popoverToPlacementMap: Record<PopoverPlacement, Placement> = {
    bottom: "bottom",
    bottomLeft: "bottom left",
    bottomRight: "bottom right",
    top: "top",
    topLeft: "top left",
    topRight: "top right",
    left: "left",
    leftTop: "left top",
    leftBottom: "left bottom",
    right: "right",
    rightTop: "right top",
    rightBottom: "right bottom",
};

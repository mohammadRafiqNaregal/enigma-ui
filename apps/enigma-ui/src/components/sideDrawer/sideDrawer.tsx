import React, { isValidElement } from "react";
import { DrawerProps } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { XCloseIcon } from "@assets/icons";
import {
    StyledCloseIconContainer,
    StyledSideDrawer,
    StyledTitle,
} from "./sideDrawer.styles";
import { SideDrawerProps, SideDrawerSize } from "./sideDrawer.types";

const SIDEDRAWER_WIDTH_MAPPING: Record<SideDrawerSize, number> = {
    small: 400,
    medium: 800,
    large: 1200,
};

const DEFAULT_CLASSNAMES: DrawerProps["classNames"] = {
    body: "enigma-drawer-body",
    footer: "enigma-drawer-footer",
};

// You can export Drawer directly
export const SideDrawer: React.FC<SideDrawerProps> = ({
    onClose,
    title,
    closeIcon = true,
    size = "small",
    ...props
}) => {
    const tokens = useEnigmaToken();
    const customTitle = (
        <StyledTitle>
            {title}
            {closeIcon && (
                <StyledCloseIconContainer onClick={onClose}>
                    {isValidElement(closeIcon) ? closeIcon : <XCloseIcon />}
                </StyledCloseIconContainer>
            )}
        </StyledTitle>
    );

    return (
        <StyledSideDrawer
            {...props}
            width={SIDEDRAWER_WIDTH_MAPPING[size]}
            classNames={DEFAULT_CLASSNAMES}
            title={customTitle}
            closable={false}
            onClose={onClose}
            token={tokens}
        >
            {props.children}
        </StyledSideDrawer>
    );
};

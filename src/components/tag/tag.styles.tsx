import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { XCloseIcon } from "@src/assets/icons";
import { Size } from "@src/types";
import { StyledTagProps, CloseIconProps, DefaultIconProps } from "./tag.types";

export const StyledTag = styled.span<StyledTagProps>`
    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    vertical-align: top;
    ${({ token: { colorBorder, fontFamily }, color }) => css`
        border-radius: 4px;
        border: 1px solid ${colorBorder};
        margin-right: 8px;
        background-color: ${color};
        font-family: ${fontFamily};

        & > *:not(:last-child) {
            margin-right: 4px;
        }
    `}
    ${(props) => getTagStylesBySize(props)}
    ${({ hasOnClick }) => css`
        cursor: ${hasOnClick ? "pointer" : ""};
    `}
`;

const getTagStylesBySize = ({
    hasCloseIcon,
    hasPrefix,
    token,
    size,
}: StyledTagProps) => {
    const { fontSizeSM, fontSize, lineHeight } = token;

    // The padding can change basis on if tag has a prefix or a closeIcon.
    // We can't keep both the values same as either of the icons(prefix or closeIcon) can be present or absent.
    const paddingLeft = hasPrefix ? "4px" : "8px";
    const paddingRight = hasCloseIcon ? "4px" : "8px";

    switch (size) {
        case Size.small:
            return css`
                padding: 2px ${paddingRight} 2px ${paddingLeft};
                font-size: ${fontSizeSM}px;
            `;
        case Size.large:
            return css`
                padding: 4px ${paddingRight} 4px ${paddingLeft};
                font-size: ${fontSize}px;
                line-height: ${lineHeight};
            `;
        case Size.middle:
        default:
            return css`
                padding: 2px ${paddingRight} 2px ${paddingLeft};
                font-size: ${fontSize}px;
                line-height: ${lineHeight};
            `;
    }
};

export const StyledCloseIconContainer = styled.span<CloseIconProps>`
    display: inline-flex;
    align-items: center;
    cursor: pointer;

    ${({ applyDefaultStyles, token }) =>
        applyDefaultStyles
            ? css`
                  & svg {
                      transition: color 0.2s;
                      color: ${token.colorBgMask};
                  }

                  & > svg:hover {
                      color: ${token.colorBgSpotlight};
                  }
              `
            : ""}
`;

export const StyledDefaultCloseIcon = styled(XCloseIcon)<DefaultIconProps>`
    ${(props) => getIconSize(props)}
`;

const getIconSize = ({ size }: DefaultIconProps) => {
    switch (size) {
        case Size.small:
            return css`
                width: 12px;
                height: 12px;
            `;
        case Size.large:
            return css`
                width: 20px;
                height: 20px;
            `;
        case Size.middle:
        default:
            return css`
                width: 16px;
                height: 16px;
            `;
    }
};

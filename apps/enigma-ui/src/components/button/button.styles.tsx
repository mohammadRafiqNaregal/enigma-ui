import { css } from "@emotion/react";
import styled from "@emotion/styled";
import { Button, ButtonProps } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Size } from "@type/sizing";

const buttonCSS = (size, icon, iconPosition, children) => {
    if (!children) {
        switch (size) {
            case Size.medium:
                return css`
                    height: 32px;
                    padding: 0px 16px;
                `;
            case Size.large:
                return css`
                    height: 40px;
                    padding: 0px 16px;
                `;
            default:
                return css``; // Default to an empty CSS block
        }
    }
    if (icon) {
        if (iconPosition == "start") {
            switch (size) {
                case Size.medium:
                    return css`
                        height: 32px;
                        line-height: 32px;
                        text-align: center;
                        padding: 0px 16px 0px 8px;
                    `;
                case Size.large:
                    return css`
                        height: 40px;
                        padding: 0px 16px;
                    `;
                default:
                    return css``;
            }
        } else {
            switch (size) {
                case Size.medium:
                    return css`
                        height: 32px;
                        line-height: 32px;
                        text-align: center;
                        padding: 0px 8px 0px 16px;
                    `;
                case Size.large:
                    return css`
                        height: 40px;
                        padding: 0px 16px;
                    `;
                default:
                    return css``;
            }
        }
    }
    switch (size) {
        case Size.medium:
            return css`
                height: 32px;
                padding: 0px 16px;
                line-height: 32px;
                text-align: center;
            `;
        case Size.large:
            return css`
                height: 40px;
                padding: 0px 16px;
            `;
        default:
            return css``; // Default to an empty CSS block
    }
};

const customColor = () => {
    const token = useEnigmaToken();
    return css`
        &.default-custom {
            color: ${token?.Button?.colorText};
        }
        &.link-custom {
            color: ${token?.Button?.colorTextPrimary};
        }
        &.primary-custom:hover {
            background: ${token?.Button?.colorFillPrimaryHover} !important;
        }
        &.primary-custom:disabled {
            background: ${token?.Button?.colorFillDisabled} !important;
            border: none;
            color: ${token?.Button?.colorTextDisabled} !important;
        }
        &.default-custom:hover {
            background: ${token?.Button?.colorFillHover} !important;
            border-color: ${token?.Button?.colorBorder} !important;
            color: ${token?.Button?.colorText} !important;
        }
        &.default-custom:disabled {
            background: ${token?.Button?.colorFillDisabled} !important;
            border-color: ${token?.Button?.colorBorder} !important;
            color: ${token?.Button?.colorTextDisabled} !important;
        }
        &.text-custom:hover {
            background: ${token?.Button?.colorFillHover} !important;
        }
        &.text-custom:disabled {
            color: ${token?.Button?.colorTextDisabled} !important;
        }
        &.link-custom:hover {
            text-decoration: underline;
            color: ${token?.Button?.colorTextPrimary} !important;
        }
        &.link-custom:disabled {
            color: ${token?.Button?.colorTextDisabled} !important;
        }
        box-shadow: none;
    `;
};

const isCustom = (icon) => {
    if (!icon) {
        return css`
            span.ant-btn-icon.ant-btn-loading-icon {
                position: absolute;
            }
        `;
    }
    return css``;
};

export const StyledButton = styled(Button)<ButtonProps>`
    ${({ icon }) => isCustom(icon)}
    ${customColor}
    ${({ size, icon, iconPosition, children }) =>
        buttonCSS(size, icon, iconPosition, children)}
`;

export const StyledSpanContainer = styled.span`
    visibility: hidden;
`;

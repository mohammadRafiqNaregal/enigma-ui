import styled from "@emotion/styled";
import { InputStatus } from "antd/es/_util/statusUtils";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { Size } from "@type/sizing";
import { EnigmaTokens } from "@type/tokens";
const getRowGap = ({
    size,
    token,
}: {
    size: SizeType;
    token: EnigmaTokens;
}) => {
    switch (size) {
        case Size.small:
            return `${token.Input?.paddingBlockSM}px`;
        case Size.middle:
            return `${token.Input?.paddingBlock}px`;
        case Size.large:
            return `${token.Input?.paddingBlockLG}px`;
        default:
            return `${token.Input?.paddingBlock}px`;
    }
};

const getBorderRadius = ({
    size,
    token,
}: {
    size: SizeType;
    token: EnigmaTokens;
}) => {
    switch (size) {
        case Size.small:
            return token.borderRadiusSM;
        case Size.middle:
            return token.borderRadius;
        case Size.large:
            return token.borderRadiusLG;
        default:
            return token.borderRadius;
    }
};

const getPadding = ({
    size,
    token,
}: {
    size: SizeType;
    token: EnigmaTokens;
}) => {
    switch (size) {
        case Size.small:
            return `${token.Input?.paddingBlockSM}px ${token.Input?.paddingInlineSM}px`;
        case Size.middle:
            return `${token.Input?.paddingBlock}px ${token.Input?.paddingInline}px`;
        case Size.large:
            return `${token.Input?.paddingBlockLG}px ${token.Input?.paddingInlineLG}px`;
        default:
            return `${token.Input?.paddingBlock}px ${token.Input?.paddingInline}px`;
    }
};

const getBorderColor = ({
    token,
    status,
}: {
    token: EnigmaTokens;
    status: InputStatus;
}) => {
    switch (status) {
        case "error":
            return token.colorError;
        case "warning":
            return token.colorWarning;
        default:
            return token.colorBorder;
    }
};

const getHoveredBorderColor = ({
    token,
    status,
}: {
    token: EnigmaTokens;
    status: InputStatus;
}) => {
    switch (status) {
        case "error":
            return token.colorErrorBorderHover;
        case "warning":
            return token.colorWarningBorderHover;
        default:
            return token.colorPrimaryHover;
    }
};

export const StyledInputWithTagsWrapper = styled.div<{
    token: EnigmaTokens;
    size: SizeType;
    status: InputStatus;
}>`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    row-gap: ${getRowGap};
    border-width: ${({ token }) => token.lineWidth}px;
    border-style: ${({ token }) => token.lineType};
    border-color: ${getBorderColor};
    border-radius: ${getBorderRadius}px;
    padding: ${getPadding};

    &:hover {
        border-color: ${getHoveredBorderColor};
    }

    & :last-child {
        flex: 1;
    }
`;

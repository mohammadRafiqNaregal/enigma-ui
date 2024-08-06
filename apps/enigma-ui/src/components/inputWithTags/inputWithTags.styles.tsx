import styled from "@emotion/styled";
import { Input } from "antd";
import { InputStatus } from "antd/es/_util/statusUtils";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { Size, SizeHeightMappings } from "@type/sizing";
import { EnigmaTokens } from "@type/tokens";
const getRowGap = ({
    size = Size.medium,
    token,
}: {
    size: SizeType;
    token: EnigmaTokens;
}) => {
    switch (size) {
        case Size.medium:
            return `${token.Input?.paddingBlock}px`;
        case Size.large:
            return `${token.Input?.paddingBlockLG}px`;
        default:
            return `${token.Input?.paddingBlock}px`;
    }
};

const getBorderRadius = ({ token }: { token: EnigmaTokens }) => {
    return token.borderRadiusSM;
};

const getPadding = ({
    size = Size.medium,
    token,
}: {
    size: SizeType;
    token: EnigmaTokens;
}) => {
    switch (size) {
        case Size.large:
            return `0 ${token.Input?.paddingInlineLG}px`;
        case Size.medium:
        default:
            return `0 ${token.Input?.paddingInlineLG}px 0 ${token.Input?.paddingInline}px`;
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
    min-height: ${({ size }) => SizeHeightMappings[size || Size.medium]};
    box-sizing: border-box;

    &:hover {
        border-color: ${getHoveredBorderColor};
    }

    & :last-child {
        flex: 1;
    }
`;

export const StyledInput = styled(Input)`
    padding: 0px;

    border-radius: 0px;
    font-size: 14px;

    .enigma-input-suffix {
        padding-right: 0px;
        margin-left: 0;
    }
`;

import styled from "@emotion/styled";
import { Input } from "antd";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { Size, SizeHeightMappings } from "@type/sizing";
import { EnigmaTokens } from "@type/tokens";
import { InputProps } from "@components/input/input.types";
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
    const paddingTopBottom = size === Size.medium ? "3px" : "4px";
    return `${paddingTopBottom} ${token.Input?.paddingInline}px`;
};

const getBorderColor = ({
    token,
    status,
}: {
    token: EnigmaTokens;
    status: InputProps["status"];
}) => {
    if (status === "error") return token.colorError;
    return token.colorBorder;
};

const getHoveredBorderColor = ({
    token,
    status,
}: {
    token: EnigmaTokens;
    status: InputProps["status"];
}) => {
    if (status === "error") return token.colorErrorBorderHover;
    return token.colorPrimaryHover;
};

export const StyledInputWithTagsWrapper = styled.div<{
    token: EnigmaTokens;
    size: SizeType;
    status: InputProps["status"];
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
    column-gap: 8px;

    &:hover {
        border-color: ${getHoveredBorderColor};
    }

    & :last-child {
        flex: 1;
    }
`;

export const StyledInputWithTagsRootWrapper = styled.div`
    width: 100%;
`;

export const StyledInput = styled(Input)`
    padding: 0px;

    border-radius: 0px;
    font-size: 14px;
    box-sizing: border-box !important;

    .enigma-input-suffix {
        padding-right: 0px;
        margin-left: 0;
    }
`;

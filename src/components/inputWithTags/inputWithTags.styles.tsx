import styled from "@emotion/styled";
import { GlobalToken, Tag } from "antd";
import { InputStatus } from "antd/es/_util/statusUtils";
import { SizeType } from "antd/es/config-provider/SizeContext";
import { XCloseIcon } from "@src/assets/icons";
import { InputSize } from "./inputWithTags.types";

export const StyledTag = styled(Tag)`
    display: inline-flex;
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
`;

export const CloseIcon = styled(XCloseIcon)`
    position: relative;
    top: 3px;
`;

const getRowGap = ({ size, token }: { size: SizeType; token: GlobalToken }) => {
    switch (size) {
        case InputSize.Small:
            return `${token.Input?.paddingBlockSM}px`;
        case InputSize.Middle:
            return `${token.Input?.paddingBlock}px`;
        case InputSize.Large:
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
    token: GlobalToken;
}) => {
    switch (size) {
        case InputSize.Small:
            return token.borderRadiusSM;
        case InputSize.Middle:
            return token.borderRadius;
        case InputSize.Large:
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
    token: GlobalToken;
}) => {
    switch (size) {
        case InputSize.Small:
            return `${token.Input?.paddingBlockSM}px ${token.Input?.paddingInlineSM}px`;
        case InputSize.Middle:
            return `${token.Input?.paddingBlock}px ${token.Input?.paddingInline}px`;
        case InputSize.Large:
            return `${token.Input?.paddingBlockLG}px ${token.Input?.paddingInlineLG}px`;
        default:
            return `${token.Input?.paddingBlock}px ${token.Input?.paddingInline}px`;
    }
};

const getBorderPadding = ({
    token,
    status,
}: {
    token: GlobalToken;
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
    token: GlobalToken;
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
    token: GlobalToken;
    size: SizeType;
    status: InputStatus;
}>`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    row-gap: ${getRowGap};
    border-width: ${({ token }) => token.lineWidth}px;
    border-style: ${({ token }) => token.lineType};
    border-color: ${getBorderPadding};
    border-radius: ${getBorderRadius}px;
    padding: ${getPadding};

    &:hover {
        border-color: ${getHoveredBorderColor};
    }

    input {
        width: auto;
        flex: 1;
        padding: 0;
    }
`;

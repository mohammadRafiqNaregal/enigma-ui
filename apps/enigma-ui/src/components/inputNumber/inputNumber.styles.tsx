import { css } from "@emotion/react";
import styled, { StyledComponent } from "@emotion/styled";
import { InputNumber, InputNumberProps } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";

const getFontSize = () => {
    const token = useEnigmaToken();
    return css`
        font-size: ${token.fontSize}px;
        border-radius: ${token.borderRadiusSM}px;
    `;
};

const getAddOnCSS = () => {
    const token = useEnigmaToken();
    return css`
        background: transparent;
        border-radius: ${token.borderRadiusSM}px;
    `;
};

export const StyledInputNumberWrapper = styled.div`
    width: 100%;
`;

export const StyledInputNumber: StyledComponent<
    InputNumberProps & React.RefAttributes<HTMLInputElement>
> = styled(InputNumber)`
    width: 100%;
    border-radius: 4px;
    .ant-input-number {
        ${() => getFontSize()}
    }

    .ant-input-number-group-addon {
        ${() => getAddOnCSS()}
    }
`;

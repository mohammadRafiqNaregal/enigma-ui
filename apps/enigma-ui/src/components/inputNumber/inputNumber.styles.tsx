import styled, { StyledComponent } from "@emotion/styled";
import { InputNumber, InputNumberProps } from "antd";

export const StyledInputNumber: StyledComponent<
    InputNumberProps & React.RefAttributes<HTMLInputElement>
> = styled(InputNumber)`
    width: 100%;
`;

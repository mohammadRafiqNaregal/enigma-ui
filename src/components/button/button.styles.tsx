import styled from "@emotion/styled";
import { Button } from "antd";

export const StyledButton = styled(Button)`
  cursor: pointer;
  transition:
    background-color 0.3s,
    color 0.3s;
  color: ${({ theme }) => {
    return theme.Primary[800].value;
  }};
  background: ${({ theme }) => {
    return theme.Base.White.value;
  }};
`;

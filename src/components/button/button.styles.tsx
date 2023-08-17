import styled from "@emotion/styled";
import { Button } from "antd";

export const StyledButton = styled(Button)`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;

  color: ${(props) => {
    return "black";
    //@ts-ignore
    return props.theme.colors.primary;
  }};
`;

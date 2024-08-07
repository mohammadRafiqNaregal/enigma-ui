import styled from "@emotion/styled";
import { Modal as AntdModal } from "antd";
import { EnigmaTokens } from "@type/tokens";
import { Divider } from "@components/divider";

export const StyledModal = styled(AntdModal)`
    .default-enigma-button-style {
        flex: 1;
    }
    .default-enigma-footer-style {
        display: flex;
    }
`;

export const StyledDivider = styled(Divider)<{ token: EnigmaTokens }>`
    width: calc(100% + ${({ token }) => token.paddingLG * 2}px);
    margin-left: -${({ token }) => token.paddingLG}px;
`;

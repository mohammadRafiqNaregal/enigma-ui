// sideDrawer.styles.js
import { Drawer, DrawerProps } from "antd";
import styled from "@emotion/styled";
import { EnigmaTokens } from "@type/tokens";

export const StyledSideDrawer = styled(Drawer)<
    DrawerProps & { token: EnigmaTokens }
>`
    .enigma-drawer-body {
        padding: ${({ token }) => token.spacing.spacing300};
    }
    .enigma-drawer-footer {
        padding: ${({ token }) =>
            `${token.spacing.spacing200} ${token.spacing.spacing300}`};
    }
`;

export const StyledTitle = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const StyledCloseIconContainer = styled.div`
    cursor: pointer;
    height: 24px;
`;

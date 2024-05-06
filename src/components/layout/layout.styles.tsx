import styled from "@emotion/styled";
import { StyledLayoutProps } from "./layout.types";

export const StyledLayout = styled.div<StyledLayoutProps>`
    display: flex;
    flex: auto;
    flex-direction: ${({ hasSider }) => (hasSider ? "row" : "column")};

    main,
    header {
        margin-inline: ${({ hasContent }) => (hasContent ? "24px" : "none")};
    }
`;

export const StyledHeader = styled.header`
    height: 80px;
`;

export const StyledSider = styled.aside`
    width: 264px;
`;

export const StyledContent = styled.main`
    flex: auto;
`;

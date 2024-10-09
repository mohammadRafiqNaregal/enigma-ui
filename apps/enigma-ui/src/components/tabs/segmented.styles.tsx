import styled from "@emotion/styled";
import { EnigmaTokens } from "@type/tokens";
import { fontWeight } from "@css/variables";
import { IStyledTabContainer } from "./segmented.types";

export const StyledSegmentOptions = styled.div<IStyledTabContainer>`
    width: 100%;
`;

export const StyledSegmentedContainer = styled.div<IStyledTabContainer>`
    ${({ token }) => `
        margin-bottom: ${token.spacing.spacing200};
        border-radius:  ${token.radius.radiusMd};
        border: 1px solid ${token.color.border.borderSecondary};
        background-color:${token.color.bg.surface.surfaceLayer2};
        font-weight: ${fontWeight.semiBold};
        .ant-segmented {
            border-radius: ${token.radius.radiusMd};
    }
    `}
`;

export const StyledTabContainer = styled.div<IStyledTabContainer>`
    &&&& {
        .ant-tabs-tab {
            border-radius: ${({ token }) => token.radius.radiusSm};
        }
    }
`;
export const StyledLeftMarginContainer = styled.div<IStyledTabContainer>`
    margin-left: ${({ token }) => token.spacing.spacing150};
`;
export const getTabBarStyle = (token: EnigmaTokens) => ({
    borderBottom: `1px solid ${token.color.border.borderSecondary}`,
});

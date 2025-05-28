import styled from "@emotion/styled";
import { css } from "@emotion/css";
import { EnigmaTokens } from "@type/tokens";
import { fontWeight } from "@css/variables";
import { IStyledTabContainer } from "./segmented.types";

export const StyledSegmentOptions = styled.div<IStyledTabContainer>`
    width: 100%;
`;

export const getSegmentedClass = (
    token: EnigmaTokens,
    hasContent: boolean
) => css`
    margin-bottom: ${hasContent ? token.spacing.spacing200 : 0};
    border-radius: ${token.radius.radiusMd};
    border: 1px solid ${token.color.border.borderSecondary};
    background-color: ${token.color.bg.surface.surfaceLayer2};
    font-weight: ${fontWeight.semiBold};
`;

export const getTabContainerClass = (
    token: EnigmaTokens,
    hasContent: boolean
) => css`
    &&&& {
        .ant-tabs-nav {
            margin-bottom: ${hasContent ? token.spacing.spacing200 : 0};
        }
        .ant-tabs-tab {
            border-radius: ${token.radius.radiusSm};
        }
    }
`;

export const StyledLeftMarginContainer = styled.div<IStyledTabContainer>`
    margin-left: ${({ token }) => token.spacing.spacing150};
`;
export const getTabBarStyle = (token: EnigmaTokens) => ({
    borderBottom: `1px solid ${token.color.border.borderSecondary}`,
});

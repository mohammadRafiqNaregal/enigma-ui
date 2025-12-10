import styled from "@emotion/styled";
import { css } from "@emotion/react";
import { EnigmaTokens } from "@type/tokens";
import { Text } from "@components/typography";
import {
    StyledCardProps,
    StyledCardImageProps,
    CardState,
    TCardState,
} from "./card.types";

const getBackgroundColor = (state: TCardState, token: EnigmaTokens) => {
    switch (state) {
        case CardState.active:
            return token.color.bg.surface.surfaceLayer2;
        case CardState.disabled:
            return token.color.blackAlpha.a05;
        default:
            return token.color.bg.surface.default;
    }
};

const getHoverStyles = (state: TCardState, token: EnigmaTokens) => {
    if (state === CardState.disabled) {
        return css`
            cursor: not-allowed;
            user-select: none; /* Prevent text selection */

            /* Disable interactions for all children */
            & * {
                pointer-events: none;
            }
        `;
    }

    return css`
        &:hover {
            box-shadow: ${token.shadow.xsmall};
        }
    `;
};

export const StyledCard = styled.div<
    StyledCardProps & { token: EnigmaTokens; width?: string }
>`
    display: flex;
    flex-direction: column;
    background-color: ${({ state = CardState.default, token }) =>
        getBackgroundColor(state, token)};
    border-radius: ${({ token }) => token.radius.radiusLg};
    overflow: hidden;
    transition:
        box-shadow 0.2s ease-in-out,
        background-color 0.2s ease-in-out;
    border: ${({ token }) => `1px solid ${token.color.border.borderSecondary}`};
    max-width: ${({ width }) => width || "fit-content"};
    min-width: 280px;

    ${({ state = CardState.default, token }) => getHoverStyles(state, token)}
`;

export const StyledCardHeader = styled.div<{ token: EnigmaTokens }>`
    padding: ${({ token }) => token.spacing.spacing200};
    display: flex;
    align-items: flex-start;
    gap: ${({ token }) => token.spacing.spacing150};
`;

export const StyledLeadingIconSlot = styled.div<{ token: EnigmaTokens }>`
    width: ${({ token }) => token.spacing.spacing500};
    height: ${({ token }) => token.spacing.spacing500};
    flex-shrink: 0;
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const StyledHeaderContent = styled.div<{ token: EnigmaTokens }>`
    flex: 1;
    min-width: 0; /* Allow text truncation */
    display: flex;
    flex-direction: column;
`;

export const StyledTrailingActionsSlot = styled.div<{ token: EnigmaTokens }>`
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: ${({ token }) => token.spacing.spacing150};
`;

export const StyledCardImage = styled.img<
    StyledCardImageProps & { token: EnigmaTokens }
>`
    width: 100%;
    height: auto;
    display: block;
    border-radius: ${({ token }) => token.radius.radiusLg};
    object-fit: cover;
`;

export const StyledImageCardHeader = styled.div<{ token: EnigmaTokens }>`
    padding: ${({ token }) => token.spacing.spacing200};
`;

export const StyledCardContent = styled.div<{
    token: EnigmaTokens;
    hasHeader?: boolean;
    hasFooter?: boolean;
    isDisabled?: boolean;
}>`
    padding-left: ${({ token }) => token.spacing.spacing200};
    padding-right: ${({ token }) => token.spacing.spacing200};

    /* Conditional vertical padding based on header/footer presence */
    ${({ hasHeader, hasFooter, token }) => {
        // Slot card variant: no header and no footer
        if (!hasHeader && !hasFooter) {
            return css`
                padding-top: ${token.spacing.spacing200};
                padding-bottom: ${token.spacing.spacing200};
            `;
        }

        // Default card without footer: add bottom padding only
        if (!hasFooter) {
            return css`
                padding-bottom: ${token.spacing.spacing200};
            `;
        }

        return "";
    }}

    /* Apply disabled text color to direct text nodes when card is disabled */
    ${({ isDisabled, token }) =>
        isDisabled &&
        css`
            color: ${token.color.text.textDisabled};
        `}
`;

export const StyledCardFooter = styled.div<{ token: EnigmaTokens }>`
    margin-top: auto;
    padding: ${({ token }) => token.spacing.spacing200};
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: ${({ token }) => token.spacing.spacing200};
`;

export const StyledHeadingText = styled(Text)`
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-word;
    width: 100%;
`;

export const StyledDescriptionText = styled(Text)`
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    word-break: break-word;
    width: 100%;
`;

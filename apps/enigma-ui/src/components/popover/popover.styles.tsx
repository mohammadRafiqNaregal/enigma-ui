import styled from "@emotion/styled";
import { PlacementAxis } from "@react-aria/overlays";
import { EnigmaTokens } from "@type/tokens";

export const StyledDiv = styled.div<{
    tokens: EnigmaTokens;
}>(
    ({ tokens }) => `
    padding: 5px 8px;
    background: ${tokens.color.bg.surface.default};
    border-radius: ${tokens.radius.radiusMd};
    box-shadow:
        0px 0px 10px 2px ${tokens.color.bg.fill.fillDisabled};
    filter: drop-shadow(0px 0px 8px ${tokens.color.border.borderSecondary});
`
);

export const StyledSvg = styled.svg<{
    "tokens": EnigmaTokens;
    "data-placementAxis": PlacementAxis | null;
}>`
    position: absolute;
    height: 12px;
    width: 12px;
    fill: ${(props) => props.tokens.color.bg.surface.default};
    ${(props) => {
        switch (props["data-placementAxis"]) {
            case "top":
                return `top: 100%;
                        transform: translateX(-50%);`;
            case "bottom":
                return `bottom: 100%;
                        transform: translateX(-50%) rotate(180deg);`;
            case "left":
                return `left: 100%;
                        transform: translateY(-50%) rotate(-90deg);`;
            case "right":
                return `right: 100%;
                        transform: translateY(-50%) rotate(90deg);`;
        }
    }}
`;

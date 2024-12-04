import styled from "@emotion/styled";
import { Switch } from "antd";
import { addStyles } from "@utils/themeUtils";
import { ConsumerTokens } from "@type/tokens";

export const StyledToggle = styled(Switch)<{ tokens: ConsumerTokens }>`
    ${({
        tokens: {
            color: { Toggle },
        },
        disabled,
    }) => `

    background-color: ${Toggle.toggleTrackBg};
    
    ${addStyles(
        `
            background-color: ${Toggle.toggleTrackBgDisabled};

            .ant-switch-handle::before {
               background-color: ${Toggle.toggleKnobSurfaceDisabled};
            }
        `,
        disabled ?? false
    )}

    ${addStyles(
        `
            && {
                &:hover {
                    background-color: ${Toggle.toggleTrackBgHover};
                }
            }
    `,
        !disabled
    )}

    
     
`}
`;

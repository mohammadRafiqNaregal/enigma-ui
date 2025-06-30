import styled from "@emotion/styled";
import { Switch } from "antd";
import { ConsumerTokens } from "@type/tokens";

export const StyledToggle = styled(Switch)<{ tokens: ConsumerTokens }>`
    ${({
        tokens: {
            color: { Toggle },
        },
        disabled,
    }) => `

    background-color: ${Toggle.toggleTrackBg};
    
     ${
         disabled
             ? `
            background-color: ${Toggle.toggleTrackBgDisabled};

            .ant-switch-handle::before {
                background-color: ${Toggle.toggleKnobSurfaceDisabled};
            }
        `
             : ""
     }
      ${
          !disabled
              ? `
            && {
                &:hover {
                    background-color: ${Toggle.toggleTrackBgHover};
                }
            }
        `
              : ""
      }
        
  

    
     
`}
`;

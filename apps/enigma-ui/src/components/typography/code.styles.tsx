import styled from "@emotion/styled";
import {
    IBMPlexMonoMedium,
    IBMPlexMonoBold,
    IBMPlexMonoRegular,
} from "@assets/fonts";
import {
    FontWeights,
    StyledCodeProps,
    FontWeightsMap,
} from "./typography.types";

const getFontSize = ({ level, token }: StyledCodeProps) => {
    if (level === 1) return token.fontSize;
    return token.fontSizeSM;
};

export const StyledCode = styled.code<StyledCodeProps>`
    @font-face {
        font-family: ${`IBMPlexMono ${FontWeightsMap.MEDIUM}`};
        src: url(${IBMPlexMonoMedium}) format(truetype);
    }

    @font-face {
        font-family: ${`IBMPlexMono ${FontWeightsMap.BOLD}`};
        src: url(${IBMPlexMonoBold}) format(truetype);
    }

    @font-face {
        font-family: ${`IBMPlexMono ${FontWeightsMap.REGULAR}`};
        src: url(${IBMPlexMonoRegular}) format(truetype);
    }

    font-family: ${({ weight = FontWeightsMap.MEDIUM }) =>
        `IBMPlexMono ${weight}`};
    font-size: ${({ level, token }) => getFontSize({ level, token })}px;
    line-height: 155%;
    font-weight: ${({ weight = FontWeightsMap.MEDIUM }) => FontWeights[weight]};
`;

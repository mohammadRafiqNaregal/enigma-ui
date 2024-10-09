import styled from "@emotion/styled";
import { Line } from "rc-progress";
import { EnigmaTokens } from "@type/tokens";
import { InfoPosition, ProgressType, Status } from "./progress.types";

export const StyledInfo = styled.div<{
    tokens: EnigmaTokens;
    status: Status;
    infoPosition: InfoPosition;
    type: ProgressType;
    size: number;
}>`
    text-align: ${({ infoPosition, type }) => {
        if (type === "circle") return "center";

        if (infoPosition === "default") return "start";

        return "end";
    }};
    color: ${({ tokens, status }) => {
        switch (status) {
            case "success":
                return tokens.color.bg.fill.fillSuccess;
            case "exception":
                return tokens.color.bg.fill.fillDanger;
            default:
                return tokens.color.text.default;
        }
    }};
    line-height: 150%;
    word-break: normal;
    width: 50px;
    /* Applied linear regression from the pixel values found in Figma, [[144, 24], [200, 30], [240, 36], [280, 48], [w, f]]
    where [w = width, f = fontSize] and found the closest relation between the two */
    font-size: ${({ type, size }) =>
        type === "circle" ? `${size * 0.15 + 5}px` : "14px"};

    position: ${({ type }) => (type === "circle" ? "absolute" : "initial")};
    margin-left: ${({ type, infoPosition }) => {
        if (type === "circle") return "auto";

        if (infoPosition === "default") return "8px";

        return 0;
    }};
    margin-right: ${({ type }) => (type === "circle" ? "auto" : 0)};
    left: 0;
    right: 0;
`;

export const StyledProgress = styled.div<{
    infoPosition: InfoPosition;
    size: number;
    type: ProgressType;
}>`
    position: relative;
    display: ${({ infoPosition }) =>
        infoPosition === "default" ? "flex" : "block"};
    align-items: center;
    width: ${({ size, type }) => (type === "circle" ? `${size}px` : "auto")};

    & > svg {
        margin: 8px 0;
    }
`;

export const StyledProgressLine = styled(Line)`
    flex: 1;
`;

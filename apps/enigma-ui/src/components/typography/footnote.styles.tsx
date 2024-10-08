import styled from "@emotion/styled";
import { FontWeights, FootnoteProps } from "./typography.types";

export const Footnote = styled.p<FootnoteProps>`
    font-size: 10px;
    line-height: 155%;
    margin-block-start: 0;
    margin-block-end: 0;
    font-weight: ${({ strong }) =>
        strong ? FontWeights.bold : FontWeights.medium};
`;

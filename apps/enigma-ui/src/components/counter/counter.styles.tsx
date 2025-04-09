import styled from "@emotion/styled";
import { EnigmaTokens } from "@type/tokens";
import { InputNumber } from "@components/inputNumber";
import { IStyledInputNumber } from "@components/counter/counter.types";

export const StyledCounterWrapper = styled.div`
    display: flex;
    flex-direction: column;
`;

export const StyledCounter = styled.div<{
    token: EnigmaTokens;
}>(
    ({ token }) => `
    display: flex;
    flex-direction: row;
    text-align: center;
    width: 100%;
    overflow-wrap: break-word;
    padding: ${token.spacing.spacingNone} ${token.spacing.spacing50};
    margin-bottom: ${token.spacing.spacing50};
`
);

export const StyledInputNumber = styled(InputNumber)<IStyledInputNumber>(
    ({ maxWidth }) => `
    text-align-last: center;
    max-width: ${maxWidth || "100px"};
`
);

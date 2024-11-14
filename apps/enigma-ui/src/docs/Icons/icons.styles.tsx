import styled from "@emotion/styled";
import { Text } from "@components/typography";
import { Input } from "@components/input";
import { Select } from "@components/select";
import { baseTokens, internalTokens } from "@constants/tokens";

const { spacing, radius } = internalTokens;

export const StyledIconsPlaygroundWrapper = styled.div`
    padding: ${spacing.spacing400};
`;

export const StyledIconsActions = styled.div`
    display: flex;
    justify-content: space-between;
    gap: ${spacing.spacing600};
`;

export const StyledIconsWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: ${spacing.spacing200};
`;

export const StyledIconsList = styled(Text)`
    display: flex;
    row-gap: ${spacing.spacing50};
    column-gap: ${spacing.spacing100};
    flex-wrap: wrap;
`;

export const StyledIconPreview = styled.div`
    padding: ${spacing.spacing200} ${spacing.spacing100};
    display: flex;
    flex-direction: column;
    gap: ${spacing.spacing25};
    align-items: center;
    white-space: nowrap;
    cursor: pointer;
    border: 1px solid transparent;
    border-radius: ${radius.radiusMd};

    &:hover {
        border-color: ${baseTokens.color.border.borderInfo};
        background-color: ${baseTokens.color.bg.fill.fillSubtler};
    }

    span {
        font-size: 12px;
        display: inline-block;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        width: 100px;
        text-align: center;
    }
`;

export const StyledIconSearch = styled(Input)`
    flex-grow: 0;
`;

export const StyledSizeSelector = styled(Select)`
    width: 10rem;
`;

import { css } from "@emotion/css";
import styled from "@emotion/styled";
import { Typography } from "antd";
import { EnigmaTokens } from "@type/tokens";
import { TextAlign } from "./table.types";

export const StyledTableWrapper = styled.div<{
    isLoading: boolean;
    isScrollable: boolean;
    token: EnigmaTokens;
    height?: number;
}>(({ isLoading, isScrollable, token, height }) => {
    return `
    font-family: ${token.fontFamily};
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border-radius: 12px;
    border: 1px solid ${token?.Table?.borderColor};
    justify-content: ${isLoading ? "center" : "start"};
    ${
        height
            ? `
            height:${height}px;
            overflow-y:auto;
        `
            : `min-height:35rem;`
    }
    ${
        isScrollable &&
        `
            overflow-x: auto;

            &:hover::-webkit-scrollbar-thumb {
                visibility: visible;
            }
        
            &::-webkit-scrollbar {
                width: 0;
                height: 8px;
            }
        
            &::-webkit-scrollbar-track {
                box-shadow: transparent;
            }
        
            &::-webkit-scrollbar-thumb {
                background-color: ${token?.Table?.stickyScrollBarBg};
                outline: none;
                border-radius: 12px;
                visibility: hidden;
            }
        `
    }
`;
});

export const tableEmptyContainer = css`
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    height: 100%;
    width: 100%;
    flex-grow: 1;
`;

export const paginator = css`
    align-self: center;
`;

export const StyledTableShadowContainer = styled.div<{ withShadow: boolean }>(
    ({ withShadow }) => `
    position: relative;
    overflow: hidden;
    ${
        withShadow &&
        `
            &::after {
                position: absolute;
                top: 50%;
                left: 100%;
                width: 50px;
                transform: translateY(-50%);
                height: calc(100% - 28px);
                box-shadow: 0px 0 10px rgba(0, 0, 0, 0.2);
                content: '';
            }
        `
    }
`
);

export const mainContainer = css`
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: transparent;
`;

export const StyledTableHead = styled.thead<{
    token: EnigmaTokens;
    stickyHeader?: boolean;
}>(
    ({ token, stickyHeader }) => `
    background-color: ${token?.Table?.headerBg};
    ${
        stickyHeader &&
        ` position:sticky;
        top:0;`
    }
   
`
);

export const StyledHeaderRow = styled.tr<{ token: EnigmaTokens }>(
    ({ token }) => `
        border-bottom: 1px solid ${token?.Table?.borderColor};
`
);

export const FloatingIcon = css`
    cursor: pointer;
    margin: 0px 5px;
`;

export const FixedIcon = css`
    margin: 0px 5px;
    cursor: pointer;
`;

export const StyledHeaderCell = styled.th<{
    textAlign: TextAlign;
    truncate?: boolean;
    token: EnigmaTokens;
}>(
    ({ textAlign, truncate = false, token }) =>
        `     
        font-size: ${token?.fontSizeSM}px;
        color: ${token?.Table?.headerColor};
        padding: 12px 24px;
        text-align: ${textAlign};
    ${
        truncate &&
        `
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        `
    }
    :focus .${FloatingIcon} {
        visibility: visible;
    } 
   :hover .${FloatingIcon} {
    visibility: visible;
   } 
   .${FloatingIcon} {
    visibility: hidden;
   }
`
);

export const selectBox = css`
    width: 32px;
    padding: 0px;
`;

export const StyledTable = styled.table<{
    isLoading?: boolean;
    isScrollable?: boolean;
}>(
    ({ isLoading, isScrollable }) => `
    visibility: ${isLoading ? "hidden" : "visible"};
    width: 100%;
    border-spacing: 0;
    border-collapse: collapse;

    ${!isScrollable && `table-layout: fixed;`}
   
`
);

export const StyledRow = styled.tr<{
    isPseudoLastRow: boolean;
    isInteractiveRow: boolean;
    token: EnigmaTokens;
    isRowSelected: boolean;
}>(
    ({ isInteractiveRow, isPseudoLastRow, token, isRowSelected }) => `

    background-color: ${isRowSelected && token.colorPrimaryBg};
    &:not(:last-child) {
        border-bottom: 1px solid ${token?.Table?.borderColor};
    }

    &:hover {
        background-color: ${isRowSelected ? token.colorPrimaryBg : token?.Table?.headerBg};
    }
    cursor: ${isInteractiveRow ? "pointer" : "default"};
    ${
        isPseudoLastRow &&
        `
            border-bottom: 1px solid ${token?.Table?.borderColor};
        `
    }
`
);

export const StyledCell = styled.div<{
    textAlign: TextAlign;
    truncate?: boolean;
    token: EnigmaTokens;
    rowHeight?: number;
}>(
    ({ textAlign, token, rowHeight }) => `
    box-sizing: border-box;
    padding: 0 24px;
    overflow: hidden;
    font-size: ${token?.Table?.cellFontSize}px;
    height: ${rowHeight ? `${rowHeight}px` : "auto"};
    min-height: ${rowHeight ? "auto" : "50px"};
    &:not(th) {
        display: flex;
        flex-wrap: nowrap;
        align-items: center;
    }
    justify-content: ${textAlign};
`
);

export const loaderWrapper = css`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
`;

export const defaultLoader = css`
    display: flex;
    justify-content: center;
    align-items: center;
    flex-grow: 1;
    height: 100%;
    background-color: rgb(255 255 255 / 0.3);
`;

export const StyledNoDataLabel = styled(Typography.Text)<{
    token: EnigmaTokens;
}>(
    ({ token }) => `
        color: ${token?.colorPrimary}
`
);

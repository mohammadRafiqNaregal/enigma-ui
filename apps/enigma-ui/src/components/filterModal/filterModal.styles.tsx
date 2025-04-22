import styled from "@emotion/styled";
import { css as className } from "@emotion/css";
import { css } from "@emotion/react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { EnigmaTokens } from "@type/tokens";
import { Modal } from "@components/modal";
import { internalTokens as staticTokens } from "@constants/tokens";

export const StyledFilterModal = styled(Modal)`
    width: 810px !important;
    .enigma-modal-content {
        padding: 0;
    }
`;
export const StyledFilterMenuWrapper = styled.ul<{ tokens: EnigmaTokens }>`
    padding: ${({ tokens }) => tokens.spacing.spacing200};
    border-right: 1px solid ${({ tokens }) => tokens.color.border.default};
    min-height: 300px;
    max-height: 100%;
    overflow-y: auto;
    box-sizing: border-box;
    margin: 0;
`;
export const StyledCustomFilterRenderer = styled.div`
    width: 100%;
`;

interface MenuItem {
    active?: boolean;
    disabled?: boolean;
}

const getConditionalStyles = (active?: boolean, disabled?: boolean) => {
    const tokens = useEnigmaToken();
    if (disabled) {
        return css`
            background-color: ${tokens.color.bg.surface.surfaceDisabled};
            color: ${tokens.color.text.textDisabled};
            cursor: not-allowed;
            &:hover {
                background-color: ${tokens.color.bg.surface.surfaceDisabled};
                color: ${tokens.color.text.textDisabled};
            }
        `;
    }
    if (active) {
        return css`
            background-color: ${tokens.color.bg.fill.fillPrimarySubtle};
            color: ${tokens.color.text.textPrimary};
        `;
    }
};

export const countClass = className`
    transition: opacity 0.2s ease;
    height: 14px;
    width: 14px;
`;

export const removeClass = className`
    transition: opacity 0.2s ease;
    height: 14px;
    width: 14px;
        display: none;

`;

export const StyledFilterMenuItem = styled.li<
    MenuItem & { tokens: EnigmaTokens }
>`
    padding: ${`${staticTokens.spacing.spacing100} ${staticTokens.spacing.spacing150}`};
    gap: ${staticTokens.spacing.spacing100};
    font-size: 14px;
    font-weight: 600;
    min-width: 145px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
    border-radius: ${staticTokens.radius.radiusMd};
    margin-bottom: ${staticTokens.spacing.spacing50};
    transition: all 0.2s ease;
    &:last-of-type {
        margin-bottom: 0;
    }

    &:hover {
        background-color: ${({ tokens }) =>
            tokens.color.bg.fill.fillPrimarySubtle};
        color: ${({ tokens }) => tokens.color.text.textPrimary};
        .${countClass} {
            display: none;
        }
        .${removeClass} {
            display: block;
            color: ${({ tokens }) => tokens.color.purple.purple700};
        }
    }
    ${({ disabled, active }) => getConditionalStyles(active, disabled)};
`;

export const FilterCountPlaceHolder = styled.div`
    width: 24px;
`;

export const StyledFilterCount = styled.div<{ tokens: EnigmaTokens }>`
    padding: ${`${staticTokens.spacing.spacing25} ${staticTokens.spacing.spacing100}`};
    border-radius: 16px;
    background-color: ${({ tokens }) => tokens.color.bg.fill.fillPrimarySubtle};
    font-size: 12px;
    font-weight: 500;
    line-height: 16px;
    min-width: 24px;
    box-sizing: border-box;
    text-align: center;
    cursor: pointer;
`;

export const StyledModalFooter = styled.div<{ tokens: EnigmaTokens }>`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: ${staticTokens.spacing.spacing200};
    border-top: 1px solid ${({ tokens }) => tokens.color.border.default};
    gap: ${staticTokens.spacing.spacing150};
`;

export const StyledModalTitle = styled.div<{ tokens: EnigmaTokens }>`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${staticTokens.spacing.spacing200};
    border-bottom: 1px solid ${({ tokens }) => tokens.color.border.default};
    flex: 1;
    font-weight: 600;
`;

export const StyledLoaderWrapper = styled.div<{ tokens: EnigmaTokens }>`
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    flex: 1;
`;

// classes related to antd
export const modalCloseButtonClass = className`
    .ant-btn-icon {
        display: flex;
    }
`;
export const filterModalBodyClass = className`
    display: flex;
    overflow: hidden;
    height: 350px; 
`;

export const filterModalFooterClass = className`
    && {
        margin-top: 0;
    }
`;

export const rangePickerDropdown = (tokens: EnigmaTokens) => className`
    padding: ${tokens.spacing.spacingNone};
    border: ${tokens.spacing.spacingNone};
    border-radius: ${tokens.spacing.spacingNone};
    box-shadow: none !important;
    width: 100%;
    margin-top: ${tokens.spacing.spacing50};
    .ant-picker-input {
        border: 1px solid ${tokens.colorBorder};
		border-radius: ${tokens.spacing.spacing50};
		padding: ${tokens.spacing.spacing50} ${tokens.spacing.spacing100};
    }
    .ant-picker-active-bar {
    	margin-left:  ${tokens.spacing.spacingNone};
		opacity: 1;
    }
`;

export const rangePickerPopupContainer = (
    disabled: boolean,
    tokens: EnigmaTokens
) => className`
    left: 0 !important;
	top: 40px !important;
	padding:  ${tokens.spacing.spacing50}  ${tokens.spacing.spacingNone};
	z-index: 1000 !important;
    .ant-picker-panel-container {
        box-shadow: none;
    }
    .ant-picker-panel {
        border-bottom-width:  ${tokens.spacing.spacingNone} !important;
    }
    .ant-picker-cell-range-hover-start::after{
        left: 0 !important;
    }
    .ant-picker-cell-in-range {
        pointer-events: ${disabled ? "none" : ""};
    }
`;

export const datePickerRow = (tokens: EnigmaTokens) => className`
	display: block;
	overflow: auto;
	min-height: 400px;
    margin-top: ${tokens.spacing.spacing150}
}`;

export const desktopPickerMainContainer = className`
	display: block;
	height: 340px;
	position: relative;
}`;

export const timePickerPopup = className`
    z-index: 9999; 
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.3);
`;
export const desktopTimePickerContainer = className`
    width: 90%;
	position: absolute;
	bottom: 90px;
	display: flex;   
    align-items: center; 
    gap: 100px
}`;

export const timePicker = (tokens: EnigmaTokens) => className`
  display:flex;
  align-items: center;
  gap: ${tokens.spacing.spacing100}
  
`;

// Child elements styles ---------
export const StyledChipGroup = styled.div`
    display: grid;
    gap: ${staticTokens.spacing.spacing200};
    grid-template-columns: 1fr 1fr;
`;

export const StyledDateRangeChipGroup = styled.div<{
    tokens: EnigmaTokens;
}>`
    display: flex;
    gap: ${({ tokens }) => tokens.spacing.spacing100};
    flex-wrap: wrap;
`;

export const StyledChipFilterWrapper = styled.div<{
    tokens: EnigmaTokens;
}>`
    flex: 1;
    padding: ${({ tokens }) => tokens.spacing.spacing300};
`;

export const StyledDateRangeChip = styled.div<{
    tokens: EnigmaTokens;
}>`
    flex: 1;
    padding: ${({ tokens }) => tokens.spacing.spacing300};
`;
export const StyledListFilterWrapper = styled.div`
    flex: 1;
`;

export const chipFilterItemClass = (tokens: EnigmaTokens) => className`
    && {
        justify-content: space-between;
        padding: ${tokens.spacing.spacing100};
        border-radius: ${tokens.radius.radiusMd};
    }
`;

export const listItemWrapperClass = className`
    && {
        list-style: none;
        margin: 0;
        padding: 0;
        max-height: 290px;
        overflow-y: auto;
    }
`;

export const listItemCheckboxClass = (tokens: EnigmaTokens) => className`
    && {
        display: flex;
        align-items: center;
        justify-content: start;
        padding: ${staticTokens.spacing.spacing150} ${staticTokens.spacing.spacing300};
        border-bottom: 1px solid ${tokens.color.border.default};
        .ant-checkbox+span {
            flex: 1;
            padding-right: 0;
        }
    }
`;
export const StyledListItem = styled.li<{
    active: boolean;
    disabled: boolean;
    tokens: EnigmaTokens;
}>`
    :hover {
        background-color: ${({ tokens }) => {
            return tokens.color.bg.surface.surfacePrimary;
        }};
    }
    ${({ active, disabled, tokens }) => {
        if (active) {
            return css`
                background-color: ${tokens.color.bg.surface.surfacePrimary};
            `;
        }
        if (disabled) {
            return css`
                background-color: ${tokens.color.bg.surface.surfaceDisabled};
                :hover {
                    background-color: ${tokens.color.bg.surface
                        .surfaceDisabled};
                }
            `;
        }
    }};
`;

export const StyledNoResultWrapper = styled.div<{
    tokens: EnigmaTokens;
}>`
    width: 100%;
    height: auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: calc(100% - 72px);
    text-align: center;
    padding: ${({ tokens }) => tokens.spacing.spacing200};
    gap: ${({ tokens }) => tokens.spacing.spacing150};
`;

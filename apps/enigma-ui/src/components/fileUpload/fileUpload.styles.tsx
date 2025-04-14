import styled from "@emotion/styled";
import { Upload, UploadFile } from "antd";
import { UploadFileStatus } from "antd/es/upload/interface";
import { css } from "@emotion/react";
import { ConsumerTokens } from "@type/tokens";
import { Text } from "@components/typography";
import { FileStatus } from "./fileUpload.types";

const { Dragger } = Upload;

const getFileStatusColor = (
    status: UploadFileStatus,
    tokens: ConsumerTokens
) => {
    switch (status) {
        case FileStatus.error:
            return css`
                background-color: ${tokens.color.bg.fill.fillDangerSubtle};
                border: 4px solid ${tokens.color.bg.fill.fillDangerSubtler};
                color: ${tokens.color.icon.iconDanger};
            `;
        case FileStatus.done:
            return css`
                background-color: ${tokens.color.bg.fill.fillSuccessSubtle};
                border: 4px solid ${tokens.color.bg.fill.fillSuccessSubtler};
                color: ${tokens.color.icon.iconSuccess};
            `;
        case FileStatus.uploading:
        default:
            return css`
                background-color: ${tokens.color.core.primarySubtle};
                border: 4px solid ${tokens.color.core.primarySubtler};
                color: ${tokens.color.core.primary};
            `;
    }
};

export const StyledFileUpload = styled(Dragger)<{
    tokens: ConsumerTokens;
    disabled?: boolean;
    multiple: boolean;
    fileList: UploadFile[];
}>`
    * {
        box-sizing: border-box;
    }
    .ant-upload-drag {
        border: 1px solid ${({ tokens }) => tokens.color.border.default};
        background: ${({ disabled, tokens }) =>
            disabled
                ? tokens.color.bg.surface.surfaceLayer3
                : tokens.color.bg.surface.default};
        margin-bottom: ${({ fileList }) =>
            fileList?.length > 0 ? "12px" : "0px"};
        padding: 7px;
        display: ${({ multiple, fileList }) =>
            multiple === false && fileList?.length === 1 ? "none" : "block"};
        .ant-upload-drag-container {
            display: flex;
            align-items: center;
            gap: 16px;
        }
    }
    .ant-upload-disabled .ant-upload-drag-container {
        & span {
            color: ${({ tokens }) => tokens.color.text.textDisabled};
        }
        & svg {
            color: ${({ tokens }) => tokens.color.icon.iconDisabled};
        }
    }
    .ant-upload-list {
        width: 100%;
    }

    .ant-upload-list-item-container {
        width: 100% !important; //This is to override css for other ListType file variants
        &:not(:last-child) {
            margin-bottom: 12px;
        }
        &:empty {
            display: none;
        }
    }
`;

export const StyledUploadIcon = styled.div<{
    tokens: ConsumerTokens;
    disabled?: boolean;
}>`
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background-color: ${({ tokens, disabled }) =>
        disabled
            ? tokens.color.icon.accent.accentGray1
            : tokens.color.core.primarySubtle};
    border: 4px solid
        ${({ tokens, disabled }) =>
            disabled
                ? tokens.color.icon.accent.accentGray2
                : tokens.color.core.primarySubtler};
    color: ${({ tokens, disabled }) =>
        disabled ? tokens.color.border.borderBold : tokens.color.core.primary};
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const StyledDeleteIcon = styled.div<{
    tokens: ConsumerTokens;
}>`
    width: 32px;
    height: 32px;
    position: absolute;
    top: 8px;
    right: 8px;
    cursor: pointer;
    flex-shrink: 0;

    display: flex;
    align-items: center;
    justify-content: center;
    color: ${({ tokens }) => tokens.color.text.textSecondary};

    svg {
        width: 20px;
        height: 20px;
    }
`;

export const StyledCustomRenderRoot = styled.div<{
    tokens: ConsumerTokens;
    isError: boolean;
}>`
    display: flex;
    align-items: center;
    position: relative;
    border: 1px solid ${({ tokens }) => tokens.color.border.default};
    padding: 12px 24px 12px 24px;
    border-radius: 8px;
    gap: 16px;

    &:not(:last-child) {
        margin-bottom: 12px;
    }
`;

export const StyledFullWidth = styled.div`
    width: calc(100% - 70px); // To compensate for icon preview width
`;

export const StyledImagePreview = styled.img<{
    isError: boolean;
    tokens: ConsumerTokens;
}>`
    width: 48px;
    height: 48px;
    border-radius: 8px;

    border: 4px solid
        ${({ isError, tokens }) =>
            isError
                ? tokens.color.icon.accent.accentRed2
                : tokens.color.icon.accent.accentGreen2};
`;

export const StyledIconPreview = styled.div<{
    tokens: ConsumerTokens;
    status?: UploadFileStatus;
}>`
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    ${({ status, tokens }) => getFileStatusColor(status!, tokens)}
    transition: all 0.3s ease;

    svg {
        border: 1px solid transparent;
        cursor: pointer;
    }
`;

export const StyledFileInfo = styled.div`
    display: flex;
    flex: 1;
    justify-content: space-between;
`;

export const StyledHelperText = styled.div<{
    tokens: ConsumerTokens;
}>`
    color: ${({ tokens }) => tokens.color.text.textSecondary};
    text-align: left;
    span {
        font-size: 14px;
        font-weight: 700;
        line-height: 150%;
        color: ${({ tokens }) => tokens.color.core.primary};
    }
    p {
        margin-top: 4px;
        margin-bottom: 0;
    }
`;

export const StyledFileName = styled.div<{
    tokens: ConsumerTokens;
}>`
    font-size: 14px;
    font-weight: 500;
    line-height: 150%;
    color: ${({ tokens }) => tokens.color.text.default};
    margin-bottom: 4px;

    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    &:hover {
        text-decoration: underline;
    }
`;

export const StyledCustomisedWidth = styled.div`
    width: 100%;
`;

export const StyledCursorPointer = styled.span`
    cursor: pointer;
`;
export const StyledFileSize = styled.div<{
    isFileUploading: boolean;
    tokens: ConsumerTokens;
}>`
    font-size: 14px;
    font-weight: 400;
    line-height: 150%;
    color: ${({ tokens }) => tokens.color.text.textSecondary};
    margin-bottom: ${({ isFileUploading }) => (isFileUploading ? "4px" : "0")};
`;
export const StyledFileError = styled.div<{
    tokens: ConsumerTokens;
}>`
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    color: ${({ tokens }) => tokens.color.text.textDanger};
    margin-bottom: 4px;

    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
`;

export const StyledFileSuccess = styled.div<{
    tokens: ConsumerTokens;
}>`
    font-size: 14px;
    font-weight: 700;
    line-height: 150%;
    color: ${({ tokens }) => tokens.color.text.textSuccess};
    margin-bottom: 4px;
`;

export const StyledAllUploads = styled(Text)<{
    tokens: ConsumerTokens;
}>`
    font-size: 14px;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    color: ${({ tokens }) => tokens.color.core.primary};
`;

export const StyledModalBody = styled.div<{
    isUploadEmpty: boolean;
}>`
    max-height: 50vh;
    overflow: auto;
    min-height: 270px;

    ${({ isUploadEmpty }) =>
        isUploadEmpty &&
        css`
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            gap: 8px;
        `}
`;

export const StyledEmptyIcon = styled.div<{
    tokens: ConsumerTokens;
}>`
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background-color: ${({ tokens }) => tokens.color.bg.surface.surfaceLayer3};
    border: 4px solid ${({ tokens }) => tokens.color.bg.surface.surfaceLayer2};
    color: ${({ tokens }) => tokens.color.Avatar.avatarTextOnBgFill};
    display: flex;
    align-items: center;
    justify-content: center;
`;

export const StyledEmptyText = styled.div`
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
`;

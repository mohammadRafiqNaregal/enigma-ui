import { UploadProps as AntdFileUploadProps } from "antd";
import { DraggerProps, UploadFile as AntdUploadFile } from "antd/es/upload";

export type UploadFile = AntdUploadFile;

export interface CustomItemRenderProps {
    file: UploadFile;
    remove?: () => void;
    uploadSuccessfulMessage?: string | React.ReactNode;
}

export type FileUploadProps = {
    /**
     * Provides additional instructions or information for the user.
     */
    helperText?: string | React.ReactNode;
    /**
     * Sets the maximum number of files displayed at once.
     */
    maxVisibleFiles?: number;
    /**
     * Message displayed when no files are uploaded.
     */
    emptyUploadErrorMessage?: string | React.ReactNode;
    /**
     * Custom title for file upload
     */
    title?: string | React.ReactNode;
    /**
     * Title for the modal that displays uploaded files.
     */
    modalTitle?: string | React.ReactNode;
    /**
     * Text for the button to view all uploaded files.
     */
    viewAllUploadsText?: string | React.ReactNode;
    /**
     * Message displayed on successful upload.
     */
    uploadSuccessfulMessage?: string | React.ReactNode;
} & DraggerProps &
    AntdFileUploadProps;

export enum FileStatus {
    uploading = "uploading",
    error = "error",
    done = "done",
}

export enum FileIconType {
    IMAGE = "IMAGE",
    VIDEO = "VIDEO",
    DOCUMENT = "DOCUMENT",
    UPLOAD = "UPLOAD",
}

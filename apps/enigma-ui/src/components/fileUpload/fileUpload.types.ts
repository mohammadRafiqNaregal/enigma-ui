import { UploadProps as AntdFileUploadProps } from "antd";
import { DraggerProps, UploadFile as AntdUploadFile } from "antd/es/upload";

export type UploadFile = AntdUploadFile;

export interface CustomItemRenderProps {
    file: UploadFile;
    remove?: () => void;
    uploadSuccessfulMessage?: string | React.ReactNode;
}

export type FileUploadProps = AntdFileUploadProps &
    DraggerProps & {
        /**
         * Provides additional instructions or information for the user.
         */
        helperText?: string;
        /**
         * Sets the maximum number of files displayed at once.
         */
        maxVisibleFiles?: number;
        /**
         * Sets the maximum number of files displayed at once.
         */
        emptyUploadErrorMessage?: string | React.ReactNode;
        /**
         * Message displayed when no files are uploaded.
         */
        title?: string | React.ReactNode;
        /**
         * Title for the modal that displays uploaded files.
         */
        modalTitle?: React.ReactNode;
        /**
         * Text for the button to view all uploaded files.
         */
        viewAllUploadsText?: string | React.ReactNode;
        /**
         * Message displayed on successful upload.
         */
        uploadSuccessfulMessage?: string | React.ReactNode;
    };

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

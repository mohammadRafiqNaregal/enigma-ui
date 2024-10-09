import React, { SVGProps } from "react";
import {
    FileDetailsOutlined,
    ImageOutlined,
    UploadCloudOutlined,
    VideoOutlined,
} from "@phonepe/enigma-ui-icons";
import { FileIconType } from "./fileUpload.types";

export const FileUploadIcon = (
    props: SVGProps<SVGSVGElement> & {
        fileIconType?: string;
    }
) => {
    const { fileIconType = FileIconType.UPLOAD, ...rest } = props;

    const getFileIcon = () => {
        switch (fileIconType) {
            case FileIconType.UPLOAD:
                return <UploadCloudOutlined role="uploadIcon" {...rest} />;

            case FileIconType.IMAGE:
                return <ImageOutlined role="imageIcon" {...rest} />;

            case FileIconType.VIDEO:
                return <VideoOutlined role="videoIcon" {...rest} />;

            case FileIconType.DOCUMENT:
                return <FileDetailsOutlined role="documentIcon" {...rest} />;

            default:
                return null;
        }
    };
    return getFileIcon();
};

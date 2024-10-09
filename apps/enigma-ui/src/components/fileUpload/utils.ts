import { UploadFile } from "antd/es/upload/interface";
import { FileIconType } from "./fileUpload.types";

export const getFileType = (fileName: string): string => {
    const imageExtensions = /\.(jpg|jpeg|png|gif|bmp|svg)$/i;
    const videoExtensions = /\.(mp4|avi|mov|wmv|mkv)$/i;
    const documentExtensions = /\.(csv|pdf|docx?|xlsx?|pptx?)$/i;

    if (imageExtensions.test(fileName)) {
        return FileIconType.IMAGE;
    } else if (videoExtensions.test(fileName)) {
        return FileIconType.VIDEO;
    } else if (documentExtensions.test(fileName)) {
        return FileIconType.DOCUMENT;
    } else {
        return "";
    }
};

export const formatFileSize = (bytes: number, decimalPoint = 2): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const dm = decimalPoint >= 0 ? decimalPoint : 2;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return (bytes / Math.pow(k, i)).toFixed(dm) + " " + sizes[i];
};

export const downloadFile = (fileName: string, dataUrl: string): void => {
    const a = document.createElement("a");
    a.href = dataUrl as string;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
};

export const onPreview = async (file: UploadFile): Promise<void> => {
    if (!file.originFileObj) {
        console.error("File object is undefined.");
        return;
    }

    const fileType = getFileType(file.name);
    const src =
        file.url ||
        (file.originFileObj instanceof Blob
            ? URL.createObjectURL(file.originFileObj)
            : undefined);

    if (fileType !== FileIconType.IMAGE) {
        const reader = new FileReader();

        reader.onload = (event) => {
            const dataUrl = event?.target?.result as string;
            downloadFile(file.name, dataUrl);
        };

        reader.readAsDataURL(file.originFileObj);
    } else {
        const image = new Image();
        image.src = src!;
        const imgWindow = window.open(src);
        imgWindow?.document.write(image.outerHTML);
    }
};

export const createFileObject = (uid, name, type, size) => {
    const file = new File([""], name, { type, lastModified: Date.now() });

    return {
        uid,
        name,
        url: `https://zos.alipayobjects.com/rmsportal/${name}`,
        thumbUrl: `https://zos.alipayobjects.com/rmsportal/${name}`,
        size,
        originFileObj: {
            lastModifiedDate: new Date(),
            uid,
            lastModified: file.lastModified,
            name: file.name,
            webkitRelativePath: "",
            size: file.size,
            type: file.type,
            arrayBuffer: jest.fn(() => Promise.resolve(new ArrayBuffer(0))), // Mock implementation
            slice: jest.fn(() => new Blob()), // Mock implementation
            stream: jest.fn(() => new ReadableStream<Uint8Array>({})), // Mock implementation
            text: jest.fn(() => Promise.resolve("")), // Mock implementation
        },
    };
};

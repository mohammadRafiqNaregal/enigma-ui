import React, {
    ReactNode,
    forwardRef,
    useCallback,
    useEffect,
    useState,
} from "react";
import { UploadRef } from "antd/es/upload/Upload";
import {
    TrashOutlined,
    ArrowNarrowRightOutlined,
    InboxOutlined,
} from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { ConsumerTokens } from "@type/tokens";
import { Progress } from "@components/progress";
import { Modal } from "@components/modal";
import { Text } from "@components/typography";
import {
    StyledDeleteIcon,
    StyledFileInfo,
    StyledFullWidth,
    StyledFileUpload,
    StyledHelperText,
    StyledIconPreview,
    StyledImagePreview,
    StyledCustomRenderRoot,
    StyledUploadIcon,
    StyledFileName,
    StyledFileError,
    StyledFileSuccess,
    StyledCustomisedWidth,
    StyledCursorPointer,
    StyledFileSize,
    StyledAllUploads,
    StyledModalBody,
    StyledEmptyText,
    StyledEmptyIcon,
} from "./fileUpload.styles";
import {
    CustomItemRenderProps,
    FileStatus,
    FileUploadProps,
    FileIconType,
    UploadFile,
} from "./fileUpload.types";
import { FileUploadIcon } from "./fileUploadIcon";
import { formatFileSize, getFileType, onPreview } from "./utils";
import { FILE_UPLOAD_MESSAGES } from "./constant";

const getFileIcon = (fileName: string): ReactNode => {
    const fileType = getFileType(fileName);
    return (
        <FileUploadIcon
            fileIconType={FileIconType[fileType] || FileIconType.UPLOAD}
        />
    );
};

const getImagePreviewMarkup = (
    file: UploadFile,
    tokens: ConsumerTokens
): ReactNode => {
    if (file.thumbUrl && file.status !== FileStatus.uploading) {
        return (
            <StyledImagePreview
                tokens={tokens}
                src={file.thumbUrl}
                alt={file.name}
                isError={file.status === FileStatus.error}
                onClick={() => onPreview(file)}
            />
        );
    }
    return (
        <StyledIconPreview
            onClick={() => onPreview(file)}
            tokens={tokens}
            status={file.status}
        >
            {getFileIcon(file.name)}
        </StyledIconPreview>
    );
};

const renderErrorFileStatus = (file: UploadFile, tokens: ConsumerTokens) => {
    if (file.error) {
        return (
            <StyledFileError tokens={tokens} title={file.response}>
                {file.response || FILE_UPLOAD_MESSAGES.UPLOAD_UNSUCCESSFUL}
            </StyledFileError>
        );
    }

    return null;
};
const renderSuccessfulFileStatus = (
    file: UploadFile,
    tokens: ConsumerTokens,
    uploadSuccessfulMessage: string | React.ReactNode
) => {
    if (file.status === FileStatus.done) {
        return (
            <StyledFileSuccess tokens={tokens}>
                {uploadSuccessfulMessage}
            </StyledFileSuccess>
        );
    }

    return null;
};

const renderDeleteFileIcon = (
    file: UploadFile,
    tokens: ConsumerTokens,
    remove
) => {
    if (file.status !== FileStatus.uploading) {
        return (
            <StyledDeleteIcon tokens={tokens} onClick={remove}>
                <TrashOutlined role="deleteIcon" />
            </StyledDeleteIcon>
        );
    }

    return null;
};

const renderFileSizeLabel = (file: UploadFile, tokens: ConsumerTokens) => {
    if (file.size) {
        return (
            <StyledFileSize
                isFileUploading={file.status === FileStatus.uploading}
                tokens={tokens}
            >
                {formatFileSize(file.size)}
            </StyledFileSize>
        );
    }

    return null;
};

const renderProgressBar = (file: UploadFile) => {
    if (file.status === FileStatus.uploading) {
        return (
            <Progress
                percent={Math.ceil(file.percent ?? 0)}
                strokeWidth={1}
                trailWidth={1}
            />
        );
    }

    return null;
};

const CustomItemRender: React.FC<CustomItemRenderProps> = ({
    file,
    remove,
    uploadSuccessfulMessage,
}) => {
    const tokens = useEnigmaToken();

    return (
        <StyledCustomRenderRoot
            tokens={tokens}
            isError={file.status === FileStatus.error}
        >
            {getImagePreviewMarkup(file, tokens)}
            <StyledFullWidth>
                <StyledFileInfo>
                    <StyledCustomisedWidth>
                        {renderErrorFileStatus(file, tokens)}
                        {renderSuccessfulFileStatus(
                            file,
                            tokens,
                            uploadSuccessfulMessage
                        )}
                        <StyledFileName tokens={tokens}>
                            <StyledCursorPointer
                                onClick={() => onPreview(file)}
                            >
                                {file.name}
                            </StyledCursorPointer>
                        </StyledFileName>
                        {renderFileSizeLabel(file, tokens)}
                    </StyledCustomisedWidth>

                    {renderDeleteFileIcon(file, tokens, remove)}
                </StyledFileInfo>
                {renderProgressBar(file)}
            </StyledFullWidth>
        </StyledCustomRenderRoot>
    );
};

export const FileUpload = forwardRef<UploadRef, FileUploadProps>(
    (
        {
            disabled,
            helperText,
            maxVisibleFiles = 3,
            emptyUploadErrorMessage = null,
            title = null,
            defaultFileList = [],
            multiple = false,
            children,
            onChange,
            modalTitle = null,
            viewAllUploadsText = null,
            uploadSuccessfulMessage = FILE_UPLOAD_MESSAGES.UPLOAD_SUCCESSFUL,
            ...rest
        },
        ref
    ) => {
        const tokens = useEnigmaToken();

        const [isModalOpen, setIsModalOpen] = useState(false);
        const [uploadedFileList, setUploadedFileList] =
            useState(defaultFileList);

        useEffect(() => {
            if (!defaultFileList.length) {
                return;
            }
            setUploadedFileList(defaultFileList);
        }, [defaultFileList]);

        const removeFile = useCallback(
            (file) => {
                const index = uploadedFileList.indexOf(file);
                const newFileList = uploadedFileList.slice();
                newFileList.splice(index, 1);
                setUploadedFileList(newFileList);
            },
            [uploadedFileList]
        );

        const handleChange: FileUploadProps["onChange"] = (info) => {
            setUploadedFileList(info.fileList);
            onChange?.(info);
        };

        // Memoizing the itemRender function
        const itemRender = useCallback(
            (originNode, file, fileList, { remove }) => {
                const currentFileIndex = fileList.findIndex(
                    (cur) => cur.uid === file.uid
                );

                if (currentFileIndex >= maxVisibleFiles) {
                    return null;
                }
                return (
                    <CustomItemRender
                        file={file}
                        remove={remove}
                        uploadSuccessfulMessage={uploadSuccessfulMessage}
                    />
                );
            },
            [maxVisibleFiles]
        );

        const uploadProps = {
            fileList: uploadedFileList,
            multiple: multiple,

            onRemove: removeFile,
            ...rest,
        };

        return (
            <>
                <StyledFileUpload
                    ref={ref}
                    tokens={tokens}
                    disabled={disabled}
                    listType="picture"
                    {...uploadProps}
                    onChange={handleChange}
                    itemRender={itemRender}
                >
                    {children || (
                        <>
                            <StyledUploadIcon
                                tokens={tokens}
                                disabled={disabled}
                            >
                                <FileUploadIcon />
                            </StyledUploadIcon>
                            <StyledHelperText tokens={tokens}>
                                {title || (
                                    <>
                                        Click to upload{" "}
                                        <span>or drag and drop</span>
                                    </>
                                )}

                                {helperText && <p>{helperText}</p>}
                            </StyledHelperText>
                        </>
                    )}
                </StyledFileUpload>
                {uploadedFileList.length > maxVisibleFiles ? (
                    <StyledAllUploads
                        tokens={tokens}
                        onClick={() => setIsModalOpen(true)}
                    >
                        {viewAllUploadsText || (
                            <>
                                View all uploads
                                <ArrowNarrowRightOutlined role="viewAllIcon" />
                            </>
                        )}
                    </StyledAllUploads>
                ) : null}
                <Modal
                    open={isModalOpen}
                    onCancel={() => setIsModalOpen(false)}
                    footer={null}
                    title={
                        modalTitle || (
                            <Text>Uploaded ({uploadedFileList?.length})</Text>
                        )
                    }
                >
                    <StyledModalBody isUploadEmpty={!uploadedFileList.length}>
                        {uploadedFileList.map((cur) => {
                            return (
                                <CustomItemRender
                                    key={cur.uid}
                                    file={cur}
                                    uploadSuccessfulMessage={
                                        uploadSuccessfulMessage
                                    }
                                    remove={() => removeFile(cur)}
                                />
                            );
                        })}
                        {!uploadedFileList.length
                            ? emptyUploadErrorMessage || (
                                  <>
                                      <StyledEmptyIcon tokens={tokens}>
                                          <InboxOutlined />
                                      </StyledEmptyIcon>
                                      <StyledEmptyText>
                                          No uploads yet!
                                      </StyledEmptyText>
                                  </>
                              )
                            : null}
                    </StyledModalBody>
                </Modal>
            </>
        );
    }
);

FileUpload.displayName = "FileUpload";

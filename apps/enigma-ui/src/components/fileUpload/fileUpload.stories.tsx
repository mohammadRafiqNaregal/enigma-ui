import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
    UploadCloudOutlined,
    ArrowNarrowRightOutlined,
} from "@phonepe/enigma-ui-icons";
import type { GetProp } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "@components/button";
import { Toast } from "@components/toast";
import { FileUpload, LIST_IGNORE, UploadFile, FileUploadProps } from "./index";

type FileType = Parameters<GetProp<FileUploadProps, "beforeUpload">>[0];

const meta: Meta<typeof FileUpload> = {
    title: "FileUpload",
    component: FileUpload,
};

export default meta;
type Story = StoryObj<typeof FileUpload>;

// Default story with no uploaded files
const DefaultFileUpload = (props) => {
    const [fileList, setFileList] = useState<UploadFile[]>([]);

    const handleChange = (info: { fileList: UploadFile[] }) => {
        setFileList(info.fileList);
    };

    return (
        <FileUpload
            onChange={handleChange}
            defaultFileList={fileList}
            maxVisibleFiles={3}
            multiple={true}
            {...props}
        />
    );
};

// FileUpload story with a successful file upload and custom Successful message
const SuccessfulUploadFileUpload = (props) => {
    const [fileList, setFileList] = useState<UploadFile[]>([
        {
            uid: "1",
            name: "file1.jpg",
            status: "done",
            url: "https://via.placeholder.com/150",
            thumbUrl: "https://via.placeholder.com/150",
        },
    ]);

    const handleChange = (info: { fileList: UploadFile[] }) => {
        setFileList(info.fileList);
    };

    return (
        <FileUpload
            onChange={handleChange}
            defaultFileList={fileList}
            maxVisibleFiles={3}
            multiple={true}
            {...props}
        />
    );
};

// FileUpload story simulating an error during upload
const ErrorUploadFileUpload = (props) => {
    const [fileList, setFileList] = useState<UploadFile[]>([
        {
            uid: "1",
            name: "file2.jpg",
            status: "error",
            error: true,
            response: "Upload failed!",
        },
    ]);

    const handleChange = (info: { fileList: UploadFile[] }) => {
        setFileList(info.fileList);
    };

    return (
        <FileUpload
            onChange={handleChange}
            defaultFileList={fileList}
            multiple={true}
            {...props}
        />
    );
};

// FileUpload story with multiple uploaded files
const MultipleFilesFileUpload = (props) => {
    const [fileList, setFileList] = useState<UploadFile[]>([
        {
            uid: "01",
            name: "abc.png",
            status: "uploading",
            url: "http://www.baidu.com/abc.png",
            percent: 33,
        },
        {
            uid: "02",
            name: "xyz.png",
            status: "error",
            error: true,
            url: "http://www.baidu.com/xyz.png",
            percent: 50,
        },
        {
            uid: "3",
            name: "file3.jpg",
            status: "done",
            url: "https://via.placeholder.com/150",
            thumbUrl: "https://via.placeholder.com/150",
        },
    ]);

    const handleChange = (info: { fileList: UploadFile[] }) => {
        setFileList(info.fileList);
    };

    return (
        <FileUpload
            onChange={handleChange}
            defaultFileList={fileList}
            uploadSuccessfulMessage="Upload successful"
            multiple={true}
            {...props}
        />
    );
};
export const Playground: Story = {
    args: {
        title: "Click or drag file to this area to upload",
        helperText: "Support for a single or bulk upload",
        multiple: true,
        disabled: false,
        uploadSuccessfulMessage: "File uploaded successfully",
        maxVisibleFiles: 3,
        emptyUploadErrorMessage: "No files uploaded!",
        children: <div>Hello World</div>,
        modalTitle: `Uploaded files`,
        viewAllUploadsText: "View all coupons",
        beforeUpload: () => {
            return false;
        },
        onChange: (info) => {
            console.log(info);
        },
        defaultFileList: [],
    },
    render: (args) => (
        <ThemeProvider>
            <DefaultFileUpload {...args} />
        </ThemeProvider>
    ),
};
export const Example: Story = {
    render: () => (
        <ThemeProvider>
            <FileUpload
                listType="picture"
                beforeUpload={() => {
                    return false;
                }}
                multiple={true}
                defaultFileList={[
                    {
                        uid: "01",
                        name: "abc.png",
                        status: "uploading",
                        url: "http://www.baidu.com/abc.png",
                        percent: 33,
                    },
                    {
                        uid: "02",
                        name: "xyz.png",
                        status: "error",
                        url: "http://www.baidu.com/xyz.png",
                        percent: 50,
                    },
                    {
                        uid: "03",
                        name: "sample.png",
                        status: "done",
                        url: "http://www.baidu.com/sample.png",
                        percent: 2,
                    },
                    {
                        uid: "04",
                        name: "def.png",
                        status: "uploading",
                        url: "http://www.baidu.com/def.png",
                        percent: 100,
                    },
                ]}
            ></FileUpload>
        </ThemeProvider>
    ),
};

export const UploadWithAction: Story = {
    render: () => (
        <ThemeProvider>
            <FileUpload
                viewAllUploadsText={
                    <>
                        View all coupons
                        <ArrowNarrowRightOutlined />
                    </>
                }
                multiple={true}
            ></FileUpload>
        </ThemeProvider>
    ),
};

export const ManualFileUpload: Story = {
    render: () => {
        const [fileList, setFileList] = useState<UploadFile[]>([]);
        const [uploading, setUploading] = useState(false);

        const handleUpload = () => {
            const formData = new FormData();
            fileList.forEach((file) => {
                formData.append("files[]", file as FileType);
            });
            setUploading(true);

            fetch("https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload", {
                method: "POST",
                body: formData,
            })
                .then((res) => res.json())
                .then(() => {
                    setFileList([]);
                    Toast.success({
                        content: "Files uploaded successfully!",
                    });
                })
                .catch(() => {
                    Toast.error({
                        content: "Upload failed!",
                    });
                })
                .finally(() => {
                    setUploading(false);
                });
        };

        const uploadProps = {
            onChange: async (data) => {
                setFileList(data.fileList);
            },

            beforeUpload: () => {
                return false;
            },
            defaultFileList: fileList,
            uploadSuccessfulMessage: "Upload successful",
            multiple: true,
            modalTitle: <div>{`Uploaded Coupons (${fileList?.length})`}</div>,
        };

        return (
            <>
                <FileUpload {...uploadProps}>
                    <Button icon={<UploadCloudOutlined />}>Select File</Button>
                </FileUpload>
                <Button
                    type="primary"
                    onClick={handleUpload}
                    disabled={fileList.length === 0}
                    loading={uploading}
                    style={{ marginTop: 16 }}
                >
                    {uploading ? "Uploading" : "Start Upload"}
                </Button>
            </>
        );
    },
};

export const AllowOnlyImages: Story = {
    render: () => (
        <ThemeProvider>
            <FileUpload
                multiple
                accept="image/*"
                beforeUpload={(file) => {
                    const isPNG = file.type === "image/png";
                    if (!isPNG) {
                        Toast.error({
                            content: `${file.name} is not a png file`,
                        });
                    }
                    return isPNG || LIST_IGNORE;
                }}
                helperText="Only Images allowed (max. 800x400px)"
            ></FileUpload>
        </ThemeProvider>
    ),
};

export const SuccessfulUpload: Story = {
    render: () => (
        <ThemeProvider>
            <SuccessfulUploadFileUpload
                uploadSuccessfulMessage="File uploaded successfully"
                multiple={true}
            />
        </ThemeProvider>
    ),
};

export const ErrorUpload: Story = {
    render: () => <ErrorUploadFileUpload />,
};
export const SingleFileUpload: Story = {
    render: () => (
        <ThemeProvider>
            <FileUpload
                beforeUpload={() => {
                    return false;
                }}
                maxCount={1}
                multiple={false}
                action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
            >
                <div>Click to upload or drag and drop</div>
            </FileUpload>
        </ThemeProvider>
    ),
};
export const MultipleFilesUpload: Story = {
    render: () => (
        <ThemeProvider>
            <MultipleFilesFileUpload />
        </ThemeProvider>
    ),
};

export const DisabledFileUpload: Story = {
    render: () => (
        <ThemeProvider>
            <FileUpload disabled></FileUpload>
        </ThemeProvider>
    ),
};

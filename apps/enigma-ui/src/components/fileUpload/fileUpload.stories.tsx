import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "@providers/themeProvider";
import { FileUpload, LIST_IGNORE, UploadFile } from "./index";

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
            uploadSuccessfulMessage="Upload Successful"
            multiple={true}
            {...props}
        />
    );
};

export const PlayGround: Story = {
    parameters: {
        docs: {
            description: {
                story: "Hook function which will be executed before uploading. Uploading will be stopped with false.",
            },
        },
    },
    render: (args) => (
        <ThemeProvider>
            <FileUpload
                listType="picture"
                beforeUpload={() => {
                    return false;
                }}
                multiple={true}
                helperText="Custom message: Upload any file"
                {...args}
            ></FileUpload>
        </ThemeProvider>
    ),
};

export const UploadWithAction: Story = {
    render: (args) => (
        <ThemeProvider>
            <FileUpload
                modalTitle={
                    <div>{`Uploaded Coupons (${args.defaultFileList?.length})`}</div>
                }
                viewAllUploadsText="View all coupons"
                multiple={true}
                {...args}
            ></FileUpload>
        </ThemeProvider>
    ),
};

export const DisabledFileUpload: Story = {
    argTypes: {
        disabled: {
            control: {
                type: "boolean",
            },
        },
    },
    args: {
        disabled: true,
    },
    render: (args) => (
        <ThemeProvider>
            <FileUpload {...args}></FileUpload>
        </ThemeProvider>
    ),
};

export const AllowOnlyImages: Story = {
    argTypes: {
        accept: {
            control: {
                type: "text",
            },
        },
    },
    args: {
        accept: "image/*",
        beforeUpload: (file) => {
            const isPNG = file.type === "image/png";
            if (!isPNG) {
                console.error(`${file.name} is not a png file`);
            }
            return isPNG || LIST_IGNORE;
        },
    },
    render: (args) => (
        <ThemeProvider>
            <FileUpload
                multiple
                helperText="Only Images allowed (max. 800x400px)"
                {...args}
            ></FileUpload>
        </ThemeProvider>
    ),
};

export const Example: Story = {
    args: {
        title: "Click or drag file to this area to upload",
        helperText: "Support for a single or bulk upload",
        multiple: true,
        disabled: false,
        uploadSuccessfulMessage: "File Uploaded Successfully",
        maxVisibleFiles: 3,
        emptyUploadErrorMessage: "No files uploaded!",
        children: <div>Hello World</div>,
        modalTitle: `Uploaded Files`,
        viewAllUploadsText: "View all coupons",
        defaultFileList: [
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
        ],
    },
    render: (args) => (
        <ThemeProvider>
            <DefaultFileUpload {...args} />
        </ThemeProvider>
    ),
};

export const SuccessfulUpload: Story = {
    args: {
        uploadSuccessfulMessage: "File Uploaded Successfully",
        multiple: true,
    },
    render: (args) => (
        <ThemeProvider>
            <SuccessfulUploadFileUpload {...args} />
        </ThemeProvider>
    ),
};

export const ErrorUpload: Story = {
    render: (args) => <ErrorUploadFileUpload {...args} />,
};

export const MultipleFilesUpload: Story = {
    render: (args) => (
        <ThemeProvider>
            <MultipleFilesFileUpload {...args} />
        </ThemeProvider>
    ),
};

export const SingleFileUpload: Story = {
    render: (args) => (
        <ThemeProvider>
            <FileUpload
                beforeUpload={() => {
                    return false;
                }}
                maxCount={1}
                multiple={false}
                action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
                {...args}
            >
                <div>Click to upload or drag and drop</div>
            </FileUpload>
        </ThemeProvider>
    ),
};

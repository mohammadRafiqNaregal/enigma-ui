import React from "react";
import {
    render,
    fireEvent,
    screen,
    waitFor,
    cleanup,
    within,
} from "@testing-library/react";
import { FileUpload } from "../fileUpload";
import { createFileObject, formatFileSize } from "../utils";

const file = createFileObject("-1", "yyy.png", "image/png", 1024);

const mockFileList = [
    createFileObject("01", "yyy.png", "image/png", 1024),
    createFileObject("02", "sample.mp4", "video/mp4", 6739362),
    createFileObject("03", "xyz.pdf", "application/pdf", 17668289),
    createFileObject("04", "abc.txt", "text/plain", 1024),
];

describe("FileUpload", () => {
    it("renders FileUpload component with default props", () => {
        const { container: wrapper } = render(
            <FileUpload listType="picture" />
        );
        expect(screen.getByText(/Click to upload/i)).toBeInTheDocument();

        // This following case is to check whether antD has the respective class in DOM or not
        expect(wrapper.querySelectorAll(".ant-upload-drag")).toHaveLength(1);
    });

    it("renders FileUpload component with custom children", () => {
        render(<FileUpload listType="text">Custom Upload</FileUpload>);
        expect(screen.getByText(/Custom Upload/i)).toBeInTheDocument();
    });

    it("renders error message when upload fails", async () => {
        const { container: wrapper } = render(<FileUpload />);
        fireEvent.change(wrapper.querySelector("input")!, {
            target: { files: [{ file }] },
        });

        await waitFor(() =>
            expect(screen.getByText(/Upload Unsuccessful/i)).toBeInTheDocument()
        );
    });

    it("disables file upload when disabled prop is true", () => {
        const { container: wrapper } = render(
            <FileUpload disabled listType="text" />
        );
        expect(wrapper.querySelector("input")!).toBeDisabled();
        // This following case is to check whether antD has the respective class in DOM or not
        expect(
            wrapper.querySelectorAll(
                ".ant-upload-disabled .ant-upload-drag-container"
            )
        ).toHaveLength(1);
    });

    it("renders progress bar while uploading", async () => {
        const { container: wrapper } = render(<FileUpload />);
        fireEvent.change(wrapper.querySelector("input")!, {
            target: { files: [{ file }] },
        });

        await waitFor(() =>
            expect(
                wrapper.querySelector('[role="progressbar"]')
            ).toBeInTheDocument()
        );
    });

    it("renders file icon based on file type", async () => {
        const { container: wrapper } = render(<FileUpload />);
        fireEvent.change(wrapper.querySelector("input")!, {
            target: { files: [...mockFileList] },
        });

        await waitFor(() =>
            expect(screen.getByRole("imageIcon")).toBeInTheDocument()
        );

        await waitFor(() =>
            expect(screen.getByRole("videoIcon")).toBeInTheDocument()
        );

        await waitFor(() =>
            expect(screen.getByRole("documentIcon")).toBeInTheDocument()
        );

        await waitFor(() =>
            expect(screen.getByRole("uploadIcon")).toBeInTheDocument()
        );
    }, 20000);

    it("renders image preview based on file type", async () => {
        const { getByAltText } = render(
            <FileUpload defaultFileList={[...mockFileList]} />
        );

        const imageElement = getByAltText(file.name);
        await waitFor(() => expect(imageElement).toBeInTheDocument());
    });

    it("should render file name", async () => {
        render(<FileUpload defaultFileList={[...mockFileList]} />);

        const fileName = screen.getByText(file.name);
        await waitFor(() => {
            expect(fileName).toBeInTheDocument();
        });
    });

    it("should render file size", async () => {
        const expectedSize = formatFileSize(file.size);

        const { container: wrapper } = render(
            <FileUpload
                beforeUpload={() => {
                    return false;
                }}
            />
        );
        fireEvent.change(wrapper.querySelector("input")!, {
            target: { files: [file] },
        });

        await waitFor(() => {
            expect(screen.getByText(expectedSize)).toBeInTheDocument();
        });
    }, 7000);

    it("should render delete icon", async () => {
        const { container: wrapper } = render(
            <FileUpload
                beforeUpload={() => {
                    return false;
                }}
            />
        );
        fireEvent.change(wrapper.querySelector("input")!, {
            target: { files: [file] },
        });

        await waitFor(() => {
            expect(screen.getByRole("deleteIcon")).toBeInTheDocument();
        });
    }, 7000);

    it("should trigger onRemove on clicking delete icon", async () => {
        const mockRemove = jest.fn(() => false);
        const { container: wrapper } = render(
            <FileUpload
                beforeUpload={() => {
                    return false;
                }}
                onRemove={mockRemove}
            />
        );
        fireEvent.change(wrapper.querySelector("input")!, {
            target: { files: [file] },
        });

        await waitFor(() => {
            const deleteElement = screen.getByRole("deleteIcon");
            fireEvent.click(deleteElement);
            expect(mockRemove).toHaveBeenCalled();
        });
    }, 7000);

    it("removes a file when the delete icon is clicked", () => {
        render(<FileUpload defaultFileList={[...mockFileList]} />);

        // Check that both files are initially rendered
        expect(screen.getByText("yyy.png")).toBeInTheDocument();
        expect(screen.getByText("sample.mp4")).toBeInTheDocument();

        // Click the delete icon for the first file
        const deleteIcon = screen.getAllByRole("deleteIcon")[0]; // Get the first delete icon
        fireEvent.click(deleteIcon);

        // Check that the first file has been removed
        expect(screen.queryByText("yyy.png")).not.toBeInTheDocument();
        // Check that the second file is still rendered
        expect(screen.getByText("sample.mp4")).toBeInTheDocument();
    });

    it('opens modal when "View all uploads" is clicked and displays all uploaded files', () => {
        const maxVisibleFiles = 2;

        render(
            <FileUpload
                defaultFileList={mockFileList}
                maxVisibleFiles={maxVisibleFiles}
            />
        );

        // Check that the "View all uploads" button is rendered
        expect(screen.getByText("View all uploads")).toBeInTheDocument();

        // Click the "View all uploads" button
        fireEvent.click(screen.getByText("View all uploads"));

        // Check that the modal is now open and displays the correct title
        expect(
            screen.getByText(`Uploaded (${mockFileList.length})`)
        ).toBeInTheDocument();

        // Check that all uploaded files are displayed in the modal
        const modal = screen.getByRole("dialog");
        mockFileList.forEach((file) => {
            expect(within(modal).getByText(file.name)).toBeInTheDocument();
        });
    });

    it("supports drag and drop functionality", async () => {
        const { container: wrapper } = render(<FileUpload />);

        const uploadArea = wrapper.querySelector(".ant-upload-drag-container");
        // Check if uploadArea is not null before proceeding
        if (uploadArea) {
            fireEvent.dragOver(uploadArea);

            fireEvent.drop(uploadArea, {
                dataTransfer: {
                    files: [file],
                },
            });

            await waitFor(() => {
                const fileName = screen.getByText(file.name);
                expect(fileName).toBeInTheDocument();
            });
        } else {
            throw new Error("Upload area not found");
        }
    }, 7000);

    afterEach(cleanup);
});

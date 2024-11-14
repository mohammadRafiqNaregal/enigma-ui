import React from "react";
import { render } from "@testing-library/react";
import { FileUploadIcon } from "../fileUploadIcon";
import { FileIconType } from "../fileUpload.types";

// Mocking the imported icons
jest.mock("@phonepe/enigma-ui-icons", () => ({
    FileDetailsOutlined: (props) => <div role="documentIcon" {...props} />,
    ImageOutlined: (props) => <div role="imageIcon" {...props} />,
    UploadCloudOutlined: (props) => <div role="uploadIcon" {...props} />,
    VideoOutlined: (props) => <div role="videoIcon" {...props} />,
}));

describe("FileUploadIcon", () => {
    test("renders UploadCloudOutlined by default", () => {
        const { getByRole } = render(<FileUploadIcon />);
        expect(getByRole("uploadIcon")).toBeInTheDocument();
    });

    test("renders ImageOutlined when fileIconType is IMAGE", () => {
        const { getByRole } = render(
            <FileUploadIcon fileIconType={FileIconType.IMAGE} />
        );
        expect(getByRole("imageIcon")).toBeInTheDocument();
    });

    test("renders VideoOutlined when fileIconType is VIDEO", () => {
        const { getByRole } = render(
            <FileUploadIcon fileIconType={FileIconType.VIDEO} />
        );
        expect(getByRole("videoIcon")).toBeInTheDocument();
    });

    test("renders FileDetailsOutlined when fileIconType is DOCUMENT", () => {
        const { getByRole } = render(
            <FileUploadIcon fileIconType={FileIconType.DOCUMENT} />
        );
        expect(getByRole("documentIcon")).toBeInTheDocument();
    });

    test("renders null when an unknown fileIconType is provided", () => {
        const { container } = render(<FileUploadIcon fileIconType="unknown" />);
        expect(container.firstChild).toBeNull();
    });

    test("passes additional props to the icon", () => {
        const { getByRole } = render(
            <FileUploadIcon
                fileIconType={FileIconType.IMAGE}
                data-testid="image-icon"
            />
        );
        const icon = getByRole("imageIcon");
        expect(icon).toHaveAttribute("data-testid", "image-icon");
    });
});

import {
    getFileType,
    formatFileSize,
    downloadFile,
    onPreview,
    createFileObject,
} from "../utils";

const file = createFileObject("-1", "yyy.png", "image/png", 1024);

describe("getFileType function", () => {
    const testCases = [
        { input: "image.jpg", expected: "IMAGE" },
        { input: "photo.png", expected: "IMAGE" },
        { input: "video.mp4", expected: "VIDEO" },
        { input: "movie.mov", expected: "VIDEO" },
        { input: "document.docx", expected: "DOCUMENT" },
        { input: "spreadsheet.xlsx", expected: "DOCUMENT" },
        { input: "file.txt", expected: "" },
        { input: "data.fig", expected: "" },
    ];

    testCases.forEach(({ input, expected }) => {
        it(`returns '${expected}' for '${input}'`, () => {
            expect(getFileType(input)).toBe(expected);
        });
    });
});

describe("formatFileSize function", () => {
    it("returns formatted file size with default decimal point", () => {
        expect(formatFileSize(1024)).toBe("1.00 KB");
        expect(formatFileSize(1024 * 1024)).toBe("1.00 MB");
        expect(formatFileSize(1024 * 1024 * 1024)).toBe("1.00 GB");
    });

    it("returns formatted file size with custom decimal point", () => {
        expect(formatFileSize(1024, 0)).toBe("1 KB");
        expect(formatFileSize(1024 * 1024, 1)).toBe("1.0 MB");
        expect(formatFileSize(1024 * 1024 * 1024, 3)).toBe("1.000 GB");
    });

    it("returns '0 Bytes' for zero file size", () => {
        expect(formatFileSize(0)).toBe("0 Bytes");
    });
});

describe("downloadFile function", () => {
    it("downloads the file with correct file name", () => {
        const fileName = "test.txt";
        const dataUrl = "data:text/plain;base64,SGVsbG8sIFdvcmxkIQ==";
        const createElementSpy = jest.spyOn(document, "createElement");
        const anchorElement = document.createElement("a") as HTMLAnchorElement;

        createElementSpy.mockReturnValue(anchorElement);

        downloadFile(fileName, dataUrl);

        expect(createElementSpy).toHaveBeenCalledWith("a");
        expect(anchorElement.href).toBe(dataUrl);
        expect(anchorElement.download).toBe(fileName);
    });
});

describe("onPreview function", () => {
    // jsdom not support `createObjectURL` yet. Let's handle this.
    const originCreateObjectURL = window.URL.createObjectURL;
    window.URL.createObjectURL = jest.fn(() => "");
    const open = jest.spyOn(window, "open").mockImplementation(() => null);

    it("should open a new window for image file", () => {
        const imageSpy = jest.spyOn(global, "Image");
        const previewFunc = jest.fn(onPreview);
        previewFunc(file);

        expect(imageSpy).toHaveBeenCalled();
        expect(open).toHaveBeenCalled();
    });

    it("should handle file object being undefined", async () => {
        const file = {
            name: "test.txt",
            uid: "02",
        };
        const consoleErrorSpy = jest
            .spyOn(console, "error")
            .mockImplementation(() => {});
        const downloadFunc = jest.fn(downloadFile);
        await onPreview(file);
        expect(consoleErrorSpy).toHaveBeenCalledWith(
            "File object is undefined."
        );
        expect(downloadFunc).not.toHaveBeenCalled();
    });

    afterAll(() => {
        window.URL.createObjectURL = originCreateObjectURL;
        open.mockRestore();
    });
});

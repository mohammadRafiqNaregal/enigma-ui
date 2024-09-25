import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { Chip } from "../index";

describe("Chip", () => {
    const customSuffix = "custom-close-icon";
    afterEach(cleanup);

    it("renders correctly", () => {
        const { getByText } = render(<Chip>Test</Chip>);
        expect(getByText("Test")).toBeInTheDocument();
    });

    it("renders different sizes without crashing", () => {
        render(<Chip size={"small"}>Test</Chip>);
        render(<Chip size={"medium"}>Test</Chip>);
    });

    it("renders disabled chip", () => {
        render(<Chip disabled>Test</Chip>);
    });

    it("calls onSuffixClick when close icon is clicked", () => {
        const onSuffixClick = jest.fn();
        const { container } = render(
            <Chip suffix onSuffixClick={onSuffixClick}>
                Test
            </Chip>
        );
        const element = container.getElementsByTagName("svg")[0];
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onSuffixClick).toHaveBeenCalled();
    });

    it("renders custom close icon", () => {
        const { getByTestId } = render(
            <Chip suffix={<div data-testid={customSuffix}>X</div>}>Test</Chip>
        );
        expect(getByTestId(customSuffix)).toBeInTheDocument();
    });

    it("renders prefix icon", () => {
        const { getByTestId } = render(
            <Chip prefix={<div data-testid="icon">icon</div>}>Test</Chip>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
    });

    it("renders prefix icon with default suffix", () => {
        const { getByTestId } = render(
            <Chip prefix={<div data-testid="icon">icon</div>} suffix>
                Test
            </Chip>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
    });

    it("renders prefix icon with custom suffix", () => {
        const onSuffixClick = jest.fn();
        const { getByTestId } = render(
            <Chip
                prefix={<div data-testid="icon">icon</div>}
                suffix={<div data-testid={customSuffix}>close icon</div>}
                onSuffixClick={onSuffixClick}
            >
                Test
            </Chip>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
        expect(getByTestId(customSuffix)).toBeInTheDocument();
    });

    it("suffix callback triggers with prefix icon and default suffix", () => {
        const onSuffixClick = jest.fn();
        const { container, getByTestId } = render(
            <Chip
                prefix={<div data-testid="icon">icon</div>}
                suffix
                onSuffixClick={onSuffixClick}
            >
                Test
            </Chip>
        );
        expect(getByTestId("icon")).toBeInTheDocument();
        const element = container.getElementsByTagName("svg")[0];
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onSuffixClick).toHaveBeenCalled();
    });

    it("chip onClick triggered with suffix", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip onClick={onClick} data-testid="chip" suffix>
                Test
            </Chip>
        );

        const element = getByTestId("chip");
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClick).toHaveBeenCalled();
    });

    it("neither onClick or onSuffixClick triggered when disabled is true", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip onClick={onClick} data-testid="chip" suffix disabled={true}>
                Test
            </Chip>
        );

        const element = getByTestId("chip");
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClick).not.toHaveBeenCalled();
    });

    it("chip moves to selected state", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip onClick={onClick} data-testid="chip">
                Test
            </Chip>
        );

        const element = getByTestId("chip");
        expect(element).toBeInTheDocument();
        fireEvent.click(element);
        expect(onClick).toHaveBeenCalled();
    });

    it("renders & state changes on group of chips", () => {
        const onChange = jest.fn();

        const options = [
            { "label": "Apple", "value": "Apple", "data-testid": "appleChip" },
            { label: "Pear", value: "Pear" },
            { label: "Orange", value: "Orange" },
        ];

        const { getByTestId } = render(
            <Chip.Group
                options={options}
                onChange={onChange}
                data-testid="chipGroup"
            />
        );

        const chipGroup = getByTestId("chipGroup");
        expect(chipGroup).toBeInTheDocument();

        const appleChip = getByTestId("appleChip");
        expect(appleChip).toBeInTheDocument();
        fireEvent.click(appleChip);
        expect(JSON.stringify(onChange.mock.calls[0][1])).toBe(
            JSON.stringify(["Apple"])
        );

        fireEvent.click(appleChip);
        expect(JSON.stringify(onChange.mock.calls[1][1])).toBe(
            JSON.stringify([])
        );
    });

    it("renders & state changes on group of chips with multiple: false", () => {
        const onChange = jest.fn();

        const options = [
            { "label": "Apple", "value": "Apple", "data-testid": "appleChip" },
            { "label": "Pear", "value": "Pear", "data-testid": "pearChip" },
            { label: "Orange", value: "Orange" },
        ];

        const { getByTestId } = render(
            <Chip.Group
                options={options}
                onChange={onChange}
                data-testid="chipGroupSingleSelection"
                multiple={false}
            />
        );

        const chipGroup = getByTestId("chipGroupSingleSelection");
        expect(chipGroup).toBeInTheDocument();

        const appleChip = getByTestId("appleChip");
        fireEvent.click(appleChip);
        expect(JSON.stringify(onChange.mock.calls[0][1])).toBe(
            JSON.stringify(["Apple"])
        );

        const pearChip = getByTestId("pearChip");
        fireEvent.click(pearChip);
        expect(JSON.stringify(onChange.mock.calls[1][1])).toBe(
            JSON.stringify(["Pear"])
        );

        fireEvent.click(pearChip);
        expect(JSON.stringify(onChange.mock.calls[2][1])).toBe(
            JSON.stringify([])
        );
    });

    it("renders default selected Chips correctly", () => {
        const onChange = jest.fn();

        const options = [
            {
                label: "Apple",
                value: "Apple",
                selected: true,
            },
            {
                label: "Pear",
                value: "Pear",
                selected: true,
            },
            {
                "label": "Orange",
                "value": "Orange",
                "selected": true,
                "data-testid": "orangeChip",
            },
        ];

        const { getByTestId } = render(
            <Chip.Group
                options={options}
                onChange={onChange}
                data-testid="defaultSelectedChips"
            />
        );

        const chipGroup = getByTestId("defaultSelectedChips");
        expect(chipGroup).toBeInTheDocument();

        const orangeChip = getByTestId("orangeChip");
        fireEvent.click(orangeChip);
        expect(JSON.stringify(onChange.mock.calls[0][1])).toBe(
            JSON.stringify(["Apple", "Pear"])
        );
    });

    it("renders default selected Chips correctly with multiple: false", () => {
        const onChange = jest.fn();

        const options = [
            {
                label: "Apple",
                value: "Apple",
            },
            {
                "label": "Pear",
                "value": "Pear",
                "data-testid": "pearChip",
            },
            {
                label: "Orange",
                value: "Orange",
                selected: true,
            },
        ];

        const { getByTestId } = render(
            <Chip.Group
                options={options}
                onChange={onChange}
                data-testid="defaultSelectedChips"
                multiple={false}
            />
        );

        const chipGroup = getByTestId("defaultSelectedChips");
        expect(chipGroup).toBeInTheDocument();

        const pearChip = getByTestId("pearChip");
        fireEvent.click(pearChip);
        expect(JSON.stringify(onChange.mock.calls[0][1])).toBe(
            JSON.stringify(["Pear"])
        );
    });

    it("accepts selected prop externally and changes state further based on the same", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip
                selected={true}
                data-testid="externalPropChip"
                onClick={onClick}
            >
                Test
            </Chip>
        );
        const chip = getByTestId("externalPropChip");
        fireEvent.click(chip);
        expect(JSON.stringify(onClick.mock.calls[0][1])).toBe(
            JSON.stringify(false)
        );
    });

    it("moves the selected state of the chip even when close icon is present, with selectableWhenSuffix prop", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip
                selectableWhenSuffix
                data-testid="selectableWhenSuffix"
                onClick={onClick}
                suffix
            >
                Test
            </Chip>
        );
        const chip = getByTestId("selectableWhenSuffix");
        fireEvent.click(chip);
        expect(JSON.stringify(onClick.mock.calls[0][1])).toBe(
            JSON.stringify(true)
        );
    });

    it("doesn't move the selected state of the chip even when close icon is present, without selectableWhenSuffix prop", () => {
        const onClick = jest.fn();
        const { getByTestId } = render(
            <Chip data-testid="selectableWhenSuffix" onClick={onClick} suffix>
                Test
            </Chip>
        );
        const chip = getByTestId("selectableWhenSuffix");
        fireEvent.click(chip);
        expect(JSON.stringify(onClick.mock.calls[0][1])).toBeUndefined();
    });
});

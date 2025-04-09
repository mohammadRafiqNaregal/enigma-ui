import { SizeKeys } from "@type/sizing";

export interface CounterProps {
    /**
     * Text to describe the input field
     */
    label?: string;
    /**
     * The Default value for the counter
     */
    defaultValue?: number;
    /**
     * The maximum input value
     */
    max?: number;
    /**
     * The minimum input value
     */
    min?: number;
    /**
     * The step value
     */
    step?: number;
    /**
     * String to define the accessible name of the edit value button e.g. "Current value of counter, 5"
     */
    editValueButtonLabel?: string;
    /**
     * String to define the accessible name of the increment button e.g. "Increase Count by, 10"
     */
    incrementButtonLabel?: string;
    /**
     * String to define the accessible name of the decrement button e.g. "Increase Count by, 10"
     */
    decrementButtonLabel?: string;
    /**
     * Function for handling on change event on the internal input component
     */
    onChange?: (count: number) => void;
    /**
     * Size of the counter widget
     */
    size?: Exclude<SizeKeys, "small">;
    /**
     * Size of the plus/minus icon
     */
    iconSize?: SizeKeys;
    /**
     *  Enable or Disable input field
     */
    readOnlyInputField?: boolean;
    /**
     *  Set the size of the Input Field
     */
    inputFieldMaxWidth?: string;
    /**
     * Represents an error object to show the error based on internal state.
     *
     * @typedef {Object} ITextStatus
     * @property {"secondary" | "warning" | "success" | "danger"} status - The status of the error.
     * @property {string} helperText - The helper text to display alongside the error.
     * @property {level} fontsize - the font size of the status helperText
     */
    TextStatus?: ITextStatus;
    className?: string;
}

export interface ITextStatus {
    status: "secondary" | "warning" | "success" | "danger";
    helperText: string;
    level: 1 | 2 | 3;
}

export interface CounterRef {
    handleCounterReset: () => void;
}

export interface IStyledInputNumber {
    maxWidth?: string;
}

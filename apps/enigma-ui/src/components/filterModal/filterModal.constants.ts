export const FILTER_TYPES = {
    checkbox: "checkbox",
    radio: "radio",
    list: "list",
    custom: "custom",
} as const;

export const FILTER_MODAL_DATA_IDS = {
    MODAL: "filter-modal",
    TITLE: "filter-modal-title",
    FILTER_TYPES: "filter-modal-filter-types",
    ACTIVE_FILTER_TYPE: "filter-modal-active-filter-type",
    FILTER_TYPE_TITLE: "filter-modal-filter-type-title",
    CROSS_BUTTON: "filter-modal-cross-button",
    APPLY_BUTTON: "filter-modal-apply-button",
    CLEAR_ALL_BUTTON: "filter-modal-clear-all-button",
    NO_RESULT_WRAPPER: "filter-modal-no-result-wrapper",
    LOADING_WRAPPER: "filter-modal-loading-wrapper",
    CUSTOM_RENDERER_WRAPPER: "filter-modal-custom-renderer-wrapper",
    // Checkbox dataIds
    CHECKBOX_GROUP: "filter-modal-checkbox-group",
    CHECKBOX_SELECT_ALL: "filter-modal-checkbox-select-all",
    CHECKBOX_INPUT: "filter-modal-checkbox-input",
    CHECKBOX_OPTION: "filter-modal-checkbox-option",
    // Checkbox dataIds
    RADIO_GROUP: "filter-modal-radio-group",
    RADIO_INPUT: "filter-modal-radio-input",
    RADIO_OPTION: "filter-modal-radio-option",
    // InlineSearchSelect dataIds
    AUTOCOMPLETE_WRAPPER: "filter-modal-autocomplete-wrapper",
    AUTOCOMPLETE_OPTION: "filter-modal-autocomplete-option",
    AUTOCOMPLETE_INPUT: "filter-modal-autocomplete-input",
    AUTOCOMPLETE_NOT_FOUND_WRAPPER:
        "filter-modal-autocomplete-not-found-wrapper",
};

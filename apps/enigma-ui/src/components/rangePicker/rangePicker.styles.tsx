import styled from "@emotion/styled";
import { DatePicker } from "antd";
import { RangePickerProps } from "./rangePicker.types";

export const StyledRangePicker = styled(DatePicker.RangePicker)`
    /* Add your custom styles here */
` as React.FC<RangePickerProps>;

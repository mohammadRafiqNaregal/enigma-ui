import styled from "@emotion/styled";
import { DatePicker } from "antd";
import { DatePickerProps } from "./datePicker.types";

export const StyledDatePicker = styled(DatePicker)`
    /* Add your custom styles here */
` as React.FC<DatePickerProps>;

export const StyledDateCell = styled.div<{
    isToday: boolean;
    primaryColor: string;
}>(
    ({ isToday, primaryColor }) => `
        &&&& {
            border-radius: 50%;
            display: flex;
            overflow: hidden;
            height: 28px;
            width: 28px;
            align-items: center;
            justify-content: center;
            border: 1px solid ${isToday ? primaryColor : "none"};
            &::before {
                border: none;
            }
        }
`
);

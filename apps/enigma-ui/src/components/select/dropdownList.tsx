import React from "react";
import { StyledDropdown } from "./select.styles";

const getDropdownList = (children) => (
    <StyledDropdown>{children}</StyledDropdown>
);

export default getDropdownList;

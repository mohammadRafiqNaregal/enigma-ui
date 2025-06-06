import React from "react";
import {
    ChevronRightOutlined,
    ChevronDownOutlined,
} from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";

const ExpandIcon = ({
    isActive,
    disabled,
}: {
    isActive?: boolean;
    disabled?: boolean;
}) => {
    const token = useEnigmaToken();
    const Chevron = isActive ? ChevronDownOutlined : ChevronRightOutlined;
    return (
        <Chevron
            {...(disabled && {
                color: token?.color?.icon?.iconDisabled,
            })}
            size="small"
        />
    );
};

export default ExpandIcon;

import React, { useState } from "react";
import { Segmented as AntdSegmented } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Size } from "@type/sizing";
import { SegmentedProps } from "./segmented.types";
import {
    StyledSegmentOptions,
    StyledSegmentedContainer,
} from "./segmented.styles";
export const Segmented = ({
    size = "medium",
    items = [],
    defaultTab,
    value,
    ...rest
}: SegmentedProps) => {
    const [activeTab, setActiveTab] = useState(items[0]?.key);
    const token = useEnigmaToken();
    const segmentedOptions = items.map(({ label, key, disabled }) => {
        return {
            label: label,
            value: key,
            disabled,
        };
    });

    const renderTabContent = (tab: string) => {
        const currentPage = items.find((item) => item.key === tab);
        return (
            <StyledSegmentOptions token={token}>
                {currentPage?.children}
            </StyledSegmentOptions>
        );
    };
    return (
        <>
            <StyledSegmentedContainer token={token}>
                <AntdSegmented
                    options={segmentedOptions}
                    onChange={setActiveTab}
                    size={Size[size]}
                    defaultValue={defaultTab}
                    block
                    value={value as string}
                    {...rest}
                />
            </StyledSegmentedContainer>
            {renderTabContent(activeTab)}
        </>
    );
};

Segmented.displayName = "Segmented";

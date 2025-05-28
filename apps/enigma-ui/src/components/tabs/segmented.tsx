import React, { useState } from "react";
import { Segmented as AntdSegmented } from "antd";
import { cx } from "@emotion/css";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Size } from "@type/sizing";
import { SegmentedProps } from "./segmented.types";
import { StyledSegmentOptions, getSegmentedClass } from "./segmented.styles";
export const Segmented = ({
    size = "medium",
    items = [],
    defaultTab,
    value,
    className,
    hasContent,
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
        if (!currentPage?.children) return null;
        return (
            <StyledSegmentOptions token={token}>
                {currentPage?.children}
            </StyledSegmentOptions>
        );
    };
    return (
        <>
            <AntdSegmented
                options={segmentedOptions}
                onChange={setActiveTab}
                size={Size[size]}
                defaultValue={defaultTab}
                block
                value={value as string}
                className={cx(getSegmentedClass(token, hasContent), className)}
                {...rest}
            />
            {renderTabContent(activeTab)}
        </>
    );
};

Segmented.displayName = "Segmented";

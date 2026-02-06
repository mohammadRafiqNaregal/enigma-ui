import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import * as icons from "@phonepe/enigma-ui-icons";
import startCase from "lodash/startCase";
import { capitalize } from "lodash";
import { ColorPicker } from "antd";
import { Size } from "@type/sizing";
import { Select } from "@components/select";
import { Title } from "@components/typography";
import { Tooltip } from "@components/tooltip";
import { Toast } from "@components/toast";
// eslint-disable-next-line import/no-unresolved
import IconsManifest from "@assets/icons-manifest.json";
import {
    StyledIconPreview,
    StyledIconsActions,
    StyledIconSearch,
    StyledIconsList,
    StyledIconsPlaygroundWrapper,
    StyledIconsWrapper,
    StyledSizeSelector,
} from "./icons.styles";

const meta: Meta = {
    title: "Docs/Icons",
    tags: ["hidden"],
};

export default meta;

type Story = StoryObj;

const ICON_GROUPS = Object.entries(IconsManifest);

const sizes = Object.keys(Size);

export const PlayGround: Story = {
    render: () => {
        const [isCopied, setIsCopied] = useState(false);
        const [selectedSize, setSelectedSize] = useState(sizes[0]);
        const [iconGroups, setIconGroups] = useState(ICON_GROUPS);
        const [selectedColor, setSelectedColor] = useState("black");

        const copyIconSnippetToClipBoard = (content: string) => {
            try {
                navigator.clipboard.writeText(
                    `<${content} size="${selectedSize}" color="${selectedColor}" />`
                );
            } catch (e) {
                Toast.error({
                    content: "Copy not supported",
                });
            }
        };

        const filterIcons = (query: string) => {
            // To give priority to UI rendering
            setTimeout(() => {
                if (!query) {
                    setIconGroups(ICON_GROUPS);
                    return;
                }
                const filteredGroups: typeof ICON_GROUPS = [];
                for (const [iconGroup, groupIcons] of ICON_GROUPS) {
                    const filteredGroupIcons = groupIcons.filter((icon) =>
                        icon.name.toLowerCase().includes(query.toLowerCase())
                    );
                    if (filteredGroupIcons.length > 0) {
                        filteredGroups.push([iconGroup, filteredGroupIcons]);
                    }
                }
                setIconGroups(filteredGroups);
            });
        };

        const getIconsListView = () => {
            if (iconGroups.length === 0)
                return (
                    <span style={{ fontSize: "12px", padding: "12px" }}>
                        No icons found!
                    </span>
                );
            return iconGroups.map(([groupKey, iconGroup]) => (
                <section key={groupKey}>
                    <Title id={groupKey} level={3}>
                        {startCase(groupKey)}
                    </Title>
                    <StyledIconsList>
                        {iconGroup.map(({ name }) => {
                            // eslint-disable-next-line import/namespace
                            const Icon = icons[name];
                            return (
                                <Tooltip
                                    onOpenChange={(visible) => {
                                        if (!visible) setIsCopied(false);
                                    }}
                                    key={name}
                                    title={
                                        <span style={{ fontSize: "10px" }}>
                                            {isCopied ? "Copied!" : name}
                                        </span>
                                    }
                                >
                                    <StyledIconPreview
                                        onClick={() => {
                                            copyIconSnippetToClipBoard(name);
                                            setIsCopied(true);
                                        }}
                                    >
                                        <Icon
                                            size={selectedSize}
                                            color={selectedColor}
                                        />
                                        <span>{name}</span>
                                    </StyledIconPreview>
                                </Tooltip>
                            );
                        })}
                    </StyledIconsList>
                </section>
            ));
        };

        return (
            <StyledIconsPlaygroundWrapper>
                <StyledIconsActions>
                    <StyledIconSearch
                        placeholder="Search icons..."
                        onChange={(e) => filterIcons(e.target.value)}
                    />
                    <StyledSizeSelector
                        placeholder="Icon size"
                        onChange={(val) => setSelectedSize(val as string)}
                        defaultValue={sizes[0]}
                    >
                        {sizes.map((size) => (
                            <Select.Option key={size} value={size}>
                                {capitalize(size)}
                            </Select.Option>
                        ))}
                    </StyledSizeSelector>

                    <ColorPicker
                        style={{
                            flexShrink: 0,
                        }}
                        defaultValue="black"
                        size="middle"
                        showText
                        onChange={(color) =>
                            setSelectedColor(color.toHexString())
                        }
                    />
                </StyledIconsActions>

                <StyledIconsWrapper>{getIconsListView()}</StyledIconsWrapper>
            </StyledIconsPlaygroundWrapper>
        );
    },
};

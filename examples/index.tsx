import React, { useState } from "react";
import { QuestionCircleOutlined } from "@ant-design/icons";
import { Avatar, Col, Row, Space, Tag, Tooltip } from "antd";
import { createRoot } from "react-dom/client";
import { InputProps } from "@components/input";
import { Button, Input, ThemeProvider } from "@src/index";

const root = createRoot(document.getElementById("root") as HTMLElement);

const getUserChips = (chipsData, onClose) => {
    return (
        <Space direction="horizontal" size={[0, "small"]}>
            {chipsData.map(({ url, name }, i) => (
                <Tag
                    key={name}
                    style={{
                        display: "inline-flex",
                        flexDirection: "row",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                    icon={
                        <Avatar src={url} style={{ width: 16, height: 16 }} />
                    }
                    closable
                    onClose={() => onClose(i)}
                >
                    {name}
                </Tag>
            ))}
        </Space>
    );
};

/**
 * Enter a Github username to display profile picture
 */
const ChipsInput = () => {
    const initialInputArgs = {
        value: "",
        status: undefined,
        helperText: "Add Github username",
    };

    const [inputArgs, updateInputArgs] = useState<InputProps>({
        ...initialInputArgs,
    });

    const [meta, updateMeta] = useState([
        {
            url: "https://avatars.githubusercontent.com/u/5683582?s=24&v=4",
            name: "jaybosamiya",
        },
        {
            url: "https://avatars.githubusercontent.com/u/26161041?s=24&v=4",
            name: "ankurparihar",
        },
    ]);

    const onChipClose = (i) => {
        meta.splice(i, 1);
        updateMeta([...meta]);
    };

    const onInput = (e) => {
        updateInputArgs({
            ...inputArgs,
            value: e.target.value,
        });
    };

    const onEnter = async (e) => {
        try {
            const username = e.target.value;
            if (!username) return;

            // In case alreay existing username is entered
            if (meta.find(({ name }) => name === username)) {
                updateInputArgs({
                    ...initialInputArgs,
                });
                return;
            }

            const url = `https://github.com/${username}.png?size=24`;
            const image = new Image();
            image.onload = () => {
                updateMeta([
                    ...meta,
                    {
                        url,
                        name: username,
                    },
                ]);
                updateInputArgs({
                    ...initialInputArgs,
                });
            };
            image.onerror = () => {
                updateInputArgs({
                    ...inputArgs,
                    status: "error",
                    helperText: "User does not exists",
                });
            };
            image.src = url;
        } catch (error) {
            updateInputArgs({
                ...inputArgs,
                status: "error",
                helperText: "Something went wrong",
            });
        }
    };

    return (
        <Input
            label="Users"
            placeholder="Add users"
            value="Lana"
            prefix={getUserChips(meta, onChipClose)}
            suffix={
                <Tooltip title="Extra information">
                    <QuestionCircleOutlined
                        style={{ color: "rgba(0,0,0,.45)" }}
                    />
                </Tooltip>
            }
            onInput={onInput}
            onPressEnter={onEnter}
            {...inputArgs}
        />
    );
};

root.render(
    <React.StrictMode>
        <ThemeProvider>
            <Space direction="vertical" size={25} style={{ display: "flex" }}>
                <Row gutter={[16, 24]}>
                    <Col span={12}>
                        <ChipsInput />
                    </Col>
                </Row>
            </Space>
            <Row gutter={[16, 24]} style={{ marginTop: 15 }}>
                <Col span={6}>
                    <Button disabled={false}>Click</Button>
                </Col>
            </Row>
        </ThemeProvider>
    </React.StrictMode>
);

import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Col, Row } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Title } from "@components/typography";
import { SizeV2 } from "../../types/sizing";
import { Progress } from "./progress";
import { InfoPosition, ProgressType } from "./progress.types";

const meta: Meta<typeof Progress> = {
    title: "Components/Progress",
    component: Progress,
    tags: ["autodocs"],
    parameters: {
        docs: {
            title: "Progress Component",
            description: `The Progress component is used to indicate the completion status of a task.`,
            whenToUse: [
                "Displaying linear progress for tasks, uploads, form steps.",
                "Situations where users expect step-by-step completion.",
                "Download status, onboarding flows, file transfers, system syncs.",
            ],
            importList: ["Progress"],
            usage: `<Progress percent={50} />`,
        },
    },
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const PlayGround: Story = {
    args: {
        percent: 50,
        type: ProgressType.Line,
        showInfo: true,
        infoPosition: InfoPosition.TopFloat,
    },
    render: (args) => (
        <ThemeProvider>
            <div style={{ padding: 64 }}>
                <Progress {...args} />
            </div>
        </ThemeProvider>
    ),
};

export const ProgressBar: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={12}>
                <Col span={12}>
                    <Title>Progress bar with no label</Title>
                    <Progress percent={10} showInfo={false} />
                    <Progress percent={20} showInfo={false} />
                    <Progress percent={30} showInfo={false} />
                    <Progress percent={40} showInfo={false} />
                    <Progress percent={50} showInfo={false} />
                    <Progress percent={60} showInfo={false} />
                    <Progress percent={70} showInfo={false} />
                    <Progress percent={80} showInfo={false} />
                    <Progress percent={90} showInfo={false} />
                    <Progress percent={100} showInfo={false} />
                </Col>

                <Col span={12}>
                    <Title>Progress bar with info on right</Title>
                    <Progress percent={10} infoPosition={InfoPosition.Right} />
                    <Progress percent={20} infoPosition={InfoPosition.Right} />
                    <Progress percent={30} infoPosition={InfoPosition.Right} />
                    <Progress percent={40} infoPosition={InfoPosition.Right} />
                    <Progress percent={50} infoPosition={InfoPosition.Right} />
                    <Progress percent={60} infoPosition={InfoPosition.Right} />
                    <Progress percent={70} infoPosition={InfoPosition.Right} />
                    <Progress percent={80} infoPosition={InfoPosition.Right} />
                    <Progress percent={90} infoPosition={InfoPosition.Right} />
                    <Progress percent={100} infoPosition={InfoPosition.Right} />
                </Col>
            </Row>

            <Row gutter={12}>
                <Col span={12}>
                    <Title>Progress bar with info on bottom-float</Title>
                    <Progress
                        percent={10}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={20}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={30}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={40}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={50}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={60}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={70}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={80}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={90}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                    <Progress
                        percent={100}
                        infoPosition={InfoPosition.BottomFloat}
                    />
                </Col>

                <Col span={12}>
                    <Title>Progress bar with info on top-float</Title>
                    <Progress
                        percent={10}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={20}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={30}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={40}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={50}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={60}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={70}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={80}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={90}
                        infoPosition={InfoPosition.TopFloat}
                    />
                    <Progress
                        percent={100}
                        infoPosition={InfoPosition.TopFloat}
                    />
                </Col>
            </Row>

            <Row gutter={12}>
                <Col span={12}>
                    <Title>Progress bar with info on bottom</Title>
                    <Progress percent={10} infoPosition={InfoPosition.Bottom} />
                    <Progress percent={20} infoPosition={InfoPosition.Bottom} />
                    <Progress percent={30} infoPosition={InfoPosition.Bottom} />
                    <Progress percent={40} infoPosition={InfoPosition.Bottom} />
                    <Progress percent={50} infoPosition={InfoPosition.Bottom} />
                    <Progress percent={60} infoPosition={InfoPosition.Bottom} />
                    <Progress percent={70} infoPosition={InfoPosition.Bottom} />
                    <Progress percent={80} infoPosition={InfoPosition.Bottom} />
                    <Progress percent={90} infoPosition={InfoPosition.Bottom} />
                    <Progress
                        percent={100}
                        infoPosition={InfoPosition.Bottom}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const ProgressCircle: Story = {
    render: () => (
        <ThemeProvider>
            <Row>
                <Title>Progress bar: Circle</Title>
            </Row>
            <Row gutter={12}>
                <Col>
                    <Progress
                        percent={10}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.xxsmall}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={30}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.xsmall}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={50}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.small}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={80}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.medium}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={100}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.large}
                    />
                </Col>
            </Row>
            <Row gutter={12}>
                <Col>
                    <Progress
                        percent={10}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.xxsmall}
                        customContent={<div>Active</div>}
                        format={(num) => `$${num}`}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={30}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.xsmall}
                        customContent={<div>Active Users</div>}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={50}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.small}
                        customContent={<div>Active Users</div>}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={80}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.medium}
                        customContent={<div>Active Users</div>}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={100}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.large}
                        customContent={<div>Active Users</div>}
                        format={(num) => `#${num}`}
                    />
                </Col>
            </Row>
            <Row gutter={12}>
                <Col>
                    <Progress
                        percent={10}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.xxsmall}
                        isHalfCircle
                    />
                </Col>
                <Col>
                    <Progress
                        percent={30}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.xsmall}
                        isHalfCircle
                    />
                </Col>
                <Col>
                    <Progress
                        percent={50}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.small}
                        isHalfCircle
                    />
                </Col>
                <Col>
                    <Progress
                        percent={80}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.medium}
                        isHalfCircle
                    />
                </Col>
                <Col>
                    <Progress
                        percent={100}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.large}
                        isHalfCircle
                    />
                </Col>
            </Row>
            <Row gutter={12}>
                <Col>
                    <Progress
                        percent={10}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.xxsmall}
                        isHalfCircle
                        customContent={<div>Active</div>}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={30}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.xsmall}
                        isHalfCircle
                        customContent={<div>Active Users</div>}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={50}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.small}
                        isHalfCircle
                        customContent={<div>Active Users</div>}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={80}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.medium}
                        isHalfCircle
                        customContent={<div>Active Users</div>}
                        format={(num) => `>${num}`}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={100}
                        type={ProgressType.Circle}
                        circleSize={SizeV2.large}
                        isHalfCircle
                        customContent={<div>Active Users</div>}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

import React, { useEffect, useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Col, Row } from "antd";
import { ThemeProvider } from "@providers/themeProvider";
import { Button } from "@components/button";
import { Title } from "@components/typography";
import { Progress } from "./progress";

const meta: Meta<typeof Progress> = {
    title: "Components/Progress",
    component: Progress,
};

export default meta;
type Story = StoryObj<typeof Progress>;

const customInfo = (percent: number) => (
    <div>
        <div style={{ fontSize: "12px" }}>Active Users</div>
        <div>{percent} %</div>
    </div>
);

const Lines = () => {
    const [allPercents, setAllPercents] = useState<Array<number>>([
        10, 30, 50, 70, 90,
    ]);
    const intervalRef = useRef<null | NodeJS.Timeout>(null);

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setAllPercents((prevPercents) => {
                return prevPercents.map((prevPercent) => {
                    if (prevPercent !== 100) {
                        return (prevPercent += 10);
                    }

                    return prevPercent;
                });
            });
        }, 700);

        () => {
            return clearInterval(intervalRef.current as NodeJS.Timeout);
        };
    }, []);

    return (
        <>
            <Title>Progress bars: Lines</Title>
            {allPercents.map((percent, idx) => (
                <Progress key={idx} percent={percent} />
            ))}
            <Button onClick={() => setAllPercents([0, 0, 0, 0, 0])}>
                Reset
            </Button>
        </>
    );
};

const Circles = () => {
    const [allPercents, setAllPercents] = useState<Array<number>>([
        10, 30, 50, 70, 90,
    ]);
    const intervalRef = useRef<null | NodeJS.Timeout>(null);

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setAllPercents((prevPercents) => {
                return prevPercents.map((prevPercent) => {
                    if (prevPercent !== 100) {
                        return (prevPercent += 10);
                    }

                    return prevPercent;
                });
            });
        }, 700);

        () => {
            return clearInterval(intervalRef.current as NodeJS.Timeout);
        };
    }, []);

    return (
        <div>
            <Title>Progress bars: Circles</Title>
            <Row gutter={12}>
                {allPercents.map((percent, idx) => (
                    <Col key={idx} flex={1}>
                        <Progress type="circle" percent={percent} />
                    </Col>
                ))}
            </Row>
            <Button onClick={() => setAllPercents([0, 0, 0, 0, 0])}>
                Reset
            </Button>
        </div>
    );
};

export const PlayGround: Story = {
    args: {
        percent: 30,
    },
    render: (args) => (
        <ThemeProvider>
            <div style={{ padding: 64 }}>
                <Progress {...args} />
            </div>
        </ThemeProvider>
    ),
};

export const Line: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={12}>
                <Col span={12}>
                    <Title>Progress bar with info</Title>
                    <Progress percent={10} />
                    <Progress percent={30} />
                    <Progress percent={50} />
                    <Progress percent={80} status="exception" />
                    <Progress percent={100} />
                </Col>

                <Col span={12}>
                    <Title>Progress bar without info</Title>
                    <Progress percent={10} showInfo={false} />
                    <Progress percent={30} showInfo={false} />
                    <Progress percent={50} showInfo={false} />
                    <Progress
                        percent={80}
                        showInfo={false}
                        status="exception"
                    />
                    <Progress percent={100} showInfo={false} />
                </Col>
            </Row>

            <Row gutter={12}>
                <Col span={12}>
                    <Title>Progress bar with info on top</Title>
                    <Progress percent={10} infoPosition="top" />
                    <Progress percent={30} infoPosition="top" />
                    <Progress percent={50} infoPosition="top" />
                    <Progress
                        percent={80}
                        infoPosition="top"
                        status="exception"
                    />
                    <Progress percent={100} infoPosition="top" />
                </Col>

                <Col span={12}>
                    <Title>Progress bar with info on bottom</Title>
                    <Progress percent={10} infoPosition="bottom" />
                    <Progress percent={30} infoPosition="bottom" />
                    <Progress percent={50} infoPosition="bottom" />
                    <Progress
                        percent={80}
                        infoPosition="bottom"
                        status="exception"
                    />
                    <Progress percent={100} infoPosition="bottom" />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Circle: Story = {
    render: () => (
        <ThemeProvider>
            <Row>
                <Title>Progress bar: Circle</Title>
            </Row>
            <Row gutter={12}>
                <Col>
                    <Progress percent={10} type="circle" size={64} />
                </Col>
                <Col>
                    <Progress percent={30} type="circle" size={160} />
                </Col>
                <Col>
                    <Progress
                        percent={50}
                        type="circle"
                        size={200}
                        format={customInfo}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={80}
                        status="exception"
                        type="circle"
                        size={240}
                    />
                </Col>
                <Col>
                    <Progress percent={100} type="circle" size={280} />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const CircleWithGap: Story = {
    render: () => (
        <ThemeProvider>
            <Row>
                <Title>Progress bar: Circle with Gap</Title>
            </Row>
            <Row gutter={12}>
                <Col>
                    <Progress
                        percent={10}
                        type="circle"
                        size={64}
                        gapDegree={160}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={30}
                        type="circle"
                        size={160}
                        gapDegree={160}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={50}
                        type="circle"
                        size={200}
                        gapDegree={160}
                        format={customInfo}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={80}
                        status="exception"
                        type="circle"
                        size={240}
                        gapDegree={160}
                    />
                </Col>
                <Col>
                    <Progress
                        percent={100}
                        type="circle"
                        size={280}
                        gapDegree={160}
                    />
                </Col>
            </Row>
        </ThemeProvider>
    ),
};

export const Animations: Story = {
    render: () => (
        <ThemeProvider>
            <Row gutter={12}>
                <Col span={12}>
                    <Lines />
                </Col>
            </Row>

            <Circles />
        </ThemeProvider>
    ),
};

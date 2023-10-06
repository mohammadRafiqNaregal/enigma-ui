import React from "react";
import { Col, Row } from "antd";
import { Button } from "@src/index";
import styles from "./button.module.scss";

export const ButtonApplication = () => (
    <Row gutter={[16, 24]} className={styles["button-wrapper"]}>
        <Col span={6}>
            <Button disabled={false}>Click</Button>
        </Col>
    </Row>
);

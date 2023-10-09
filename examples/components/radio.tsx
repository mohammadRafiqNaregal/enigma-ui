import React, { useMemo, useState } from "react";
import { Row, Space } from "antd";
import { Radio } from "@src/index";

export const RadioApplication = () => {
    const options = useMemo(() => ["Apple", "Banana", "Cherry"], []);
    const [value, setValue] = useState<string>();

    return (
        <Space.Compact direction="vertical" size="middle">
            <Radio.Group
                options={options}
                value={value}
                onChange={(e) => setValue(e.target.value)}
            >
                {options.map((fruit) => (
                    <Row key={fruit}>
                        <Radio value={fruit}>{fruit}</Radio>
                    </Row>
                ))}
            </Radio.Group>
        </Space.Compact>
    );
};

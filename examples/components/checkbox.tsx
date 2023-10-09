import React, { useMemo, useState } from "react";
import { Col, Row, Space } from "antd";
import { Checkbox, CheckboxValueType } from "@src/index";

export const CheckboxApplication = () => {
    const options = useMemo(() => ["Apple", "Banana", "Cherry"], []);
    const [checkedList, updateCheckedList] = useState<CheckboxValueType[]>([]);

    const indeterminate =
        checkedList.length > 0 && checkedList.length < options.length;
    const allChecked = checkedList.length === options.length;

    const onCheckAll = (e) =>
        updateCheckedList(e.target.checked ? [...options] : []);

    return (
        <Space.Compact direction="vertical" size="middle">
            <Checkbox
                indeterminate={indeterminate}
                onChange={onCheckAll}
                checked={allChecked}
            >
                All fruits
            </Checkbox>
            <Checkbox.Group value={checkedList} onChange={updateCheckedList}>
                <Col offset={6}>
                    {options.map((fruit) => (
                        <Row key={fruit}>
                            <Checkbox value={fruit}>{fruit}</Checkbox>
                        </Row>
                    ))}
                </Col>
            </Checkbox.Group>
        </Space.Compact>
    );
};

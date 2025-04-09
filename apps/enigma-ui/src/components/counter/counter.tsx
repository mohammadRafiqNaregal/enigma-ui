import React, {
    forwardRef,
    useState,
    useImperativeHandle,
    useRef,
} from "react";
import { PlusOutlined, MinusOutlined } from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Button } from "@components/button";
import { InputLabel } from "@components/inputLabel";
import { Text } from "@components/typography/text";
import {
    StyledCounter,
    StyledCounterWrapper,
    StyledInputNumber,
} from "./counter.styles";
import { CounterProps, CounterRef } from "./counter.types";

export const Counter = forwardRef<CounterRef, CounterProps>(
    (
        {
            label = "",
            defaultValue = 0,
            step = 1,
            min = Number.MIN_SAFE_INTEGER,
            max = Number.MAX_SAFE_INTEGER,
            incrementButtonLabel = "Increase Count by",
            decrementButtonLabel = "Decrease Count by",
            editValueButtonLabel = "Current value of counter",
            onChange = () => {},
            size = "medium",
            iconSize = "small",
            readOnlyInputField = false,
            TextStatus = {
                status: "",
                helperText: "",
                level: 3,
            },
            inputFieldMaxWidth = "100px",
            className = "",
        },
        ref
    ) => {
        const token = useEnigmaToken();
        const { status, helperText, level } = TextStatus;
        const counterWrapperRef = useRef<HTMLDivElement>(null);
        const [count, setCount] = useState(defaultValue);
        const handleCounterReset = () => {
            setCount(defaultValue);
        };

        useImperativeHandle(
            ref,
            () => ({ ...counterWrapperRef.current, handleCounterReset }),
            []
        );

        const handleCountIncrement = () => {
            if (count > max || count + step > max) {
                return;
            }
            const updatedCount = count + step;
            setCount(updatedCount);
            onChange(updatedCount);
        };

        const handleCountDecrement = () => {
            if (count - step < min) {
                return;
            }
            const updatedCount = count - step;
            setCount(updatedCount);
            onChange(updatedCount);
        };

        const handleKeyboardAction = (_, keyboardInfo) => {
            if (keyboardInfo.type === "up") handleCountIncrement();
            if (keyboardInfo.type === "down") handleCountDecrement();
        };

        const handleUserEnteredInput = (count) => {
            const countNum = +count;
            if (!Number.isNaN(countNum) && countNum >= min && countNum <= max) {
                setCount(countNum);
            }
        };

        return (
            <StyledCounterWrapper className={className}>
                {label && <InputLabel>{label}</InputLabel>}
                <StyledCounter ref={counterWrapperRef} token={token}>
                    <Button
                        onClick={handleCountDecrement}
                        aria-label={`${decrementButtonLabel} ${step}`}
                        disabled={count - step < min}
                        size={size}
                        icon={<MinusOutlined size={iconSize} />}
                    />

                    <StyledInputNumber
                        maxWidth={inputFieldMaxWidth}
                        value={count}
                        aria-label={`${editValueButtonLabel} ${count}`}
                        size={size}
                        min={min}
                        max={max}
                        step={step}
                        controls={false}
                        disabled={false}
                        variant="borderless"
                        onStep={handleKeyboardAction}
                        onInput={(val) => handleUserEnteredInput(val)}
                        readOnly={readOnlyInputField}
                    />
                    <Button
                        onClick={handleCountIncrement}
                        aria-label={`${incrementButtonLabel} ${step}`}
                        disabled={count + step > max}
                        size={size}
                        icon={<PlusOutlined size={iconSize} />}
                    />
                </StyledCounter>
                {helperText && (
                    <Text type={status || "secondary"} level={level}>
                        {helperText}
                    </Text>
                )}
            </StyledCounterWrapper>
        );
    }
);

Counter.displayName = "Counter";

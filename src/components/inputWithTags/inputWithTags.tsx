import React, { forwardRef, useEffect, useState } from "react";
import { InputRef, theme } from "antd";
import { Input } from "@components/input/input";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import {
    CloseIcon,
    StyledInputWithTagsWrapper,
    StyledTag,
} from "./inputWithTags.styles";
import { InputWithTagsProps } from "./inputWithTags.types";

const helperTextMap = {
    error: "danger",
};

export const InputWithTags = forwardRef<InputRef, InputWithTagsProps>(
    ({ label, helperText, tags, onTagRemove, required, ...rest }, ref) => {
        const { status = "", size = "middle", onChange } = rest;

        const [value, setValue] = useState("");
        const [internalTags, setInternalTags] = useState<Array<string>>([]);
        const { token } = theme.useToken();

        const onEnter:
            | React.KeyboardEventHandler<HTMLInputElement>
            | undefined = (e) => {
            if (e.key === "Enter") {
                setValue("");
                setInternalTags((prevValues) => {
                    const newTags = [...prevValues, value];

                    if (onChange) onChange(newTags, e);

                    return newTags;
                });
            }

            if (e.key === "Backspace" && !value && internalTags.length) {
                setInternalTags((prevValues) => {
                    const newTags = [...prevValues];
                    const lastTag = newTags.pop();

                    if (onChange) onChange(newTags, e);
                    if (lastTag && onTagRemove) onTagRemove(lastTag, e);

                    return newTags;
                });
            }
        };

        const onRemove = (
            val: string,
            e: React.MouseEvent<HTMLElement, MouseEvent>
        ) => {
            setInternalTags((prevUsers) => {
                const prevUsersCopy = [...prevUsers];
                const filteredUsers = prevUsersCopy.filter(
                    (value) => val !== value
                );

                if (onChange) onChange(filteredUsers, e);
                if (onTagRemove) onTagRemove(val, e);

                return [...filteredUsers];
            });
        };

        useEffect(() => {
            if (tags) setInternalTags(tags);
        }, [tags, setInternalTags]);

        return (
            <>
                {label && <InputLabel required={required}>{label}</InputLabel>}

                <StyledInputWithTagsWrapper
                    token={token}
                    size={size}
                    status={status}
                >
                    {
                        <>
                            {internalTags.map((value) => (
                                <StyledTag
                                    key={value}
                                    closable
                                    closeIcon={
                                        <CloseIcon width={13} height={13} />
                                    }
                                    onClose={(e) => onRemove(value, e)}
                                >
                                    {value}
                                </StyledTag>
                            ))}
                        </>
                    }
                    <Input
                        value={value}
                        bordered={false}
                        required={required}
                        ref={ref}
                        onKeyDown={onEnter}
                        {...rest}
                        onChange={(e) => {
                            setValue(e.target.value);
                        }}
                    />
                </StyledInputWithTagsWrapper>

                {helperText && (
                    <InputHelper type={helperTextMap[status] || status}>
                        {helperText}
                    </InputHelper>
                )}
            </>
        );
    }
);

InputWithTags.displayName = "InputWithTags";

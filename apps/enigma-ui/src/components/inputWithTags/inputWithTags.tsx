import React, {
    forwardRef,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from "react";
import { InputRef } from "antd";
import { Input } from "@components/input/input";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { Tag } from "@components/tag";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledInputWithTagsWrapper } from "./inputWithTags.styles";
import { InputWithTagsProps } from "./inputWithTags.types";

const helperTextMap = {
    error: "danger",
};

export const InputWithTags = forwardRef<InputRef, InputWithTagsProps>(
    ({ label, helperText, tags, onTagRemove, required, ...rest }, ref) => {
        const { status = "", size = "middle", onChange } = rest;
        const inputRef = useRef<InputRef>({} as InputRef);
        useImperativeHandle(ref, () => inputRef.current);
        const [value, setValue] = useState("");
        const [internalTags, setInternalTags] = useState<Array<string>>([]);
        const token = useEnigmaToken();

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
                {label && (
                    <InputLabel
                        required={required}
                        onClick={() => {
                            inputRef.current.focus({ cursor: "end" });
                        }}
                    >
                        {label}
                    </InputLabel>
                )}

                <StyledInputWithTagsWrapper
                    token={token}
                    size={size}
                    status={status}
                >
                    {
                        <>
                            {internalTags.map((value) => (
                                <Tag
                                    key={value}
                                    closeIcon
                                    onClose={(e) => onRemove(value, e)}
                                    size={size}
                                >
                                    {value}
                                </Tag>
                            ))}
                        </>
                    }
                    <Input
                        value={value}
                        bordered={false}
                        required={required}
                        ref={inputRef}
                        onKeyDown={onEnter}
                        size={size}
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

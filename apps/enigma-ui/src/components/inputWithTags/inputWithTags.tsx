import React, {
    forwardRef,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from "react";
import { XOutlined } from "@phonepe/enigma-ui-icons";
import { InputRef } from "antd";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Size } from "@type/sizing";
import { InputHelper } from "@components/inputHelper";
import { InputLabel } from "@components/inputLabel";
import { Chip } from "@components/chip";
import { antdStatusMap, helperTextMap } from "@constants/input";
import {
    StyledInputWithTagsWrapper,
    StyledInput,
    StyledInputWithTagsRootWrapper,
} from "./inputWithTags.styles";
import { InputWithTagsProps } from "./inputWithTags.types";

const defaultInputClassNames = {
    suffix: "enigma-input-suffix",
};

export const InputWithTags = forwardRef<InputRef, InputWithTagsProps>(
    (
        {
            label,
            helperText,
            tags,
            onTagRemove,
            required,
            wrapperClassName,
            ...rest
        },
        ref
    ) => {
        const { status = "default", size = "medium", onChange } = rest;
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
                    if (!prevValues.includes(value)) {
                        const updatedTags = [...prevValues, value];
                        onChange?.(updatedTags, e);
                        return updatedTags;
                    }

                    return prevValues;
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
            <StyledInputWithTagsRootWrapper className={wrapperClassName}>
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
                    size={Size[size]}
                    status={status}
                >
                    {
                        <>
                            {internalTags.map((value) => (
                                <Chip
                                    key={value}
                                    size="small"
                                    suffix={
                                        <XOutlined
                                            size="small"
                                            color="#98A2B3"
                                        />
                                    }
                                    onSuffixClick={(e) => onRemove(value, e)}
                                >
                                    {value}
                                </Chip>
                            ))}
                        </>
                    }
                    <StyledInput
                        {...rest}
                        value={value}
                        bordered={false}
                        required={required}
                        ref={inputRef}
                        onKeyDown={onEnter}
                        size={Size[size]}
                        status={antdStatusMap[status]}
                        onChange={(e) => {
                            setValue(e.target.value);
                        }}
                        classNames={{
                            ...defaultInputClassNames,
                        }}
                    />
                </StyledInputWithTagsWrapper>

                {helperText && (
                    <InputHelper type={helperTextMap[status] || status}>
                        {helperText}
                    </InputHelper>
                )}
            </StyledInputWithTagsRootWrapper>
        );
    }
);

InputWithTags.displayName = "InputWithTags";

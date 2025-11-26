import React, { ReactNode } from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { EnigmaTokens } from "@type/tokens";
import { SizeV2 } from "../../types/sizing";
import {
    StyledCustomContent,
    StyledCustomTextContent,
    StyledInfoFloatText,
    StyledCircleInfo,
    StyledLineInfo,
} from "./progress.styles";
import {
    InfoPosition,
    ProgressInfoProps,
    ProgressType,
    CircleSize,
} from "./progress.types";
import { validProgress } from "./utils";

const customInfo = (
    formatText: ReactNode,
    text: ReactNode,
    type: ProgressType,
    circleSize: CircleSize,
    tokens: EnigmaTokens
) => (
    <div>
        <StyledCustomTextContent
            type={type}
            circleSize={circleSize}
            tokens={tokens}
        >
            {text}
        </StyledCustomTextContent>
        <div>{formatText}</div>
    </div>
);

const renderText = (
    tokens: EnigmaTokens,
    infoPosition: InfoPosition,
    displayText: ReactNode,
    type: ProgressType
) => {
    if (
        [InfoPosition.TopFloat, InfoPosition.BottomFloat].includes(
            infoPosition
        ) &&
        type === ProgressType.Line
    ) {
        return (
            <StyledInfoFloatText infoPosition={infoPosition} tokens={tokens}>
                {displayText}
            </StyledInfoFloatText>
        );
    }
    return displayText;
};

const renderCustomContent = (
    customContent: ReactNode,
    type: ProgressType,
    circleSize: CircleSize,
    isHalfCircle: boolean,
    tokens: EnigmaTokens
) => {
    if (
        customContent &&
        type === ProgressType.Circle &&
        circleSize === SizeV2.xxsmall
    ) {
        return (
            <StyledCustomContent isHalfCircle={isHalfCircle} tokens={tokens}>
                {customContent}
            </StyledCustomContent>
        );
    }
    return "";
};

const renderInfo = (
    tokens: EnigmaTokens,
    text: ReactNode,
    infoPosition: InfoPosition,
    type: ProgressType,
    percent: number,
    customContent: ReactNode,
    isHalfCircle: boolean,
    circleSize: CircleSize
): ReactNode => {
    let displayText = text;
    if (
        customContent &&
        type === ProgressType.Circle &&
        circleSize !== SizeV2.xxsmall
    ) {
        displayText = customInfo(text, customContent, type, circleSize, tokens);
    }
    return (
        <>
            {type === ProgressType.Line ? (
                <StyledLineInfo
                    tokens={tokens}
                    title={typeof text === "string" ? text : undefined}
                    infoPosition={infoPosition}
                    percent={percent}
                >
                    {renderText(tokens, infoPosition, displayText, type)}
                </StyledLineInfo>
            ) : (
                <StyledCircleInfo
                    tokens={tokens}
                    title={typeof text === "string" ? text : undefined}
                    circleSize={circleSize}
                    percent={percent}
                >
                    {renderText(tokens, infoPosition, displayText, type)}
                </StyledCircleInfo>
            )}
            {renderCustomContent(
                customContent,
                type,
                circleSize,
                isHalfCircle,
                tokens
            )}
        </>
    );
};

const useProgressInfo = ({
    type,
    percent,
    infoPosition,
    format,
    customContent,
    isHalfCircle,
    circleSize,
}: ProgressInfoProps) => {
    const tokens = useEnigmaToken();

    const text: ReactNode = format(validProgress(percent));

    return renderInfo(
        tokens,
        text,
        infoPosition,
        type,
        percent,
        customContent,
        isHalfCircle,
        circleSize
    );
};

export default useProgressInfo;

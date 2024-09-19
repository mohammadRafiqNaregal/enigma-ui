import React, { useMemo, ReactNode } from "react";
import {
    CheckCircleFilled,
    CheckOutlined,
    CloseCircleFilled,
    CloseOutlined,
} from "@ant-design/icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { EnigmaTokens } from "@type/tokens";
import { StyledInfo } from "./progress.styles";
import { InfoPosition, ProgressType, Status } from "./progress.types";
import { validProgress } from "./utils";

const renderInfo = (
    tokens: EnigmaTokens,
    progressStatus: Status,
    text: ReactNode,
    infoPosition: InfoPosition,
    type: ProgressType,
    size: number
): ReactNode => {
    return (
        <StyledInfo
            tokens={tokens}
            status={progressStatus}
            title={typeof text === "string" ? text : undefined}
            infoPosition={infoPosition}
            type={type}
            size={size}
        >
            {text}
        </StyledInfo>
    );
};

const useProgressInfo = (
    showInfo: boolean,
    type: ProgressType,
    percent: number,
    infoPosition: InfoPosition,
    progressStatus: Status,
    format: (percent: number) => string | ReactNode,
    size: number
) => {
    const tokens = useEnigmaToken();

    return useMemo<ReactNode>(() => {
        let text: ReactNode;
        const isLineType = type === "line";

        if (progressStatus === "exception") {
            text = isLineType ? (
                <CloseCircleFilled data-testId="exception-icon" />
            ) : (
                <CloseOutlined />
            );
        } else if (progressStatus === "success") {
            text = isLineType ? (
                <CheckCircleFilled data-testId="success-icon" />
            ) : (
                <CheckOutlined />
            );
        } else {
            text = format(validProgress(percent));
        }

        return renderInfo(
            tokens,
            progressStatus,
            text,
            infoPosition,
            type,
            size
        );
    }, [showInfo, type, percent, infoPosition, progressStatus]);
};

export default useProgressInfo;

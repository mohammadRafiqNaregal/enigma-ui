import React, { forwardRef, useEffect, useMemo, useState } from "react";
import { Circle } from "rc-progress";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { StyledProgress, StyledProgressLine } from "./progress.styles";
import { ProgressProps, Status } from "./progress.types";
import useProgressInfo from "./useProgressInfo";

const DEFAULT_STROKE_WIDTH_LINE = 1.2;
const DEFAULT_TRAIL_WIDTH_LINE = 1.2;
const DEFAULT_STROKE_WIDTH_CIRCLE = 4;
const DEFAULT_TRAIL_WIDTH_CIRCLE = 4;

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
    (props, ref) => {
        const {
            type = "line",
            showInfo = true,
            status = "normal",
            infoPosition = "default",
            size = 256,
            format = (num) => `${num}%`,
            ...rest
        } = props;
        const { percent = 0 } = rest;

        const tokens = useEnigmaToken();
        const [strokeColor, setStrokeColor] = useState(
            tokens.color.core.primary
        );

        const progressStatus = useMemo<Status>(() => {
            if (percent >= 100) {
                return "success";
            }
            return status || "normal";
        }, [status, percent]);

        const progressInfo = useProgressInfo(
            showInfo,
            type,
            percent,
            infoPosition,
            progressStatus,
            format,
            size
        );

        useEffect(() => {
            switch (progressStatus) {
                case "success":
                    setStrokeColor(tokens.color.bg.fill.fillSuccess);
                    break;
                case "exception":
                    setStrokeColor(tokens.color.bg.fill.fillDanger);
                    break;
                case "normal":
                default:
                    setStrokeColor(tokens.color.core.primary);
                    break;
            }
        }, [progressStatus]);

        return (
            <StyledProgress
                ref={ref}
                infoPosition={infoPosition}
                size={size}
                type={type}
                role="progressbar"
            >
                {showInfo && infoPosition === "top" && progressInfo}

                {type === "line" && (
                    <StyledProgressLine
                        strokeWidth={DEFAULT_STROKE_WIDTH_LINE}
                        trailWidth={DEFAULT_TRAIL_WIDTH_LINE}
                        strokeColor={strokeColor}
                        {...rest}
                    />
                )}

                {type === "circle" && (
                    <Circle
                        strokeWidth={DEFAULT_STROKE_WIDTH_CIRCLE}
                        trailWidth={DEFAULT_TRAIL_WIDTH_CIRCLE}
                        strokeColor={strokeColor}
                        {...rest}
                    />
                )}

                {showInfo && infoPosition !== "top" && progressInfo}
            </StyledProgress>
        );
    }
);

Progress.displayName = "Progress";

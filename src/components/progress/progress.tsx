import React, { forwardRef, useEffect, useMemo, useState } from "react";
import { theme } from "antd";
import { Line, Circle } from "rc-progress";
import { StyledProgress } from "./progress.styles";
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

        const { token } = theme.useToken();
        const [strokeColor, setStrokeColor] = useState(token.colorPrimary);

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
                    setStrokeColor(token.colorSuccess);
                    break;
                case "exception":
                    setStrokeColor(token.colorError);
                    break;
                case "normal":
                default:
                    setStrokeColor(token.colorPrimary);
                    break;
            }
        }, [progressStatus]);

        return (
            <StyledProgress
                ref={ref}
                infoPosition={infoPosition}
                size={size}
                type={type}
            >
                {showInfo && infoPosition === "top" && progressInfo}

                {type === "line" && (
                    <Line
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

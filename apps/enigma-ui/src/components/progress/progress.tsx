import React, { forwardRef } from "react";
import { Circle } from "rc-progress";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { SizeV2, CircleSizeHeightMappings } from "../../types/sizing";
import useProgressInfo from "./useProgressInfo";
import { StyledProgress, StyledProgressLine } from "./progress.styles";
import {
    InfoPosition,
    ProgressProps,
    ProgressType,
    CircleSize,
} from "./progress.types";

const DEFAULT_STROKE_WIDTH_LINE = 1;
const DEFAULT_TRAIL_WIDTH_LINE = 1;
const DEFAULT_STROKE_WIDTH_CIRCLE = 4;
const DEFAULT_TRAIL_WIDTH_CIRCLE = 4;
const DEFAULT_GAP_DEGREE_CIRCLE = 160;

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
    (props, ref) => {
        const {
            type = ProgressType.Line,
            showInfo = true,
            infoPosition = InfoPosition.Right,
            format = (num) => `${num}%`,
            circleSize = SizeV2.medium,
            customContent,
            isHalfCircle = false,
            ...rest
        } = props;
        const { percent = 0 } = rest;
        const CircleDimension = CircleSizeHeightMappings[circleSize];
        const tokens = useEnigmaToken();
        const strokeColor = tokens.color.core.primary;

        const progressInfo = useProgressInfo({
            showInfo: showInfo,
            type: type as ProgressType,
            percent: percent,
            infoPosition: infoPosition as InfoPosition,
            format: format,
            customContent: customContent,
            isHalfCircle: isHalfCircle,
            circleSize: circleSize as CircleSize,
        });

        return (
            <StyledProgress
                ref={ref}
                infoPosition={infoPosition as InfoPosition}
                size={CircleDimension}
                type={type as ProgressType}
                role="progress"
            >
                {showInfo &&
                    infoPosition === InfoPosition.TopFloat &&
                    progressInfo}

                {type === ProgressType.Line && (
                    <StyledProgressLine
                        strokeWidth={DEFAULT_STROKE_WIDTH_LINE}
                        trailWidth={DEFAULT_TRAIL_WIDTH_LINE}
                        strokeColor={strokeColor}
                        tokens={tokens}
                        {...rest}
                    />
                )}

                {type === ProgressType.Circle && (
                    <Circle
                        strokeWidth={DEFAULT_STROKE_WIDTH_CIRCLE}
                        trailWidth={DEFAULT_TRAIL_WIDTH_CIRCLE}
                        strokeColor={strokeColor}
                        gapDegree={isHalfCircle ? DEFAULT_GAP_DEGREE_CIRCLE : 0}
                        {...rest}
                    />
                )}

                {showInfo &&
                    infoPosition !== InfoPosition.TopFloat &&
                    progressInfo}
            </StyledProgress>
        );
    }
);

Progress.displayName = "Progress";

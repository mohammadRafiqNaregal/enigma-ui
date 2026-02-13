import React, { useMemo } from "react";
import { ChevronLeftOutlined } from "@phonepe/enigma-ui-icons";
import { useScrollEdges } from "@hooks/useScrollEdges";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { SizeV2 } from "@type/sizing";
import { Button } from "@components/button";
import {
    StyledStepIndicatorContainer,
    StyledStepIndicatorScrollIndicator,
    StyledStepIndicatorScrollWindow,
    StyledStepIndicatorRoot,
} from "./stepIndicator.styles";
import { type IStepIndicatorProps } from "./stepIndicator.types";
import { StepIndicatorItem } from "./stepIndicatorItem";
import { getStatus } from "./stepIndicator.util";
import { STEP_INDICATOR_MIN_WIDTH } from "./stepIndicator.constants";

export const StepIndicator = ({
    items = [],
    current = 0,
    size = SizeV2.small,
    ...props
}: IStepIndicatorProps) => {
    const token = useEnigmaToken();
    const [{ left, right }, scrollRef, contentRef] = useScrollEdges<
        HTMLDivElement,
        HTMLUListElement
    >();

    const StepIndicatorItems = useMemo(
        () =>
            items.map((item, index) => ({
                ...item,
                status: getStatus(item, index, current),
                noIcon: props.noIcon,
                size,
            })),
        [items, current, size]
    );

    const handleScroll = (direction: "left" | "right") => {
        const el = scrollRef.current;
        if (direction === "left")
            el?.scrollTo({
                left: el.scrollLeft - STEP_INDICATOR_MIN_WIDTH,
                behavior: "smooth",
            });
        if (direction === "right")
            el?.scrollTo({
                left: el.scrollLeft + STEP_INDICATOR_MIN_WIDTH,
                behavior: "smooth",
            });
    };

    return (
        <StyledStepIndicatorRoot>
            <StyledStepIndicatorScrollIndicator
                direction="left"
                show={left}
                token={token}
            >
                <Button
                    onClick={() => handleScroll("left")}
                    type="secondary"
                    shape="circle"
                    icon={
                        <ChevronLeftOutlined
                            size="small"
                            color={token.color.icon.default}
                        />
                    }
                />
            </StyledStepIndicatorScrollIndicator>

            <StyledStepIndicatorScrollWindow
                ref={scrollRef}
                aria-label="step-indicator-scroll-window"
            >
                <StyledStepIndicatorContainer
                    ref={contentRef}
                    token={token}
                    {...props}
                >
                    {StepIndicatorItems.map(({ id, ...props }) => (
                        <StepIndicatorItem key={id} {...props} />
                    ))}
                </StyledStepIndicatorContainer>
            </StyledStepIndicatorScrollWindow>

            <StyledStepIndicatorScrollIndicator
                direction="right"
                show={right}
                token={token}
            >
                <Button
                    shape="circle"
                    onClick={() => handleScroll("right")}
                    type="secondary"
                    icon={
                        <ChevronLeftOutlined
                            size="small"
                            color={token.color.icon.default}
                        />
                    }
                />
            </StyledStepIndicatorScrollIndicator>
        </StyledStepIndicatorRoot>
    );
};

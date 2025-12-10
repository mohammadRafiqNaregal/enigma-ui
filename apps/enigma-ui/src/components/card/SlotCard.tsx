import React, { forwardRef } from "react";
import { cx } from "@emotion/css";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { CardState, SlotCardProps } from "./card.types";
import { StyledCard, StyledCardContent } from "./card.styles";

const ENIGMA_CARD_CLASS = "enigma-card-slot";

export const SlotCard = forwardRef<HTMLDivElement, SlotCardProps>(
    (
        { state = CardState.default, content, width, className, ...rest },
        ref
    ) => {
        const token = useEnigmaToken();
        const isDisabled = state === CardState.disabled;

        return (
            <StyledCard
                ref={ref}
                state={state}
                token={token}
                width={width}
                className={cx(ENIGMA_CARD_CLASS, className)}
                {...rest}
            >
                <StyledCardContent
                    token={token}
                    hasHeader={false}
                    hasFooter={false}
                    isDisabled={isDisabled}
                >
                    {content}
                </StyledCardContent>
            </StyledCard>
        );
    }
);

SlotCard.displayName = "SlotCard";

export default SlotCard;

import React, { forwardRef } from "react";
import { cx } from "@emotion/css";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { useTextOverflow } from "@hooks/useTextOverflow";
import { Tooltip } from "@components/tooltip";
import { CardState, DefaultCardProps } from "./card.types";
import {
    StyledCard,
    StyledCardHeader,
    StyledLeadingIconSlot,
    StyledHeaderContent,
    StyledTrailingActionsSlot,
    StyledCardContent,
    StyledCardFooter,
    StyledHeadingText,
    StyledDescriptionText,
} from "./card.styles";

const ENIGMA_CARD_CLASS = "enigma-card-default";

export const DefaultCard = forwardRef<HTMLDivElement, DefaultCardProps>(
    (
        {
            state = CardState.default,
            header,
            content,
            footer,
            width,
            className,
            ...rest
        },
        ref
    ) => {
        const token = useEnigmaToken();

        const [headingRef, isHeadingOverflowing] =
            useTextOverflow<HTMLParagraphElement>(header?.heading);
        const [descriptionRef, isDescriptionOverflowing] =
            useTextOverflow<HTMLParagraphElement>(header?.description);

        const isDisabled = state === CardState.disabled;

        const renderLeadingIcon = () => {
            if (!header?.leadingIcon) return null;
            return (
                <StyledLeadingIconSlot token={token}>
                    {header.leadingIcon}
                </StyledLeadingIconSlot>
            );
        };

        const renderHeaderContent = () => {
            if (!header || (!header.heading && !header.description))
                return null;

            return (
                <StyledHeaderContent token={token}>
                    {header.heading ? (
                        <Tooltip
                            theme="light"
                            title={isHeadingOverflowing ? header.heading : ""}
                            placement="bottom"
                        >
                            <StyledHeadingText
                                ref={headingRef}
                                strong
                                level={1}
                                disabled={isDisabled}
                            >
                                {header.heading}
                            </StyledHeadingText>
                        </Tooltip>
                    ) : null}
                    {header.description ? (
                        <Tooltip
                            title={
                                isDescriptionOverflowing
                                    ? header.description
                                    : ""
                            }
                            theme="light"
                            placement="bottom"
                        >
                            <StyledDescriptionText
                                ref={descriptionRef}
                                level={2}
                                disabled={isDisabled}
                            >
                                {header.description}
                            </StyledDescriptionText>
                        </Tooltip>
                    ) : null}
                </StyledHeaderContent>
            );
        };

        const renderTrailingActions = () => {
            if (
                !header ||
                (!header.trailingAction && !header.trailingActionSecondary)
            )
                return null;

            return (
                <StyledTrailingActionsSlot token={token}>
                    {header.trailingAction ? (
                        <div>{header.trailingAction}</div>
                    ) : null}
                    {header.trailingActionSecondary ? (
                        <div>{header.trailingActionSecondary}</div>
                    ) : null}
                </StyledTrailingActionsSlot>
            );
        };

        const renderHeader = () => {
            if (!header) return null;

            return (
                <StyledCardHeader token={token}>
                    {renderLeadingIcon()}
                    {renderHeaderContent()}
                    {renderTrailingActions()}
                </StyledCardHeader>
            );
        };

        const renderContent = () => {
            if (!content) return null;

            return (
                <StyledCardContent
                    token={token}
                    hasHeader={!!header}
                    hasFooter={!!footer}
                    isDisabled={isDisabled}
                >
                    {content}
                </StyledCardContent>
            );
        };

        const renderFooter = () => {
            if (!footer) return null;

            return <StyledCardFooter token={token}>{footer}</StyledCardFooter>;
        };

        return (
            <StyledCard
                ref={ref}
                state={state}
                token={token}
                width={width}
                className={cx(ENIGMA_CARD_CLASS, className)}
                {...rest}
            >
                {renderHeader()}
                {renderContent()}
                {renderFooter()}
            </StyledCard>
        );
    }
);

DefaultCard.displayName = "DefaultCard";

export default DefaultCard;

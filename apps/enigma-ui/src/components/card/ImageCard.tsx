import React, { forwardRef } from "react";
import { cx } from "@emotion/css";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { useTextOverflow } from "@hooks/useTextOverflow";
import { Tooltip } from "@components/tooltip";
import { CardState, ImageCardProps } from "./card.types";
import {
    StyledCard,
    StyledCardImage,
    StyledImageCardHeader,
    StyledHeaderContent,
    StyledCardFooter,
    StyledHeadingText,
    StyledDescriptionText,
} from "./card.styles";

const ENIGMA_CARD_CLASS = "enigma-card-image";

export const ImageCard = forwardRef<HTMLDivElement, ImageCardProps>(
    (
        {
            state = CardState.default,
            imageSrc,
            imageAlt,
            heading,
            description,
            footer,
            width,
            className,
            ...rest
        },
        ref
    ) => {
        const token = useEnigmaToken();

        const [headingRef, isHeadingOverflowing] =
            useTextOverflow<HTMLParagraphElement>(heading);
        const [descriptionRef, isDescriptionOverflowing] =
            useTextOverflow<HTMLParagraphElement>(description);

        const isDisabled = state === CardState.disabled;

        const renderHeader = () => {
            if (!heading && !description) return null;

            return (
                <StyledImageCardHeader token={token}>
                    <StyledHeaderContent token={token}>
                        {heading ? (
                            <Tooltip
                                title={isHeadingOverflowing ? heading : ""}
                                placement="bottom"
                                theme="light"
                            >
                                <StyledHeadingText
                                    ref={headingRef}
                                    strong
                                    level={1}
                                    disabled={isDisabled}
                                >
                                    {heading}
                                </StyledHeadingText>
                            </Tooltip>
                        ) : null}
                        {description ? (
                            <Tooltip
                                title={
                                    isDescriptionOverflowing ? description : ""
                                }
                                placement="bottom"
                                theme="light"
                            >
                                <StyledDescriptionText
                                    ref={descriptionRef}
                                    level={2}
                                    disabled={isDisabled}
                                >
                                    {description}
                                </StyledDescriptionText>
                            </Tooltip>
                        ) : null}
                    </StyledHeaderContent>
                </StyledImageCardHeader>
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
                {imageSrc ? (
                    <StyledCardImage
                        token={token}
                        src={imageSrc}
                        alt={imageAlt || ""}
                    />
                ) : null}
                {renderHeader()}
                {renderFooter()}
            </StyledCard>
        );
    }
);

ImageCard.displayName = "ImageCard";

export default ImageCard;

import React, { forwardRef, useState } from "react";
import {
    XOutlined,
    CheckCircleOutlined,
    AlertTriangleOutlined,
    AlertCircleOutlined,
    InfoCircleOutlined,
} from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Text } from "@components/typography";
import {
    StyledAlert,
    StyledDescription,
    StyledIcon,
    StyledMessage,
    colorMappings,
    StyledActionsContainer,
    StyledCloseButton,
    StyledHeader,
    StyledMain,
} from "./alert.styles";
import { AlertProps } from "./alert.types";

const enum AlertType {
    SUCCESS = "success",
    WARNING = "warning",
    ERROR = "error",
    PRIMARY = "primary",
    NEUTRAL = "neutral",
}

const DESCRIPTION_CLASSNAME = "enigma-alert-description";

const getIcon = (type, token) => {
    const iconColor = colorMappings[type].iconColor;
    switch (type) {
        case AlertType.SUCCESS:
            return (
                <CheckCircleOutlined color={token.color.icon?.[iconColor]} />
            );
        case AlertType.WARNING:
            return (
                <AlertTriangleOutlined color={token.color.icon?.[iconColor]} />
            );
        case AlertType.PRIMARY:
        case AlertType.NEUTRAL:
            return <InfoCircleOutlined color={token.color.icon?.[iconColor]} />;
        case AlertType.ERROR:
        default:
            return (
                <AlertCircleOutlined color={token.color.icon?.[iconColor]} />
            );
    }
};

export const Alert = forwardRef<HTMLElement, AlertProps>(
    ({
        type = "neutral",
        description,
        message,
        closable = true,
        primaryAction,
        secondaryAction,
        id = "alert-actions",
        onClose,
        ...rest
    }) => {
        const token = useEnigmaToken();
        const [isClosed, setIsClosed] = useState(false);

        const handleClose = () => {
            setIsClosed(true);
            onClose?.();
        };

        if (isClosed) {
            return null;
        }

        const hasActions = !!(primaryAction || secondaryAction);

        return (
            <StyledAlert
                {...rest}
                type={type}
                role="alert"
                hasDescription={!!description}
                hasActions={hasActions}
                token={token}
            >
                <StyledIcon>{getIcon(type, token)}</StyledIcon>
                <StyledMain>
                    <StyledHeader token={token}>
                        <StyledMessage type={type} token={token}>
                            {message}
                        </StyledMessage>
                    </StyledHeader>
                    {description && (
                        <StyledDescription type={type} token={token}>
                            <Text className={DESCRIPTION_CLASSNAME}>
                                {description}
                            </Text>
                        </StyledDescription>
                    )}
                    {(primaryAction || secondaryAction) && (
                        <StyledActionsContainer token={token} data-testid={id}>
                            {primaryAction}
                            {secondaryAction}
                        </StyledActionsContainer>
                    )}
                </StyledMain>
                {closable && (
                    <StyledCloseButton onClick={handleClose} aria-label="close">
                        <XOutlined
                            color={
                                token.color.icon?.[
                                    colorMappings[type].iconColor
                                ]
                            }
                        />
                    </StyledCloseButton>
                )}
            </StyledAlert>
        );
    }
);

Alert.displayName = "Alert";

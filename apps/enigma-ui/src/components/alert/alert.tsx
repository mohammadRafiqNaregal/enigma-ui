import React, { forwardRef } from "react";
import {
    XOutlined,
    CheckCircleOutlined,
    AlertTriangleOutlined,
    AlertCircleOutlined,
} from "@phonepe/enigma-ui-icons";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
import { Text } from "@components/typography";
import {
    StyledAlert,
    StyledDescription,
    StyledIcon,
    StyledMessage,
    colorMappings,
} from "./alert.styles";
import { AlertProps } from "./alert.types";

const enum AlertType {
    SUCCESS = "success",
    WARNING = "warning",
    ERROR = "error",
    INFO = "info",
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
        case AlertType.ERROR:
        case AlertType.INFO:
        default:
            return (
                <AlertCircleOutlined color={token.color.icon?.[iconColor]} />
            );
    }
};

export const Alert = forwardRef<HTMLElement, AlertProps>(
    ({
        type = AlertType.ERROR,
        description,
        message,
        actionPlacement = "bottom",
        icon,
        action,
        closable,
        ...rest
    }) => {
        const token = useEnigmaToken();
        const iconColor = colorMappings[type].iconColor;
        const customCloseIcon = {
            "aria-label": "close",
            "closeIcon": <XOutlined color={token.color.icon?.[iconColor]} />,
        };
        return (
            <StyledAlert
                {...rest}
                message={
                    <StyledMessage type={type} token={token}>
                        {message}
                    </StyledMessage>
                }
                type={type}
                actionPlacement={actionPlacement}
                showIcon
                closable={closable ?? customCloseIcon}
                icon={<StyledIcon>{icon ?? getIcon(type, token)}</StyledIcon>}
                action={actionPlacement === "right" && action}
                description={
                    <StyledDescription type={type} token={token}>
                        <Text className={DESCRIPTION_CLASSNAME}>
                            {description}
                        </Text>
                        {actionPlacement === "bottom" && action}
                    </StyledDescription>
                }
            />
        );
    }
);

Alert.displayName = "Alert";

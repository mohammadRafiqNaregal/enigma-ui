type BaseAlertProps = {
    message: React.ReactNode;
    description?: React.ReactNode;
    type?: "primary" | "neutral" | "success" | "warning" | "error";
    closable?: boolean;
    id?: string;
    onClose?: () => void;
};

type ActionProps = {
    primaryAction?: React.ReactNode;
    secondaryAction?: React.ReactNode;
};

export type AlertProps = BaseAlertProps & ActionProps;

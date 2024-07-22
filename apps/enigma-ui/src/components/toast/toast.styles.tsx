import { css } from "@emotion/css";
import { AliasToken } from "antd/es/theme/internal";

export const styledNotificationClass = (token: AliasToken) => {
    return css`
        &&&& {
            padding: ${token.padding}px;
        }
    `;
};

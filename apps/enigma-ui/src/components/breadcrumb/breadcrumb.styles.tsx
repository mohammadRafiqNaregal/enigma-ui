import styled from "@emotion/styled";
import { Breadcrumb } from "antd";
import { AliasToken } from "antd/es/theme/internal";

export const getStyledBreadcrumb = (
    highlightLast: boolean,
    token: AliasToken
) => styled(Breadcrumb)`
    display: block;
    margin-top: 6px;

    ol {
        align-items: center;
        li:last-child:not(:first-of-type) .enigma-breadcrumb-link {
            color: ${highlightLast
                ? token.colorLink
                : token.colorTextDescription};

            :hover {
                background-color: ${highlightLast
                    ? token.colorPrimaryBgHover
                    : token.colorBgTextHover};
            }
        }
    }
`;

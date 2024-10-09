import React, { useContext, useMemo } from "react";
import { flatten } from "flat";
import { css } from "@emotion/css";
import { EnigmaContext } from "@providers/enigmaContext";
import { ConsumerTokens } from "@type/tokens";
import { ITableColumn, Table } from "@components/table";

interface IToken {
    token: string;
    value: string | number;
    id: number;
}

interface ITokenUsageTableProps {
    tokens?: string[];
}

const tableColumns: ITableColumn<IToken>[] = [
    {
        id: "token",
        title: "Token",
        dataKey: "token",
    },
    {
        id: "default-value",
        title: "Default Value",
        renderer: ({ value }) => {
            return (
                <div
                    style={{
                        display: "flex",
                        gap: "12px",
                    }}
                >
                    <div
                        style={{
                            width: "20px",
                            height: "20px",
                            backgroundColor: CSS.supports(
                                "color",
                                value as string
                            )
                                ? (value as string)
                                : undefined,
                        }}
                    ></div>
                    <span>{value}</span>
                </div>
            );
        },
    },
];

export const TokensUsageTable = ({ tokens }: ITokenUsageTableProps) => {
    const enigmaTokens = useContext(EnigmaContext);

    const consumerTokens: IToken[] = useMemo(() => {
        const componentTokens = flatten<
            ConsumerTokens,
            Record<string, string | number>
        >(enigmaTokens);

        return (tokens ?? Object.keys(componentTokens)).map((token, idx) => ({
            token,
            value: componentTokens[token],
            id: idx,
        }));
    }, [enigmaTokens, tokens]);

    return (
        <Table<IToken>
            // Required for overriding storybook styles
            className={css`
                &&&& {
                    margin: 0;
                    th,
                    tr,
                    td {
                        border-left: none;
                        border-right: none;
                        border-top: none;
                    }

                    th {
                        div {
                            font-family: Inter, sans-serif;
                            font-size: 12px;
                        }
                    }
                }
            `}
            data={consumerTokens}
            columns={tableColumns}
            rowUniqueKey="id"
        ></Table>
    );
};

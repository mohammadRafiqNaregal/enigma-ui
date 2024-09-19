import { useMemo } from "react";
import { theme } from "antd";
import { deepMergeTokens } from "@utils/themeUtils";
import { EnigmaTokens } from "@type/tokens";
import { internalTokens } from "@constants/tokens";
import { useConsumerToken } from "./useConsumerToken";

const { useToken: useAntdToken } = theme;

export const useEnigmaToken = (): EnigmaTokens => {
    const { token: antdToken } = useAntdToken();
    const consumerTokens = useConsumerToken();

    return useMemo(
        () =>
            deepMergeTokens<EnigmaTokens>(
                {},
                antdToken,
                consumerTokens,
                internalTokens
            ),
        [consumerTokens]
    );
};

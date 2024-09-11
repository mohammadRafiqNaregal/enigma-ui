import { useContext, useMemo } from "react";
import { theme } from "antd";
import { EnigmaContext } from "@providers/enigmaContext";
import { deepMergeTokens } from "@utils/themeUtils";
import { EnigmaTokens } from "@type/tokens";
import { internalTokens } from "@constants/tokens";

const { useToken: useAntdToken } = theme;

export const useEnigmaToken = (): EnigmaTokens => {
    const { token: antdToken } = useAntdToken();
    const consumerTokens = useContext(EnigmaContext);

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

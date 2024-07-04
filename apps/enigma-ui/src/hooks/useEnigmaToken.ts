import { theme } from "antd";
import { EnigmaTokens } from "@type/tokens";

const { useToken: useAntdToken } = theme;

// TODO: Expose enigma tokens using react context
export const useEnigmaToken = () => {
    const { token } = useAntdToken();
    return token as EnigmaTokens;
};

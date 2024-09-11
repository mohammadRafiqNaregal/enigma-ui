import { ConsumerTokens } from "@type/tokens";
import { useEnigmaToken } from "./useEnigmaToken";

// TODO: Exposing this hook instead of `useEnigmaToken` so that only Consumer tokens are exposed and not all the internal tokens

export const useConsumerToken = (): ConsumerTokens => {
    return useEnigmaToken();
};

import merge from "lodash/merge";
import { ComponentTokens } from "@type/tokens";

export function mergeComponentTokens(
    defaultTokens: ComponentTokens,
    customTokens: ComponentTokens = {}
): ComponentTokens {
    return merge(defaultTokens, customTokens);
}

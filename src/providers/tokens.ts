import { theme } from "antd";
import { MapToken } from "antd/es/theme/interface";
const { defaultSeed: seedTokens } = theme;

/**
 * Note:
 * seedToken is base
 * mapToken extends seedToken
 * aliasToken extends mapToken
 * see definitions: https://github.com/ant-design/ant-design/blob/master/components/theme/themes/seed.ts
 * For more refer: https://ant.design/docs/react/customize-theme#design-token
 */

seedTokens.colorPrimary = "#5f259f";
seedTokens.colorLink = "#5f259f";

/**
 * Derived from seed token
 * {@link https://ant.design/docs/react/customize-theme#map-token From official docs}
 *
 * Override these values here. After AntD derives mapTokens from specified algorithm using seedToken
 * these values will be overwritten
 */
const mapTokens: Partial<MapToken> = {
    fontSizeHeading1: 30,
    fontSizeHeading2: 24,
    fontSizeHeading3: 20,
    fontSizeHeading4: 16,
    fontSizeHeading5: 14,
};

export { seedTokens, mapTokens };

# Customize Theme

> An overview of themes and how it is used / extended

This component library is derived from [Ant Design 5](https://ant.design/). Hence we follow the theme conventions of AntD and also since it's dynamic in nature and it is not recommended to use a different theming foundation.

### Theme

Theme refers to the look and feel of the components, for example colors, sizes, spacings, layouts etc.

There can be different themes for example light, dark, or based on use cases like - Growth, Merchant, Wealth etc.

Theme is documented in Figma etc.

### Design Tokens

or simply put Tokens, are a way to connect theme specifications to a component attribute.

For example `colorPrimary`

-   holds the primary color information for us.
-   It holds the information provided by theme specification and applies it to components (wherever referenced).
-   Updating the `colorPrimary` should update all the places wherever it is used, so it acts as a control handle, which removes the need of updating each component separately.

There are 3 kinds of design tokens available

-   Seed tokens - primary values. For example - `colorPrimary`
-   Map tokens - derived from seed tokens. For example - `colorPrimaryHover`, `colorPrimaryBg`
-   Alias tokens - third category of tokens used to control common styles. For example - `colorLink`, `boxShadow`

### Algorithms

Algorithms are functions that take in seed tokens and generate map tokens. For example - calculating a gradient color palette from a basic color. By default, there are 3 algorithms provided - `defaultAlgorithm`, `darkAlgorithm` and `compactAlgorithm`

_Note: We do not expose provision for custom algorithm for the users of this component library_

<br/>
<div align="center">
  <img src="./assets/DesignTokens.png" />
</div>

For more detailed description and API, please refer - [Customize Theme / Design Token](https://ant.design/docs/react/customize-theme#design-token)

## How to customize theme

It is mandatory to wrap application with `ThemeProvider` in order for theme to take effect.

#### For users of component library

Pass the tokens to `ThemeProvider` with desired values. See the list of available tokens - <https://ant.design/docs/react/customize-theme#api>

The `theme` accepts two values - `default | dark` and applies the algorithm internally to calculate map and alias tokens.

```javascript
<ThemeProvider
    theme="dark"
    tokens={{
        colorPrimary: "green",
    }}
>
    <App />
</ThemeProvider>
```

#### For creating new components

Do not use the values like color and fontSizes directly, instead make use of design-tokens only. Refer to already implemented components for help.

Token values can be modified in - [src/providers/tokens.ts](/src/providers/tokens.ts)

A hook `useEnigmaToken` is provided to read values into the component

```javascript

import { useEnigmaToken } from "@hooks/useEnigmaToken";

const Link = forwardRef<HTMLElement, LinkProps>(
    ({ children, style = {}, ...rest }, ref) => {
        const token = useEnigmaToken();
        return (
            <AntDLink
                style={{ ...style, fontSize: `${token.fontSizeSM}px` }}
                ref={ref}
                {...rest}
            >
                {children}
            </AntDLink>
        );
    }
);
```

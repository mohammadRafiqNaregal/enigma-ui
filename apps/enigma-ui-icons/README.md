### Enigma UI Icons

> Icons library for Enigma UI `@phonepe/enigma-ui-icons`

#### Usage

Install with `npm i or yarn add @phonepe/enigma-ui-icons`

```ts
import { ActivityHeartOutlined } from "@phonepe/enigma-ui-icons";

// React code
<ActivityHeartOutlined size={16} />;
// React code
```

#### Summary

-   Converts any SVG into react-component (typescript)
-   These components can be bundled into a library using Rollup and shipped to other projects.
-   Custom type `EnigmaIconProps` added to extend default SVG props
-   props
    -   `color: string` - to apply color of choice, supports `currentColor`
    -   `size: number` - to change icon size, default size is 24

#### How does it work

![icons-workflow](./assets/icons-workflow.png)

Raw SVGs gets transformed into typescript react components and bundled

#### Flattening Icons folder

We're providing custom [flattenIcon.cjs](./flattenIcon.cjs) to flatten the sub folder and main folder icons to single folder (flatIcons at root level which will not be committed to git) for easy level of import access.

##### Transform

We're using [@svgr/cli](https://www.npmjs.com/package/@svgr/cli) to convert svg files into react-component.

We're providing custom [template.cjs](./src/template.cjs) to add `EnigmaIconProp` (defined in [src/icon.types.ts](./src/icon.types.ts)) as a type for all the SVG components. svgr uses this template as a base and autofills all the information (coming from babel) to generate the component code. After template is filled, `{{Icon}}.tsx` is created in `src/icons/` folder. svgr also generates an `index.ts` in the same folder which lists entries for each icon.

The name of icons svg files should be all small case separated by hyphens, which will be converted to camel case. For eg. activity-outlined.svg will be converted to ActivityOutlined.tsx and can be imported by the same name. To differentiate between variants we can use the trail, for eg. _activity-outlined.svg_ and _activity-filled.svg_

`src/icons/` folder contains `{{Icon}}.tsx` files and `index.ts` (to export all the icon components). **This folder is never committed to source code**. We read all the icons using `index.ts` which serves as entrypoint for rollup.

##### Bundle

We're using rollup for bundling of the library. The entrypoint is `src/icons/index.ts` and the output is `dist` folder on root. We also export type definitions. The export is done only in ESM.

##### Misc files

1. [.svgo.yml](./.svgo.yml) -
   svgr under the hood uses [svgo](https://www.npmjs.com/package/svgo) to optimise svgs, we ran into problems about preserving width, height and viewBox properties. The library by default removes viewBox, which causes scaling and resizing issue. There is an huge open discussion https://github.com/svg/svgo/issues/1128. It is a good idea to disable (_removeViewBox_ plugin) it and we do it using .svgo.yml

2. [.svgrrc.json](./.svgrrc.json) -
   It is svgr config file, used to tweak how svgr generates components. Also used to update svg component's props and attributes.

_Notice_, we have a rule for #000 but not for 'black', as a color it is also a valid value. If there are colorNames in the original svg, svgo [converts](https://github.com/svg/svgo/blob/main/plugins/convertColors.js) them to hex equivalent, that's why we only have rule for hex value.

#### How to add an Icon

-   Put your icon into `icons/` directory
-   pnpm transform converts it into a react component
-   pnpm publish bundles it into a package and publishes to artifactory

#### Tests and Quality checks

-   SVG file tests (input)
    -   validate file name pattern
    -   validate `width`, `height`, `viewBox` and `fill` attributes
    -   svg should only be of black color, by validating fills and strokes
-   Icons tests (output)
    -   validate number of generated components (should match number of svg files)
    -   validate default rendered size
    -   validate `size` and `color` props
-   SonarQube
    -   project url - https://sonarqube-internal.phonepe.com/dashboard?id=phonepe%3Aenigma_ui_icons&pullRequest=2

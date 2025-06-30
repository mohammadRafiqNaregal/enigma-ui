# PhonePe Component Library

Enigma UI is created with the goal of ensuring a consistent design language across B2B applications within PhonePe and It includes a comprehensive collection of prebuilt components that are ready for use in production right out of the box. The library offers a diverse range of components that can be easily combined to build complex user interfaces while adhering to best practices.

Enigma UI is beautiful by design and features a suite of customization options that make it easy to implement your own custom theme. Components are not built from scratch, instead leverage antd.

Tech stack

-   [Webpack](https://webpack.js.org/)
-   [TypeScript](https://www.typescriptlang.org/)
-   [Emotion](https://emotion.sh/docs/styled)

Important Links

-   [Designs](https://www.figma.com/file/J3PfBpOw7LSrBrWJ8iafWP/Web-Design-System?node-id=205%3A2&mode=dev)
-   [Rosey Components](https://stage-rosey-nb6.phonepe.com/components/web-platforms/enigma-ui/stage-drove/21c0e5f5-6082-46d2-b8a5-a971b7ee011e)
-   [Enigma-UI](https://enigma-ui.nixy.stg-drove.phonepe.nb6/)
-   [Roadmap Tracker](https://docs.google.com/spreadsheets/d/1K9TziUR2Jy-gRhTrE3nyipZO3f02NnqNwGOhlKu1UaA/edit#gid=1115838130)

It also features:

-   [Storybook](https://storybook.js.org/) to help you create and show off your components
-   [Jest](https://jestjs.io/) and [React Testing Library](https://github.com/testing-library/react-testing-library) enabling testing of the components

## Guidelines for Starting a new B2B project

The process for initiating a new B2B project involves several important steps to ensure a seamless and collaborative development process. Here's a detailed explanation of the process:

### Design System Reference:

The process begins with the designers referencing the [Design System](https://www.figma.com/file/J3PfBpOw7LSrBrWJ8iafWP/Web-Design-System?node-id=205%3A2&mode=dev). This design system serves as a comprehensive guide that outlines the visual and interactive design elements, standards, and guidelines that should be followed throughout the project. It includes details on typography, color schemes, UI components, layout patterns, and other design-related aspects. POC from design system are `Subhankar Das <subhankar.das2@phonepe.com>` and `Saurabh kumar <saurabh.kumar7@phonepe.com>`

### Utilizing Enigma-UI Components:

Developers are encouraged to use the components provided by Enigma-UI. Enigma-UI is a prebuilt component library that offers a wide range of components and tools for building user interfaces. These components are designed to be consistent with the design system and are ready for use in production environments. By utilizing Enigma-UI components, developers can maintain design consistency and save development time.

### Utilizing Enigma-UI-Icons:

https://confluence.phonepe.com/confluence/display/WP/Enigma+UI+Icons

### Requesting Missing Components or Variants:

If a developer encounters a situation where a specific component or variant is required for the project but is not available in the Enigma-UI library, they have the option to raise a Merge Request (MR) or feature request. This MR request should include details about the missing component or variant, its functionality, and how it aligns with the project's requirements. The request will typically go through a review and approval process.

Note: We highly recommend using styled-components for styling React components in our project. This approach offers a streamlined and effective method for managing styles within the component's scope. It's noteworthy that we have exclusively utilized styled-components throughout the project, and if you encounter any scenarios where using styled components seems challenging, please don't hesitate to seek assistance.

By following this process, the development of B2B projects can maintain a strong alignment with the established design system, ensuring design consistency and efficiency. Additionally, developers can actively contribute to the improvement and expansion of the Enigma-UI component library, making it more robust and tailored to the needs of the organization. This collaborative approach helps streamline the development process and create user interfaces that adhere to best practices.

## Development

### Storybook

To run a live-reload Storybook server on your local machine:

```
pnpm run storybook
```

To export your Storybook as static files:

```
pnpm run build-storybook
```

### Testing

```
pnpm run test
```

### Building

```
pnpm run build
```

### Formatting

```
pnpm run format
```

### Generating New Components

We've included a handy NodeJS util file under `util` called `createComponent.js`. Instead of copy pasting components to create a new component, you can instead run this command to generate all the files you need to start building out a new component. To use it:

```
pnpm run generate YourComponentName
```

This will generate:

```
/src
  /YourComponentName
    YourComponentName.tsx
    YourComponentName.stories.tsx
    YourComponentName.tests.tsx
    YourComponentName.types.ts
    YourComponentName.styles.tsx
    index.ts
```

The default templates for each file can be modified under `util/templates`.

Don't forget to add the component to your `index.ts` exports if you want the library to export the component!

### Testing New Components

```
pnpm run start
```

### Commits

configure Git to use the custom commit message template by running the following command:

```
git config --global commit.template .gitmessage
```

Run the following Git configuration command to set VSCode as the default editor for Git commit messages:

```
git config --global core.editor "code --wait"
```

To create a commit, use the following command:

```
git commit
```

Now, when you create a Git commit using the git commit command, Git will open the commit message in VSCode.

### Installing Component Library Locally

Let's say you have another project (`test-app`) on your machine that you want to try installing the component library into without having to first publish the component library. In the `test-app` directory, you can run:

```
pnpm i --save ../enigma-ui
```

which will install the local component library as a dependency in `test-app`. It'll then appear as a dependency in `package.json` like:

```
  ...
  "dependencies": {
    ...
    "enigma-ui": "file:../enigma-ui",
    ...
  },
  ...
```

Your components can then be imported and used in that project.

**NOTE**: After installing the component library locally, you may run into:

```
Invalid hook call. Hooks can only be called inside of the body of a function component. This could happen for one of the following reasons:

You might have mismatching versions of React and the renderer (such as React DOM)
You might be breaking the Rules of Hooks
You might have more than one copy of React in the same app See for tips about how to debug and fix this problem.
```

This is the most commonly encountered problem people face when installing the library locally. This is most likely due to the third reason: `You might have more than one copy of React in the app`.

Normally when a library is published, dev dependencies are excluded. However, when the library is symlinked, all local dev depdendencies are persisted in the libraries `node_modules` (includes React). Your bundler may see two versions of React, one in the consuming app and one in the symlinked library. The solution is to have the component library use the React version in the consuming app. So from your component library folder, run:

```
pnpm link ../test-app/node_modules/react
```

**OR**, if you are using Webpack in app you can follow [this GitHub comment](https://github.com/facebook/react/issues/13991#issuecomment-435587809).

Read more about this issue [here](https://reactjs.org/warnings/invalid-hook-call-warning.html).

## Usage

### ThemeProvider

First, you'll need to wrap the application with ThemeProvider distributed by the package. This should be done at the root of your project (in `App.tsx` of your React app) and will look like:

```tsx
const App = () => {
  return (
    <div className="App">
        <ThemeProvider>
          {children}
        </ThemeProvider>
    </div>
  );
}

...
```

### Components

Usage of components (after the library installed as a dependency into another project) will look like:

```TSX
import * as React from 'react';
import {Button} from '@phonepe/enigma-ui;

export default function MyApp() {
  return (
    <div>
      <h1>Hello I'm consuming the PhonePe component library</h1>
      <Button >Hello World</Button>
    </div>
  );
}

```

## Additional Help

### Custom Theme

enigma-ui provides a way to customize the theme

```TSX
import {ThemeProvider} from "@phonepe/enigma-ui;

const theme = {
    colorPrimary: "#007bff",
    //...other variables
};

function App({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

```

[**Read the LLD for more details ▸**](https://docs.google.com/document/d/1kHkh7VphqrjEzHzksqnR53C9jItRE03VMafwyvgAAYI/edit)

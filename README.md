# PhonePe Component Library

This project skeleton was created to have a common design language in PhonePe for B2B applications and It includes a comprehensive collection of prebuilt components that are ready for use in production right out of the box. The library offers a diverse range of components that can be easily combined to build complex user interfaces while adhering to accessibility best practices.

Phonepe UI is beautiful by design and features a suite of customization options that make it easy to implement your own custom theme. Components are not built from scratch, instead leverage antd. Tech used while building this component library

-   [Webpack](https://webpack.js.org/)
-   [TypeScript](https://www.typescriptlang.org/)
-   [Emotion](https://emotion.sh/docs/styled)

It also features:

-   [Storybook](https://storybook.js.org/) to help you create and show off your components
-   [Jest](https://jestjs.io/) and [React Testing Library](https://github.com/testing-library/react-testing-library) enabling testing of the components

[**Read the LLD for more details ▸**](https://docs.google.com/document/d/1kHkh7VphqrjEzHzksqnR53C9jItRE03VMafwyvgAAYI/edit)

## Development

### Testing

```
yarn run test
```

### Building

```
yarn run build
```

### Storybook

To run a live-reload Storybook server on your local machine:

```
yarn run storybook
```

To export your Storybook as static files:

```
yarn run build-storybook
```

### Generating New Components

We've included a handy NodeJS util file under `util` called `createComponent.js`. Instead of copy pasting components to create a new component, you can instead run this command to generate all the files you need to start building out a new component. To use it:

```
yarn run generate YourComponentName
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
yarn run start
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

Runs the app in the development mode.\
Open [http://localhost:8080](http://localhost:8080) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.
Add your component in examples/index.tsx

### Installing Component Library Locally

Let's say you have another project (`test-app`) on your machine that you want to try installing the component library into without having to first publish the component library. In the `test-app` directory, you can run:

```
yarn i --save ../enigma-ui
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
yarn link ../test-app/node_modules/react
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
  colors: {
    primary: "#007bff",
    secondary: "#6c757d",
    background: "#ffffff",
    // ...other color variables
  },
  typography: {
    fontFamily: "Arial, sans-serif",
    fontSize: "16px",
    // ...other typography variables
  }
};

function App({ children }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

```

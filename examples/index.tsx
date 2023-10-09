import React from "react";
import { Divider } from "antd";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@src/index";
import { ButtonApplication } from "./components/button";
import { CheckboxApplication } from "./components/checkbox";
import { InputApplication } from "./components/input";
import { RadioApplication } from "./components/radio";

const root = createRoot(document.getElementById("root") as HTMLElement);

root.render(
    <React.StrictMode>
        <ThemeProvider>
            <InputApplication />

            <Divider orientation="left">Button</Divider>

            <ButtonApplication />

            <Divider orientation="left">Checkbox</Divider>

            <CheckboxApplication />

            <Divider orientation="left">Radio</Divider>

            <RadioApplication />
        </ThemeProvider>
    </React.StrictMode>
);

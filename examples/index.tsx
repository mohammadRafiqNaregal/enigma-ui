import React from "react";
import { Divider } from "antd";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@src/index";
import { ButtonApplication } from "./components/button";
import { InputApplication } from "./components/input";

const root = createRoot(document.getElementById("root") as HTMLElement);

root.render(
    <React.StrictMode>
        <ThemeProvider>
            <InputApplication />

            <Divider orientation="left">Button</Divider>

            <ButtonApplication />
        </ThemeProvider>
    </React.StrictMode>
);

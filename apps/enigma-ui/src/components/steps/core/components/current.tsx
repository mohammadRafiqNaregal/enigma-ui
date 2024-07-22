import React from "react";
import { useEnigmaToken } from "@hooks/useEnigmaToken";
export const CurrentMark = (props) => {
    const token = useEnigmaToken();
    return (
        <svg
            {...props}
            width="24"
            height="24"
            viewBox="5 5 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            transform="translate(-8 -8)"
        >
            <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M19.9999 7.99998C13.3725 7.99998 7.99992 13.3726 7.99992 20C7.99992 26.6274 13.3725 32 19.9999 32C26.6273 32 31.9999 26.6274 31.9999 20C31.9999 13.3726 26.6273 7.99998 19.9999 7.99998ZM5.33325 20C5.33325 11.8998 11.8997 5.33331 19.9999 5.33331C28.1001 5.33331 34.6666 11.8998 34.6666 20C34.6666 28.1002 28.1001 34.6666 19.9999 34.6666C11.8997 34.6666 5.33325 28.1002 5.33325 20Z"
                fill={token.colorPrimary}
            />
            <rect
                x="12"
                y="12"
                width="16"
                height="16"
                rx="8"
                fill={token.colorPrimary}
            />
        </svg>
    );
};

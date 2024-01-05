import React, { ReactNode } from "react";
import { defaultLoader, loaderWrapper } from "@components/table/table.styles";

function TableLoader({ children }: { children: ReactNode }) {
    return (
        <div className={loaderWrapper}>
            <div className={defaultLoader}>{children}</div>
        </div>
    );
}

export default TableLoader;

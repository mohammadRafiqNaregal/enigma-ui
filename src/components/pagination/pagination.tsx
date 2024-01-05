import React from "react";
import { Pagination as AntDPagination } from "antd";
import { PaginationProps } from "./pagination.types";

export const Pagination = (props: PaginationProps) => {
    return <AntDPagination {...props}></AntDPagination>;
};

Pagination.displayName = "Pagination";

import { useEffect, useState } from "react";
import remove from "lodash/remove";
import { Direction, IPage, ITableColumn, SortingState } from "../table.types";

export interface IDeveloper {
    name: string;
    status: boolean;
    id: number;
    age: number;
    address: string;
    zipCode: string;
    team: string;
}

function getMockTableData(size: number = 10) {
    const data: IDeveloper[] = [];
    for (let index = 0; index < size; index++) {
        data.push({
            id: index + 1,
            name: `Dev ${index + 1}`,
            status: index % 2 === 0,
            age: 32 + index,
            address: `10 Downing Street ${index + 1}`,
            zipCode: `56003${index + 1}`,
            team: `EDS-${index + 1}`,
        });
    }
    return data;
}

const TABLE_COLUMNS: ITableColumn<IDeveloper>[] = [
    {
        id: "id",
        title: "ID",
        dataKey: "id",
        sortable: true,
    },
    {
        id: "name",
        title: "Name",
        dataKey: "name",
        sortable: true,
    },
    {
        id: "status",
        title: "Status",
        renderer: (developer) => (developer.status ? "Active" : "Inactive"),
        sortable: true,
    },
    {
        id: "age",
        title: "Age",
        dataKey: "age",
        textRenderer: (age) => `${age} years old`,
        sortable: true,
    },
    {
        id: "address",
        title: "Address",
        dataKey: "address",
        sortable: true,
    },
    {
        id: "zipcode",
        title: "Zipcode",
        dataKey: "zipCode",
        sortable: true,
    },
    {
        id: "team",
        title: "Team",
        dataKey: "team",
        sortable: true,
    },
];

const DEFAULT_PAGINATION_STATE = {
    totalRows: 40,
    pageSize: 10,
    pageNumber: 1,
    showSizeChanger: false,
};

export function useTableMock(
    dataSize = 10,
    onSort?: (
        data: IDeveloper[],
        column: ITableColumn<IDeveloper>,
        direction: Direction
    ) => IDeveloper[]
) {
    const [pagination, setPagination] = useState(DEFAULT_PAGINATION_STATE);
    const [isLoading, setIsLoading] = useState(true);
    const [developers, setDevelopers] = useState(getMockTableData(dataSize));
    const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);

    const fetchDevelopers = (
        pageNumber: number,
        pageSize: number,
        sortingState?: SortingState
    ) => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            const mockDeveloper = getMockTableData(pageNumber * pageSize).slice(
                (pageNumber - 1) * pageSize
            );
            setDevelopers(
                sortingState && onSort
                    ? onSort(
                          mockDeveloper,
                          TABLE_COLUMNS[sortingState.columnIndex],
                          sortingState.direction
                      )
                    : mockDeveloper
            );
        }, 1000);
    };

    const onPageChange = (
        { pageNumber, pageSize }: IPage,
        sortingState?: SortingState
    ) => {
        setPagination((page) => ({ ...page, pageNumber, pageSize }));
        fetchDevelopers(pageNumber, pageSize, sortingState);
    };

    const updateHiddenColumns = (columnId: string) => {
        setHiddenColumns((_hiddenColumns) => {
            const isHidden = _hiddenColumns.includes(columnId);
            if (isHidden) {
                remove(_hiddenColumns, (column) => column === columnId);
            } else {
                _hiddenColumns.push(columnId);
            }
            return [..._hiddenColumns];
        });
    };
    const handleSort = (direction: Direction, columnId?: string) => {
        if (onSort) {
            const column = TABLE_COLUMNS.filter((col) => col.id == columnId)[0];
            const sortedData = onSort?.(developers, column, direction);
            setDevelopers(sortedData || developers);
        }
    };
    useEffect(() => {
        fetchDevelopers(
            DEFAULT_PAGINATION_STATE.pageNumber,
            DEFAULT_PAGINATION_STATE.pageSize
        );
    }, []);

    return {
        pagination,
        isLoading,
        onPageChange,
        developers,
        columns: TABLE_COLUMNS,
        hiddenColumns,
        updateHiddenColumns,
        handleSort: onSort && handleSort,
    };
}

/* eslint-disable */
// @ts-nocheck
import React from "react";
import { useGlobalFilter, usePagination, useSortBy, useTable } from "react-table";
import DataPagination from "./TablePagination";

interface TableData {
  data: any;
  columns: any;
  title: string;
}

type DefaultProps = {
  placeholder?: string;
};

const tableDefaultProps = {
  placeholder: "Filter by cohort, program, and rating",
} as DefaultProps;

function DataTable({ data, columns, title, placeholder }: TableData & DefaultProps) {
  const sortedData = React.useMemo(() => [...data], [data]);
  const sortedColumns = React.useMemo(() => [...columns], [columns]);

  const tableInstance = useTable(
    { data: sortedData, columns: sortedColumns, initialState: { pageSize: 3 } },
    useGlobalFilter,
    useSortBy,
    usePagination
  );

  const {
    getTableProps,
    setGlobalFilter,
    getTableBodyProps,
    page,
    nextPage,
    previousPage,
    canPreviousPage,
    canNextPage,
    gotoPage,
    pageCount,
    setPageSize,
    pageOptions,
    headerGroups,
    prepareRow,
    state,
  } = tableInstance;

  // @ts-ignore
  const { globalFilter, pageIndex, pageSize } = state;

  return (
    <div className="bg-white shadow-md px-5 py-8 rounded-md w-full mx-auto lg:w-[80%] lg:ml-60 mb-10">
      <div className="flex items-center justify-between pb-6">
        <h2 className="text-gray-800 dark:text-black font-semibold text-xl">{title}</h2>
        <input
          defaultValue={globalFilter || ""}
          placeholder={placeholder}
          className="border-gray-300 dark:bg-dark-tertiary dark:text-black border py-2 mt-4 rounded outline-none px-5 font-sans text-xs w-52 md:w-96"
          onChange={(e) => setGlobalFilter(e.target.value)}
        />
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full leading-normal border" {...getTableProps()}>
          <thead className="bg-black text-white">
            {headerGroups.map((headerGroup) => {
              const { key, ...restHeaderGroupProps } = headerGroup.getHeaderGroupProps();
              return (
                <tr key={key} {...restHeaderGroupProps}>
                  {headerGroup.headers.map((column) => {
                    const { key: columnKey, ...restColumnProps } = column.getHeaderProps(
                      column.getSortByToggleProps()
                    );
                    return (
                      <th
                        key={columnKey}
                        className={column.isSorted ? "sort-asc thead p-3" : "thead p-3"}
                        {...restColumnProps}
                      >
                        {column.render("Header")}
                      </th>
                    );
                  })}
                </tr>
              );
            })}
          </thead>
          <tbody {...getTableBodyProps()}>
            {data.length !== 0 ? (
              page.map((row) => {
                prepareRow(row);
                const rowTheme = row.index % 2 !== 0 ? "bg-light-bg dark:bg-gray-50" : "bg-white dark:bg-dark-bg";
                const { key: rowKey, ...restRowProps } = row.getRowProps();
                return (
                  <tr key={rowKey} className={`${rowTheme} border`} {...restRowProps}>
                    {row.cells.map((cell) => {
                      const { key: cellKey, ...restCellProps } = cell.getCellProps();
                      return (
                        <td key={cellKey} className="data-cell p-2 border" {...restCellProps}>
                          {typeof cell.value === "string" &&
                          (cell.value.startsWith("http://") || cell.value.startsWith("https://")) ? (
                            <img src={cell.value} alt="preview" className="w-12 h-12 object-cover rounded-md" />
                          ) : (
                            cell.render("Cell")
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={columns.length}>
                  <div className="mt-6 bg-red-100 border-red-400 text-red-700 text-center text-xl border px-4 py-3 rounded relative my-5">
                    {"No data currently"}
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
        <DataPagination
          pageOptions={pageOptions}
          canNextPage={canNextPage}
          gotoPage={gotoPage}
          columnLength={columns.length}
          canPreviousPage={canPreviousPage}
          pageSize={pageSize}
          setPageSize={setPageSize}
          previousPage={previousPage}
          nextPage={nextPage}
          pageCount={pageCount}
          pageIndex={pageIndex}
        />
      </div>
    </div>
  );
}

export default DataTable;

import React, { ReactElement, ReactNode } from 'react';

export interface CellConfig<RowData> {
  id: string;
  name: string;
  propKey?: keyof RowData;
  sortable?: boolean;
  renderCell?: (d: RowData, name: string | number) => ReactElement;
  renderHeader?: (name: string | number) => ReactElement;
  align?: 'center' | 'inherit' | 'justify' | 'left' | 'right';
  padding?: 'normal' | 'checkbox' | 'none';
  size?: 'medium' | 'small';
}

export type Order = 'asc' | 'desc';

export interface ITableProps<RowData> {
  data: RowData[];
  config: CellConfig<RowData>[];
  rowsPerPageOptions?: number[];
  order?: Order;
  maxContentHeight?: string;
  orderBy?: string;
  rowsPerPage?: number;
  rowsCount?: number;
  page?: number;
  checkboxIndeterminate?: boolean;
  checkboxValue?: boolean;
  pagination?: boolean;
  height?: string;
  fullHeight?: boolean;
  showLoading?: boolean;
  isLoading?: boolean;
  displayHeader?: boolean;
  customPagination?: ReactNode;
  loaderComponent?: ReactNode;
  emptyComponent?: ReactNode;
  createElementComponent?: ReactNode;
  customClasses?: any;
  onCheckboxChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onSortingChange?: (event: React.MouseEvent<unknown>, property: any) => void;
  onPageChange?: (event: unknown, newPage: number) => void;
  onChangeRowsPerPage?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onRowSelect?: (
    rowData: RowData,
    index: number,
    nativeEvent: React.MouseEvent<HTMLTableRowElement, MouseEvent>
  ) => void;
  className?: string;
}

export interface DefaultCellProps<RowData> {
  data?: RowData[keyof RowData] | number;
}

export type DefaultRowDataProps = {
  [key: string]: any;
  selected?: boolean;
};

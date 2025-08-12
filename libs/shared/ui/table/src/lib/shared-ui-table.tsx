import React, { ReactNode } from 'react';
import {
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  TableContainer,
  Table,
  Paper,
  Typography,
  TableSortLabel,
  Checkbox
} from '@mui/material';
import styled from '@emotion/styled';
import {
  DefaultCellProps,
  DefaultRowDataProps,
  ITableProps,
  Order
} from './types';

// eslint-disable-next-line @typescript-eslint/ban-types
const DefaultCell = <RowData extends {}>({
  data
}: DefaultCellProps<RowData>) => {
  return <Typography variant='body2'>{data}</Typography>;
};

const EmptyContent = styled.div`
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 100%;
`;

const EmptyRow = styled(TableRow)`
  transform: scale(1);
  height: 200px;
`;

// eslint-disable-next-line @typescript-eslint/ban-types
export const SharedUiTable = <RowData extends DefaultRowDataProps>({
  config,
  data,
  children,
  checkboxValue,
  checkboxIndeterminate,
  order,
  orderBy,
  showLoading,
  isLoading,
  loaderComponent,
  createElementComponent,
  onSortingChange,
  onCheckboxChange,
  onRowSelect,
  displayHeader = true
}: ITableProps<RowData> & { children?: ReactNode; hoverEffect?: boolean }) => {
  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: any
  ) => {
    onSortingChange && onSortingChange(event, property);
  };

  const createHeader = (
    onRequestSort: (
      event: React.MouseEvent<unknown>,
      property: unknown
    ) => void,
    order?: Order,
    orderBy?: string
  ) => {
    const createSortHandler =
      (property: unknown) => (event: React.MouseEvent<unknown>) => {
        onRequestSort(event, property);
      };

    return config.map(
      ({ name, id, sortable, renderHeader, align, ...rest }, index: number) => (
        <React.Fragment key={`${index}`}>
          {name === 'checkbox' ? (
            <TableCell align='center' key={`${index}`} padding='checkbox'>
              <Checkbox
                checked={checkboxValue}
                onChange={onCheckboxChange}
                indeterminate={checkboxIndeterminate}
              />
            </TableCell>
          ) : (
            <TableCell
              {...rest}
              align={align || 'left'}
              key={`${index}`}
              sortDirection={orderBy === id ? order : false}
            >
              {sortable ? (
                <TableSortLabel
                  active={orderBy === id}
                  direction={orderBy === id ? order : 'asc'}
                  onClick={createSortHandler(id)}
                >
                  {renderHeader ? renderHeader(name) : name}
                </TableSortLabel>
              ) : (
                <React.Fragment>
                  {renderHeader ? renderHeader(name) : name}
                </React.Fragment>
              )}
            </TableCell>
          )}
        </React.Fragment>
      )
    );
  };

  return (
    <Paper>
      {children}
      <TableContainer>
        <Table stickyHeader>
          {displayHeader && (
            <TableHead>
              <TableRow>
                <React.Fragment>
                  {createHeader(handleRequestSort, order, orderBy)}
                </React.Fragment>
              </TableRow>
            </TableHead>
          )}
          {showLoading && isLoading ? (
            <TableBody>
              <EmptyRow>
                <EmptyContent>
                  {loaderComponent || <div>Loading</div>}
                </EmptyContent>
              </EmptyRow>
            </TableBody>
          ) : (
            <TableBody>
              {createElementComponent && (
                <TableRow>
                  <TableCell colSpan={100}>{createElementComponent}</TableCell>
                </TableRow>
              )}
              {data.map((rowData, index) => {
                return (
                  <TableRow
                    key={index}
                    selected={rowData?.selected}
                    onClick={(event) =>
                      onRowSelect && onRowSelect(rowData, index, event)
                    }
                  >
                    {config.map(({ name, renderCell, propKey }, index) => {
                      const key = propKey ? String(propKey) : index;
                      return (
                        <TableCell key={key}>
                          {renderCell ? (
                            renderCell(rowData, key)
                          ) : (
                            <DefaultCell
                              data={propKey ? rowData[propKey] : Math.random()}
                            />
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                );
              })}
            </TableBody>
          )}
        </Table>
      </TableContainer>
    </Paper>
  );
};

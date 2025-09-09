import { useState } from 'react'
import { observer } from 'mobx-react-lite'
import {
  Box,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableRow
} from '@mui/material'
import { FaArrowUp } from 'react-icons/fa6'
import { FaArrowDown } from 'react-icons/fa6'

import { TableColumn, ColumnGroup } from 'shared/types/common'

import { TableBodySkeleton } from './ui'

interface Props {
  data?: any[]
  columns: (TableColumn | ColumnGroup)[]
  isLoading: boolean
  isScale?: boolean
  emptyText?: string
  rowClick?: (row: any) => void
  rowDoubleClick?: (row: any) => void
  selectedIds?: number[]
  footerContent?: React.ReactNode
}

function CommonTable({
  data,
  columns,
  isLoading,
  isScale,
  rowClick,
  rowDoubleClick,
  emptyText = 'Данных нет',
  selectedIds = [],
  footerContent
}: Props) {
  const [ascending, setAscending] = useState<boolean>(true)

  return (
    <Table
      stickyHeader
      sx={{
        '& .MuiTableCell-root': {
          border: '1px solid #f0f0f0',
          borderCollapse: 'collapse',
          padding: '6px 10px'
        },
        '& .MuiTableHead-root .MuiTableRow-root th': {
          borderBottom: '1px solid #f0f0f0'
        }
      }}
    >
      <TableHead>
        {/* Первая строка заголовка - группы колонок */}
        <TableRow>
          {columns.map((column) => {
            // Проверяем, является ли колонка группой (у неё есть дочерние колонки)
            const isGroup = 'children' in column && column.children && column.children.length > 0

            if (isGroup) {
              // Если это группа, создаем объединенную ячейку для всех дочерних колонок
              return (
                <TableCell
                  key={column.key}
                  colSpan={(column as ColumnGroup).children.length}
                  align="center"
                  sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', border: '0.5px solid #ccc' }}
                >
                  {column.title}
                </TableCell>
              )
            } else {
              // Если это обычная колонка без дочерних элементов
              const col = column as TableColumn
              // Проверяем есть ли у колонки дочерние элементы
              if (col.children && col.children.length > 0) {
                return (
                  <TableCell
                    key={col.key}
                    colSpan={col.children.length}
                    align="center"
                    sx={{ fontWeight: 600, backgroundColor: '#e3f2fd', border: '0.5px solid #ccc' }}
                  >
                    {col.title}
                  </TableCell>
                )
              } else {
                // Обычная колонка без дочерних элементов должна занимать два ряда
                return (
                  <TableCell
                    key={col.key}
                    rowSpan={2}
                    sx={{ fontWeight: 600, border: '0.5px solid #ccc' }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {col.title}
                      {col.isSortable && (
                        <IconButton
                          onClick={() => {
                            col.ascending && col.ascending(ascending)
                            setAscending(!ascending)
                          }}
                        >
                          {ascending ? (
                            <FaArrowUp size={12} color="#212636" />
                          ) : (
                            <FaArrowDown size={12} color="#212636" />
                          )}
                        </IconButton>
                      )}
                    </Box>
                  </TableCell>
                )
              }
            }
          })}
        </TableRow>

        {/* Вторая строка заголовка - подзаголовки */}
        <TableRow>
          {columns.map((column) => {
            // Получаем дочерние колонки, если они есть
            const children =
              'children' in column
                ? (column as ColumnGroup).children
                : (column as TableColumn).children

            if (children && children.length > 0) {
              // Возвращаем ячейки для каждой дочерней колонки
              return children.map((child: TableColumn) => (
                <TableCell
                  key={child.key}
                  align="center"
                  sx={{ fontWeight: 600, border: '0.5px solid #ccc' }}
                >
                  {child.title}
                </TableCell>
              ))
            }

            // Для обычных колонок без детей не нужно создавать ячейки здесь,
            // так как они уже имеют rowSpan={2} и занимают два ряда
            return null
          })}
        </TableRow>
      </TableHead>
      <TableBody>
        {isLoading ? (
          <TableBodySkeleton columnsCount={columns.length} />
        ) : (
          <>
            {data && data.length > 0 ? (
              data.map((row) => (
                <TableRow
                  onClick={() => rowClick && rowClick(row)}
                  onDoubleClick={() => rowDoubleClick && rowDoubleClick(row)}
                  key={String((row as any).id)}
                  sx={{
                    cursor: 'pointer',
                    ...(selectedIds.includes((row as any).id)
                      ? { backgroundColor: '#e3f2fd' }
                      : {}),
                    ...(isScale
                      ? {
                          '&:hover': {
                            backgroundColor: '#f0f0f0',
                            transform: 'scale(1.01)',
                            transition: 'transform 0.3s ease-in-out',
                            boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)'
                          },
                          '&:active': {
                            backgroundColor: '#e3e3e3'
                          }
                        }
                      : {
                          '&:hover': {
                            backgroundColor: '#f0f0f0'
                          },
                          '&:active': {
                            backgroundColor: '#e3e3e3'
                          }
                        })
                  }}
                >
                  {columns.map((column) => {
                    // Если у колонки есть дочерние элементы, обрабатываем их
                    const children =
                      'children' in column
                        ? (column as ColumnGroup).children
                        : (column as TableColumn).children

                    if (children && children.length > 0) {
                      // Возвращаем ячейки для каждой дочерней колонки
                      return children.map((child: TableColumn) => {
                        const cellPropsStyles = child.cellProps
                          ? child.cellProps(row)?.sx || {}
                          : {}
                        return (
                          <TableCell
                            key={child.key}
                            sx={{
                              width: child.width,
                              border: '1px solid #e5e5e5',
                              ...cellPropsStyles
                            }}
                          >
                            {child.getValue ? child.getValue(row) : (row as any)[child.key] ?? '—'}
                          </TableCell>
                        )
                      })
                    } else {
                      // Для обычных колонок
                      const col = column as TableColumn
                      const cellPropsStyles = col.cellProps ? col.cellProps(row)?.sx || {} : {}
                      return (
                        <TableCell
                          key={col.key}
                          sx={{ width: col.width, border: '1px solid #e5e5e5', ...cellPropsStyles }}
                        >
                          {col.getValue ? col.getValue(row) : (row as any)[col.key] ?? '—'}
                        </TableCell>
                      )
                    }
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  align="center"
                  sx={{ border: '1px solid #e5e5e5' }}
                >
                  {emptyText}
                </TableCell>
              </TableRow>
            )}
          </>
        )}
      </TableBody>
      {footerContent && <TableFooter>{footerContent}</TableFooter>}
    </Table>
  )
}

export default observer(CommonTable)

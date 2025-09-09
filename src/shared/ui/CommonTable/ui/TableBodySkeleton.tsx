import { Skeleton, TableCell, TableRow } from '@mui/material'

interface Props {
  columnsCount: number
  rowsCount?: number
}

function TableBodySkeleton({ columnsCount, rowsCount = 5 }: Props) {
  return (
    <>
      {Array.from({ length: rowsCount }).map((_, rowIndex) => (
        <TableRow key={rowIndex}>
          {Array.from({ length: columnsCount }).map((_, colIndex) => (
            <TableCell key={colIndex}>
              <Skeleton animation="wave" variant="text" />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </>
  )
}

export default TableBodySkeleton

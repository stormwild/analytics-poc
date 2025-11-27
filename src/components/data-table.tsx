import React from 'react'

export interface Column<T> {
  header: string
  accessor: keyof T | ((item: T) => React.ReactNode)
  className?: string
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
  rowKey?: keyof T
  emptyMessage?: string
}

export const DataTable = <T,>({
  data,
  columns,
  rowKey,
  emptyMessage = 'No data available',
}: DataTableProps<T>) => {
  return (
    <div className='overflow-x-auto'>
      <table className='min-w-full divide-y divide-gray-200'>
        <thead className='bg-gray-50'>
          <tr>
            {columns.map((col) => (
              <th
                key={col.header}
                scope='col'
                className={`px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider ${
                  col.className || ''
                }`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className='bg-white divide-y divide-gray-200'>
          {data.length > 0 ? (
            data.map((item, index) => {
              const key = rowKey ? String(item[rowKey]) : index
              return (
                <tr key={key} className='hover:bg-gray-50 transition-colors'>
                  {columns.map((col) => (
                    <td
                      key={col.header}
                      className='px-6 py-4 whitespace-nowrap text-sm text-gray-500'
                    >
                      {typeof col.accessor === 'function'
                        ? col.accessor(item)
                        : (item[col.accessor] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              )
            })
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className='px-6 py-4 text-center text-sm text-gray-500'
              >
                {emptyMessage}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

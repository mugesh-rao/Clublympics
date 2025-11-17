import { ReactNode } from 'react';
import { Card, CardContent } from '../ui/card';

interface Column {
  header: string;
  accessor: string;
  render?: (value: any, row: any) => ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  actions?: (row: any) => ReactNode;
  loading?: boolean;
  emptyMessage?: string;
}

export const DataTable = ({ columns, data, actions, loading = false, emptyMessage = "No data available." }: DataTableProps) => {
  return (
    <Card className="bg-white rounded-xl border overflow-hidden">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#f9f9f9] border-b border-solid border-[#e8e8e8]">
              <tr>
                {columns.map((column, index) => (
                  <th
                    key={index}
                    className="px-6 py-4 text-left font-medium text-black text-sm tracking-[-0.24px]"
                  >
                    {column.header}
                  </th>
                ))}
                {actions && (
                  <th className="px-6 py-4 text-left font-medium text-black text-sm tracking-[-0.24px]">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={columns.length + (actions ? 1 : 0)} className="px-6 py-6 text-center text-sm text-gray-500">
                    Loading...
                  </td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + (actions ? 1 : 0)} className="px-6 py-6 text-center text-sm text-gray-500">
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                data.map((row, rowIndex) => (
                  <tr
                    key={rowIndex}
                    className="border-b border-solid border-[#e8e8e8] hover:bg-[#f9f9f9] transition-colors"
                  >
                    {columns.map((column, colIndex) => (
                      <td key={colIndex} className="px-6 py-4">
                        {column.render
                          ? column.render(row[column.accessor], row)
                          : row[column.accessor]}
                      </td>
                    ))}
                    {actions && <td className="px-6 py-4">{actions(row)}</td>}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

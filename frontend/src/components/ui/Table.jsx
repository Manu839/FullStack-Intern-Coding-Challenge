import React from 'react';
import { HiArrowUp, HiArrowDown } from 'react-icons/hi';

const Table = ({ columns, data, onSort, sortBy, sortOrder }) => {
  return (
    <div className="overflow-x-auto bg-surface border border-border rounded-xl">
      <table className="w-full text-left border-collapse">
        <thead className="bg-surface-elevated text-text-secondary uppercase text-xs tracking-wider">
          <tr>
            {columns.map((col) => (
              <th 
                key={col.key} 
                className={`px-4 py-3 font-medium ${col.sortable ? 'cursor-pointer hover:bg-border/50 transition-colors' : ''} ${sortBy === col.key ? 'text-primary' : ''}`}
                onClick={() => col.sortable && onSort && onSort(col.key)}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  {col.sortable && sortBy === col.key && (
                    sortOrder === 'asc' ? <HiArrowUp size={14} /> : <HiArrowDown size={14} />
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-sm text-text-primary divide-y divide-border">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-4 py-8 text-center text-text-muted">
                No records found
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr 
                key={row.id || rowIndex} 
                className={`${rowIndex % 2 === 0 ? 'bg-surface' : 'bg-[#1F1F1F]'} hover:bg-surface-elevated transition-colors`}
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    {col.render ? col.render(row[col.key], row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;

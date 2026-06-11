import React, { useState } from 'react';

const DataTable = ({ columns, data, onSearch, onSort, selectable = false, onSelectionChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRows, setSelectedRows] = useState(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      const allIds = new Set(data.map(item => item.id || item._id));
      setSelectedRows(allIds);
      if (onSelectionChange) onSelectionChange(Array.from(allIds));
    } else {
      setSelectedRows(new Set());
      if (onSelectionChange) onSelectionChange([]);
    }
  };

  const handleSelectRow = (id) => {
    const newSelected = new Set(selectedRows);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedRows(newSelected);
    if (onSelectionChange) onSelectionChange(Array.from(newSelected));
  };

  // Basic client-side search if not handled externally
  const filteredData = onSearch ? data : data.filter(item => 
    Object.values(item).some(val => 
      String(val).toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const paginatedData = filteredData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  return (
    <div className="w-full bg-white dark:bg-gray-900 rounded-lg shadow overflow-hidden">
      <div className="p-4 border-b dark:border-gray-700 flex justify-between items-center">
        <input 
          type="text" 
          placeholder="Search..." 
          value={searchTerm}
          onChange={handleSearch}
          className="p-2 border rounded w-64 dark:bg-gray-800 dark:border-gray-700 dark:text-white"
        />
        {/* Additional actions can go here */}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300">
              {selectable && (
                <th className="p-3 border-b dark:border-gray-700 w-12">
                  <input type="checkbox" onChange={handleSelectAll} checked={data.length > 0 && selectedRows.size === data.length} />
                </th>
              )}
              {columns.map((col, i) => (
                <th key={i} className="p-3 border-b dark:border-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700" onClick={() => onSort && onSort(col.key)}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, i) => {
              const id = row.id || row._id || i;
              return (
                <tr key={id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 dark:text-gray-300">
                  {selectable && (
                    <td className="p-3">
                      <input type="checkbox" checked={selectedRows.has(id)} onChange={() => handleSelectRow(id)} />
                    </td>
                  )}
                  {columns.map((col, j) => (
                    <td key={j} className="p-3">
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                </tr>
              )
            })}
            {paginatedData.length === 0 && (
              <tr>
                <td colSpan={columns.length + (selectable ? 1 : 0)} className="p-4 text-center text-gray-500">
                  No data available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="p-4 flex justify-between items-center border-t dark:border-gray-700 text-gray-600 dark:text-gray-400">
        <span>Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length} entries</span>
        <div className="space-x-2">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            className="px-3 py-1 border rounded disabled:opacity-50 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Prev
          </button>
          <button 
            disabled={currentPage === totalPages || totalPages === 0}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            className="px-3 py-1 border rounded disabled:opacity-50 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;

import React from 'react';
import { ApiResponse, ProviderData } from '../types';

interface PropertyTableProps {
  apiResponse: ApiResponse;
}

const PropertyComparisonTable: React.FC<PropertyTableProps> = ({ apiResponse }) => {
  const providers = Object.keys(apiResponse.providers);

  if (providers.length === 0) {
    return (
      <div className="bg-white p-6 rounded-md shadow-md text-gray-500 italic">
        No comparative data available for this address.
      </div>
    );
  }

  const renderCell = (providerName: string, field: keyof ProviderData) => {
    const value = apiResponse.providers[providerName]?.[field];

    if (typeof value === 'boolean') return value ? 'Yes' : 'No';
    if (field === 'Valuation' && typeof value === 'number') return `$ ${value.toLocaleString()}`;
    return value?.toLocaleString() ?? 'N/A';
  };

  const attributes: { label: string; key: keyof ProviderData }[] = [
    { label: 'Normalized Address', key: 'Normalized Address' },
    { label: 'Square Footage', key: 'Square Footage' },
    { label: 'Lot Size (Acres)', key: 'Lot Size Acres' },
    { label: 'Year Built', key: 'Year Built' },
    { label: 'Property Type', key: 'Property Type' },
    { label: 'Bedrooms', key: 'Bedrooms' },
    { label: 'Bathrooms', key: 'Bathrooms' },
    { label: 'Room Count', key: 'Room Count' },
    { label: 'Septic System', key: 'Septic System' },
    { label: 'Sale Price', key: 'Valuation' },
  ];

  return (
    <div className="bg-white p-4 rounded-md shadow-md w-full max-w-5xl overflow-x-auto mb-20">
      <table className="w-full table-auto text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border border-gray-200">
            <th className="px-6 py-4 text-sm font-semibold text-gray-900 border border-gray-200">Attribute</th>
            {providers.map(p => (
              <th key={p} className="px-6 py-4 text-sm font-semibold text-gray-900 text-center border-r last:border-r-0 border-gray-200">
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {attributes.map((row) => (
            <tr key={row.key} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 text-sm font-medium text-gray-700 border border-gray-200">{row.label}</td>
              {providers.map(p => (
                <td key={`${p}-${row.key}`} className="px-6 py-4 text-sm text-gray-600 text-center border border-gray-200">
                  {renderCell(p, row.key)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <caption className="caption-bottom mt-4 text-xs text-gray-400">
          * Comparative property data sourced from multiple providers.
        </caption>
      </table>
    </div>
  );
};

export default PropertyComparisonTable;


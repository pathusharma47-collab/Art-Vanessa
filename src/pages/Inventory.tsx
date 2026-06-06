import React, { useState } from 'react';
import { dummyInventory } from '../data';
import { Plus, Search, Filter, Image as ImageIcon } from 'lucide-react';
import { InventoryItem } from '../types';

export default function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>(dummyInventory);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredItems = items.filter(item => 
    item.itemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[24px] font-semibold tracking-tight text-neutral-900">Inventory</h2>
        <div className="flex space-x-3">
          <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
              <Search className="h-4 w-4 text-neutral-400" />
            </div>
            <input
              type="text"
              placeholder="Search inventory..."
              className="block w-64 rounded-lg py-2 pl-10 pr-3 text-[14px] text-neutral-900 bg-white border border-neutral-200/80 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10 focus:border-neutral-900 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="inline-flex items-center gap-x-2 rounded-lg bg-white px-4 py-2 text-[14px] font-medium text-neutral-700 shadow-[0_1px_2px_0_rgba(0,0,0,0.02)] border border-neutral-200/80 hover:bg-neutral-50 hover:text-neutral-900 transition-all">
            <Filter className="-ml-0.5 h-4 w-4 text-neutral-400" />
            Filter
          </button>
          <button className="inline-flex items-center gap-x-2 rounded-lg bg-primary-600 px-4 py-2 text-[14px] font-medium text-white shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-600 transition-all">
            <Plus className="-ml-0.5 h-4 w-4" />
            Add Item
          </button>
        </div>
      </div>

      <div className="bg-white border border-neutral-200/80 shadow-[0_1px_3px_0_rgba(0,0,0,0.02)] rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-neutral-200/60">
            <thead className="bg-neutral-50/50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Image</th>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">SKU / Item Name</th>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Category</th>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Stock</th>
                <th scope="col" className="px-6 py-4 text-left text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Pricing</th>
                <th scope="col" className="px-6 py-4 text-right text-[12px] font-semibold text-neutral-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-neutral-100">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-neutral-50/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="h-12 w-12 rounded-lg bg-neutral-50 flex items-center justify-center border border-neutral-200/80">
                      <ImageIcon className="h-5 w-5 text-neutral-400" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-[14px] font-semibold text-neutral-900">{item.itemName}</div>
                    <div className="text-[13px] text-neutral-500">{item.sku}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center rounded-md bg-neutral-50 px-2 py-1 text-[12px] font-medium text-neutral-700 border border-neutral-200/60">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className={`text-[14px] font-semibold ${item.currentStock <= item.minimumStock ? 'text-red-600' : 'text-neutral-900'}`}>
                        {item.currentStock} {item.unitType}
                      </span>
                      <span className="text-[12px] text-neutral-500">Min: {item.minimumStock}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-[13px] text-neutral-500">Cost: <span className="font-medium text-neutral-900">₹{item.costPrice}</span></div>
                    <div className="text-[13px] font-medium text-green-700 mt-0.5">Sell: ₹{item.sellingPrice}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-[14px] font-medium">
                    <button className="text-neutral-500 hover:text-neutral-900 transition-colors mr-2">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

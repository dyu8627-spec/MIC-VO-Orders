import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { type OrderStatus, mockOrders, getStatusColor, getActionBtn } from '../data';

const TABS: { label: string, filter?: OrderStatus }[] = [
  { label: 'All Orders' },
  { label: 'Awaiting Quotation', filter: 'Awaiting Quotation' },
  { label: 'To be confirmed', filter: 'To be confirmed' },
  { label: 'Payment Unsettled', filter: 'Payment Unsettled' },
  { label: 'Unshipped', filter: 'Unshipped' },
  { label: 'In transit', filter: 'In transit' },
  { label: 'Completed', filter: 'Completed' },
  { label: 'Closed', filter: 'Closed' },
  { label: 'Refund/Chargeback', filter: 'Refund/Chargeback' },
];

export function MyOrdersWidget() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All Orders');
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter orders based on active tab
  const filteredOrders = mockOrders.filter(order => {
    if (activeTab === 'All Orders') return true;
    const tabObj = TABS.find(t => t.label === activeTab);
    return tabObj && order.tabCategory === tabObj.filter;
  });

  // Function to count orders for each tab
  const getOrderCount = (tabLabel: string) => {
    if (tabLabel === 'All Orders') return mockOrders.length;
    const tabObj = TABS.find(t => t.label === tabLabel);
    return mockOrders.filter(o => o.tabCategory === tabObj?.filter).length;
  };

  return (
    <div className="bg-white rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] h-full flex flex-col">
      <div className="flex justify-between items-center mb-4 border-b border-gray-200 pb-2">
        <h2 className="text-[18px] font-bold text-gray-900">Orders</h2>
        
        {/* Dynamic Tabs */}
        <div className="flex flex-1 mx-6 overflow-x-auto no-scrollbar gap-2 items-center">
           {TABS.map(tab => (
             <button 
               key={tab.label}
               onClick={() => setActiveTab(tab.label)}
               className={`whitespace-nowrap px-4 py-1.5 rounded-full text-[13px] transition-colors border ${
                 activeTab === tab.label 
                   ? 'border-gray-800 text-gray-800 font-medium' 
                   : 'border-gray-200 text-gray-500 hover:border-gray-300'
               }`}
             >
               {tab.label === 'All Orders' ? 'All' : tab.label}
             </button>
           ))}
        </div>

        <button 
          onClick={() => navigate('/transactions/my-orders')}
          className="text-[14px] text-gray-500 hover:text-gray-800 flex items-center shrink-0"
        >
          View all <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>

      <div>
        {filteredOrders.length > 0 ? (
          <div className="flex flex-col">
            {filteredOrders.slice(0, 5).map(order => {
              const ActionBtn = getActionBtn(order.status);
              return (
                <div key={order.id} className="border-b border-gray-100 last:border-0 py-5 flex items-start gap-4 hover:bg-gray-50 transition-colors cursor-pointer group" onClick={() => navigate(`/transactions/order-details?id=${order.id}`)}>
                  <div className="w-[100px] h-[100px] bg-gray-50 rounded flex items-center justify-center overflow-hidden shrink-0 border border-gray-100 p-1">
                    <img src={order.productImg} alt="" className="max-w-full max-h-full object-contain mix-blend-multiply" />
                  </div>
                  
                  <div className="flex-1 min-w-0 flex flex-col pt-1">
                    <h3 className={`text-[16px] font-bold mb-2 ${getStatusColor(order.status)}`}>
                      {order.status}
                    </h3>
                    <div className="text-[13px] text-gray-600 mb-1">
                      Total: <span className="font-bold text-gray-900">USD {order.totalAmount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                    </div>
                    <div className="text-[13px] text-gray-500">
                      No variation , {order.quantity} items
                    </div>
                  </div>
                  
                  <div className="shrink-0 flex flex-col gap-2 min-w-[200px]">
                     {ActionBtn?.primaryText && (
                       <button 
                         onClick={(e) => { e.stopPropagation(); navigate(`/transactions/order-details?id=${order.id}`); }} 
                         className={`w-full py-1.5 rounded-full text-[14px] font-medium transition-colors ${
                           ActionBtn.primaryStyle.includes('text-white') || ActionBtn.primaryStyle.includes('bg-black')
                            ? 'bg-[#ff6600] text-white hover:bg-[#e65c00]'
                            : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                         }`}
                       >
                         {ActionBtn.primaryText}
                       </button>
                     )}
                     <button 
                       onClick={(e) => { e.stopPropagation(); navigate(`/transactions/order-details?id=${order.id}`); }} 
                       className="w-full py-1.5 rounded-full text-[14px] font-medium transition-colors bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                     >
                       View order details
                     </button>
                     <div className="relative">
                       <button 
                         onClick={(e) => { 
                           e.stopPropagation(); 
                           setOpenDropdownId(prev => prev === order.id ? null : order.id);
                         }}
                         className="w-full py-1 text-[13px] text-gray-500 hover:text-gray-800 flex items-center justify-center gap-1"
                       >
                          More actions <span className="text-[10px]">▼</span>
                       </button>
                       {openDropdownId === order.id && (
                         <div ref={dropdownRef} className="absolute right-0 top-full mt-1 w-[200px] bg-white border border-gray-200 rounded-[8px] shadow-lg py-2 z-10 flex flex-col items-start px-1">
                            <button 
                              onClick={(e) => { e.stopPropagation(); navigate(`/transactions/order-details?id=${order.id}&action=request-modification`); }}
                              className="w-full text-left px-4 py-2 hover:bg-gray-50 text-[13px] text-gray-700"
                            >
                              Request modification
                            </button>
                            <button 
                              onClick={(e) => { e.stopPropagation(); navigate(`/transactions/order-details?id=${order.id}&action=cancel-order`); }}
                              className="w-full text-left px-4 py-2 hover:bg-gray-50 text-[13px] text-gray-700"
                            >
                              Cancel order
                            </button>
                         </div>
                       )}
                     </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10">
             <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
               <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 8H17V10H7V8ZM7 12H17V14H7V12ZM4 4H20V20H4V4Z" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
             </div>
             <p className="text-gray-500 text-[14px] mb-4">You have no orders yet. Start your sourcing journey to manage orders easily.</p>
             <button 
               onClick={() => navigate('/')} 
               className="bg-[#e31837] text-white px-6 py-2 rounded-[4px] text-[14px] hover:bg-red-700 transition-colors"
             >
               Start Sourcing
             </button>
          </div>
        )}
      </div>
    </div>
  );
}

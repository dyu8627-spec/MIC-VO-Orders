import React, { useState } from 'react';
import { Search, ChevronDown, CheckCircle, ChevronLeft, ChevronRight, Store, MessageCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { type TabCategory, type OrderStatus, mockOrders, getStatusColor, getActionBtn } from '../data';

export default function MyOrders() {
  const [activeTab, setActiveTab] = useState<TabCategory>('All Orders');
  const navigate = useNavigate();

  const tabs: { label: string; key: TabCategory }[] = [
    { label: 'All Orders', key: 'All Orders' },
    { label: 'Awaiting Quotation', key: 'Awaiting Quotation' },
    { label: 'To be confirmed', key: 'To be confirmed' },
    { label: 'Payment Unsettled', key: 'Payment Unsettled' },
    { label: 'Unshipped', key: 'Unshipped' },
    { label: 'In transit', key: 'In transit' },
    { label: 'Completed', key: 'Completed' },
    { label: 'Closed', key: 'Closed' },
    { label: 'Refund /Chargeback', key: 'Refund /Chargeback' },
  ];

  // Filter orders based on active tab
  const filteredOrders = mockOrders.filter(order => {
    if (activeTab === 'All Orders') return true;
    return order.tabCategory === activeTab;
  });

  // Function to count orders for each tab
  const getOrderCount = (tabKey: TabCategory) => {
    if (tabKey === 'All Orders') return mockOrders.length;
    return mockOrders.filter(o => o.tabCategory === tabKey).length;
  };

  return (
    <div className="flex w-full pt-1">
      {/* Sidebar Navigation */}
      <aside className="w-[180px] shrink-0 bg-transparent flex flex-col pr-4">
        <div className="bg-transparent mb-2 pb-4">
          <div className="font-bold text-[14px] text-gray-800 px-4 py-3">Transactions</div>
          <ul className="text-[13px]">
            <li>
              <Link to="/transactions/my-orders" className="block px-4 py-2 bg-gray-100 text-[#e31837]">
                My Orders
              </Link>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">
                My Refund
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">
                My STS (Old)
              </a>
            </li>
          </ul>

          <div className="font-bold text-[14px] text-gray-800 px-4 pt-5 py-3">International Logistics</div>
          <ul className="text-[13px]">
            <li><a href="#" className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">Freight Inquiry/Order</a></li>
            <li><a href="#" className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">Shipment Inquiry</a></li>
            <li><a href="#" className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">My Logistics Order</a></li>
            <li><a href="#" className="block px-4 py-2 text-gray-600 hover:text-blue-600 hover:bg-gray-50">Basic Information</a></li>
          </ul>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 bg-white border-l border-b border-r border-gray-100">
        <h1 className="text-[20px] font-bold text-gray-800 mb-2 px-6 pt-5">My Orders</h1>
        
        <div>
          {/* Tabs */}
          <div className="flex flex-wrap border-b border-gray-200 px-6 gap-2">
            {tabs.map((tab) => {
              const count = getOrderCount(tab.key);
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`py-3 px-1 text-[13px] border-b-2 hover:text-[#e31837] transition-colors whitespace-nowrap ${
                    isActive 
                      ? 'border-[#e31837] text-black font-bold' 
                      : 'border-transparent text-gray-400'
                  }`}
                >
                  {tab.label.split(' ')[0]} {tab.label.split(' ').slice(1).join(' ')} {count > 0 && <span className={isActive ? 'text-black inline' : 'inline'}>{count}</span>}
                </button>
              );
            })}
          </div>

           {/* Filter Toolbar */}
          <div className="p-4 px-6 border-b border-gray-200">
             <div className="flex items-center gap-3 mb-3 text-[13px]">
               <div className="w-[150px] relative">
                 <select className="w-full border border-gray-200 rounded-sm py-1.5 pl-3 pr-8 text-gray-500 appearance-none bg-white focus:outline-none focus:border-blue-500">
                    <option>Payment Status</option>
                 </select>
                 <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
               </div>
               
               <div className="w-[150px] relative">
                 <select className="w-full border border-gray-200 rounded-sm py-1.5 pl-3 pr-8 text-gray-500 appearance-none bg-white focus:outline-none focus:border-blue-500">
                    <option>Shipment Status</option>
                 </select>
                 <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
               </div>

               <div className="w-[140px] relative">
                 <select className="w-full border border-gray-200 rounded-sm py-1.5 pl-3 pr-8 text-gray-500 appearance-none bg-white focus:outline-none focus:border-blue-500">
                    <option>Order Type</option>
                 </select>
                 <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
               </div>

               <div className="w-[150px] relative">
                 <select className="w-full border border-gray-200 rounded-sm py-1.5 pl-3 pr-8 text-gray-500 appearance-none bg-white focus:outline-none focus:border-blue-500">
                    <option>Order Source</option>
                 </select>
                 <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
               </div>
               
               <div className="w-[160px] relative">
                 <select className="w-full border border-gray-200 rounded-sm py-1.5 pl-8 pr-8 text-gray-500 appearance-none bg-white focus:outline-none focus:border-blue-500">
                    <option>Create Time</option>
                 </select>
                 {/* Calendar icon placeholder */}
                 <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm">📅</span>
                 <ChevronDown className="w-3.5 h-3.5 text-gray-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
               </div>
             </div>

             <div className="flex items-center gap-3">
                <div className="flex w-[320px]">
                  <input 
                    type="text" 
                    placeholder="Search by Order ID, Supplier Name or Product Name" 
                    className="flex-1 border border-r-0 border-gray-200 rounded-l-sm py-1.5 px-3 text-[13px] text-gray-700 focus:outline-none focus:border-blue-500 placeholder-gray-400"
                  />
                  <button className="bg-gray-50 border border-gray-200 rounded-r-sm px-3 flex items-center justify-center hover:bg-gray-100">
                     <Search className="w-4 h-4 text-gray-400" />
                  </button>
                </div>
                <button className="text-[13px] text-blue-500 hover:underline">Reset</button>
             </div>
          </div>

          {/* List Area */}
          <div className="p-6 bg-[#f3f4f6]">
            {filteredOrders.length > 0 ? (
              <div className="flex flex-col gap-4">
                {filteredOrders.map((order, idx) => {
                  const actionBtn = getActionBtn(order.status);
                  return (
                    <div className="flex gap-2" key={order.id}>
                       {/* Left sequence circle */}
                       <div className="w-5 h-5 rounded-full bg-red-600 text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-1">
                          {idx + 1}
                       </div>
                       
                       {/* Card Content */}
                       <div className="flex-1 border border-gray-200 bg-white text-sm rounded-sm overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
                          {/* Header */}
                          <div className="bg-[#fafafa] flex items-center justify-between px-4 py-2.5 border-b border-gray-200 text-gray-500 text-xs">
                            <div className="flex items-center gap-4">
                              <div className="flex items-center gap-2">
                                 <span className="bg-[#e4e4e4] px-1.5 py-0.5 text-[10px] text-gray-600 flex items-center justify-center rounded-[2px] leading-none shrink-0 font-medium">ICON</span>
                                 {order.isSample && <span className="text-[#e31837] border border-[#e31837] px-1.5 py-0.5 rounded-[2px] text-[10px] leading-none">Sample Order</span>}
                              </div>
                              <div>Order ID: <span className="text-gray-800">{order.id}</span></div>
                              <div>Order Source:<span className="text-gray-800 ml-1">{order.orderSource}</span></div>
                              {order.notice && (
                                <div className="bg-[#fff7e6] text-[#ff8c00] px-3 py-1 rounded-[2px] text-[11px] font-medium ml-4">
                                  {order.notice}
                                </div>
                              )}
                            </div>
                            <div className="text-gray-400">Order Time (GMT-5): {order.createTime}</div>
                          </div>
                          
                          {/* Body */}
                          <div className="flex min-h-[140px]">
                            {/* Product Area */}
                            <div className="w-[33%] flex items-center gap-2 border-r border-gray-100 pr-2 pl-2 relative">
                               <button className="text-gray-300 hover:text-gray-500 px-1 py-4">
                                 <ChevronLeft className="w-4 h-4"/>
                               </button>
                               <div className="w-[84px] h-[84px] bg-gray-100 shrink-0 flex items-center justify-center p-1 border border-gray-200 cursor-pointer" onClick={() => navigate(`/transactions/order-details?id=${order.id}`)}>
                                 <img src={order.productImg} className="max-w-full max-h-full mix-blend-multiply" />
                               </div>
                               <button className="text-gray-300 hover:text-gray-500 px-1 py-4">
                                 <ChevronRight className="w-4 h-4"/>
                               </button>
                               <div className="flex flex-col flex-1 pl-1 pr-1 self-start pt-6">
                                 <div className="text-gray-400 text-[12px] leading-[1.3] line-clamp-2 hover:text-blue-500 cursor-pointer" onClick={() => navigate(`/transactions/order-details?id=${order.id}`)}>
                                   {order.productName}
                                 </div>
                                 <div className="font-bold text-gray-800 mt-2 text-[12.5px]">${order.unitPrice.toFixed(2)} × {order.quantity}</div>
                               </div>
                            </div>
                            
                            {/* Supplier Area */}
                            <div className="w-[28%] flex flex-col pt-5 px-6 border-r border-gray-100 gap-2 text-[12.5px] text-gray-600">
                               <div className="flex items-center gap-1.5 font-bold hover:text-blue-600 cursor-pointer">
                                 <Store className="w-4 h-4 text-gray-500 shrink-0" />
                                 <span className="truncate">{order.supplierName}</span>
                                 <MessageCircle className="w-[14px] h-[14px] text-blue-500 shrink-0" /> <span className="text-blue-500 font-normal hidden xl:inline">Chat</span>
                               </div>
                               <div className="flex items-center gap-1.5 mt-1">
                                 <span className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center text-[10px] text-gray-500 leading-none shrink-0 font-serif">$</span>
                                 <span className="text-gray-800 font-bold">${order.totalAmount.toFixed(2)}</span>
                               </div>
                            </div>
                            
                            {/* Status Area */}
                            <div className="w-[19%] flex flex-col justify-center items-center px-2 border-r border-gray-100 leading-tight">
                               <div className={`font-bold text-[12.5px] text-center mb-1 leading-snug ${getStatusColor(order.status)}`}>{order.status}</div>
                               {order.status === 'Completed' && <div className="text-gray-400 text-[10px] mb-1.5">Paid / Received</div>}
                               <Link to={`/transactions/order-details?id=${order.id}`} className="text-[#337ab7] hover:underline text-[12px]">Order Details</Link>
                            </div>
                            
                            {/* Action Area */}
                            <div className="flex-1 flex flex-col justify-center items-center px-4 gap-2">
                               {actionBtn && (
                                 <>
                                   <button className={`w-[130px] rounded-[3px] py-1 text-[12.5px] transition-colors ${actionBtn.primaryStyle}`}>
                                     {actionBtn.primaryText}
                                   </button>
                                   {actionBtn.secondaryText && (
                                     <button className="text-[#337ab7] text-[12px] flex items-center gap-1 hover:underline">
                                       {actionBtn.secondaryText} <ChevronDown className="w-3 h-3"/>
                                     </button>
                                   )}
                                 </>
                               )}
                            </div>
                          </div>
                       </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-[300px] text-gray-400 bg-white border border-gray-200">
                <span className="text-[14px]">No Result</span>
              </div>
            )}

            {/* Pagination Placeholder */}
            {filteredOrders.length > 0 && (
               <div className="flex justify-center mt-6 items-center gap-1">
                 <button className="w-7 h-7 border border-gray-300 text-gray-400 bg-white flex items-center justify-center rounded-sm mx-1">
                   <ChevronLeft className="w-4 h-4"/>
                 </button>
                 <button className="w-7 h-7 bg-red-600 text-white rounded-sm flex items-center justify-center text-[12px] font-medium mx-1">
                   1
                 </button>
                 <button className="w-7 h-7 border border-gray-300 text-gray-600 bg-white hover:bg-gray-50 rounded-sm flex items-center justify-center text-[12px] font-medium mx-1">
                   2
                 </button>
                 <button className="w-7 h-7 border border-gray-300 text-gray-600 bg-white hover:bg-gray-50 flex items-center justify-center rounded-sm mx-1">
                   <ChevronRight className="w-4 h-4"/>
                 </button>
               </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

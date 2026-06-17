import React from 'react';
import { ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { mockOrders, type OrderStatus } from '../data';

export default function OrderDetails() {
  const [searchParams, setSearchParams] = useSearchParams();
  const id = searchParams.get('id') || '16778578533100685';
  const order = mockOrders.find(o => o.id === id) || mockOrders[0];
  const action = searchParams.get('action');
  const [modalType, setModalType] = React.useState<string | null>(action);

  React.useEffect(() => {
    setModalType(action);
  }, [action]);

  const closeModal = () => {
    setModalType(null);
    setSearchParams(params => {
      params.delete('action');
      return params;
    });
  };

  const getOrderMeta = (status: OrderStatus) => {
    switch (status) {
      case 'Awaiting Quotation':
        return {
           title: 'Waiting for supplier quotation',
           desc: 'Please contact the supplier to obtain the quotation.',
           step: 0,
        };
      case 'Unpaid':
        return {
           title: 'Awaiting Payment',
           desc: 'Please make sure the payment is made to the bank account designated by Made-in-China.com.\nIf you need to revise the order, please request revision.',
           step: 0,
        };
      case 'Unsettled/Unshipped':
        return {
           title: 'Waiting for Shipping',
           desc: 'Please contact the supplier to prepare your shipment.\nIf you need to revise the order, please request revision.',
           step: 1,
        };
      case 'Paid in full / In transit':
      case 'Unsettled/In transit':
        return {
           title: 'In Transit',
           desc: 'Order has been paid in full.\nPlease confirm receipt after receiving the products. The system will automatically confirm the receipt in 60 days. You can click "Extend Receipt Time" to delay the receipt time by 15 days.',
           step: 2,
        };
      case 'Unsettled / Received':
        return {
           title: 'Received',
           desc: 'If the payment is unsettled, please make sure your payment is made to the bank account designated by Made-in-China.com.',
           step: 3,
        };
      case 'Completed':
        return {
           title: 'Completed',
           desc: 'Order has been completed.',
           step: 3,
        };
      default:
        return { title: status, desc: '', step: 0 };
    }
  };

  const meta = getOrderMeta(order.status);
  
  const STEPS = ['Order Placed', 'Initial Paid', 'In Transit', 'Completed'];

  return (
    <div className="bg-[#f0f2f5] min-h-[800px] w-full pt-4 pb-10">
       <div className="max-w-[1000px] mx-auto pb-10">
          
          {/* Back & Breadcrumb */}
          <div className="flex items-center gap-4 mb-4">
            <Link to="/transactions/my-orders" className="flex items-center gap-1 text-gray-600 hover:text-gray-900 border border-gray-300 bg-white rounded flex items-center justify-center h-[28px] px-3 text-[13px] font-medium shadow-sm transition-colors hover:bg-gray-50">
              <ChevronLeft className="w-4 h-4 -ml-1" />
              Back
            </Link>
            <div className="text-[12px] text-gray-500 flex items-center gap-2">
              <Link to="/transactions/my-orders" className="hover:text-blue-600">My Orders</Link>
              <ChevronRight className="w-3 h-3 text-gray-400" />
              <span className="text-gray-400">Order Details</span>
            </div>
          </div>

          <div className="bg-white border-t-2 border-[#e31837] mb-4">
             <div className="px-5 py-4 border-b border-gray-200">
               <div className="flex justify-between items-center mb-1">
                 <div className="flex items-center gap-2">
                   <div className="border border-gray-300 text-[10px] text-gray-400 px-1 rounded leading-none shrink-0 font-medium">STS</div>
                   <h1 className="text-lg font-bold text-gray-800">Secured Trading Service Order</h1>
                 </div>
                 <div className="flex items-center gap-4 text-[12px] font-medium text-gray-600">
                    <div className="flex items-center gap-1 text-red-500">
                      <span className="w-3.5 h-3.5 rounded-full border border-red-500 flex items-center justify-center text-[10px]">!</span> Secured Trading
                    </div>
                    <div className="flex items-center gap-1 text-red-500">
                      <span className="w-3.5 h-3.5 rounded-full border border-red-500 flex items-center justify-center text-[10px]">S</span> Refund Policy
                    </div>
                    <div className="flex items-center gap-1 text-red-500">
                      <span className="w-3.5 h-3.5 rounded-full border border-red-500 flex items-center justify-center text-[10px]">🛡</span> Service Guaranteed
                    </div>
                 </div>
               </div>
             </div>

             <div className="px-5 py-3 flex text-[12px] text-gray-500 border-b border-gray-100 justify-between items-center bg-[#fdfdfd]">
               <div className="flex items-center gap-6">
                 {order.isSample && <span className="border border-red-500 text-red-500 px-1.5 py-0.5 rounded leading-none">Sample Order</span>}
                 <span>Order ID: {order.id}</span>
                 <span>Order Source: {order.orderSource}</span>
               </div>
               <a href="#" className="text-blue-500 hover:underline">Operation history</a>
             </div>
             
             <div className="px-6 py-6 flex">
                <div className="flex-1 pr-8">
                  <h2 className="text-[20px] font-bold text-orange-500 mb-2">{meta.title}</h2>
                  <div className="text-[12px] text-gray-500 leading-relaxed max-w-[400px]">
                     {meta.desc.split('\n').map((line, i) => (
                       <p key={i}>• {line}</p>
                     ))}
                  </div>

                  {order.status === 'Unpaid' && (
                    <div className="mt-5 flex gap-3 text-[12px]">
                       <div className="flex items-center gap-2 border border-gray-300 rounded px-2 py-1 text-gray-500 bg-white">
                         Claim Coupon <ChevronRight className="w-3 h-3 rotate-90" />
                       </div>
                       <div className="flex items-center gap-2 font-bold text-gray-800">
                         Subtotal: <span className="text-[#e31837] text-lg">${order.totalAmount.toFixed(2)}</span>
                       </div>
                    </div>
                  )}
                  
                  <div className="mt-8 flex gap-3">
                     {order.status === 'Unpaid' && (
                       <>
                         <button className="bg-[#ff6600] text-white px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-[#e65c00]">Make payment</button>
                         <button onClick={() => setModalType('request-modification')} className="bg-white border border-gray-300 text-gray-700 px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-gray-50 relative top-[-1px]">Request modification</button>
                         <button onClick={() => setModalType('cancel-order')} className="bg-white border border-gray-300 text-gray-700 px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-gray-50 relative top-[-1px]">Cancel order</button>
                       </>
                     )}
                     {order.status === 'Unsettled/Unshipped' && (
                       <>
                         <button className="bg-[#ff6600] text-white px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-[#e65c00]">Make payment</button>
                         <button onClick={() => setModalType('request-modification')} className="bg-white border border-gray-300 text-gray-700 px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-gray-50 relative top-[-1px]">Request modification</button>
                         <button onClick={() => setModalType('cancel-order')} className="bg-white border border-gray-300 text-gray-700 px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-gray-50 relative top-[-1px]">Cancel order</button>
                       </>
                     )}
                     {(order.status === 'Paid in full / In transit' || order.status === 'Unsettled/In transit') && (
                       <>
                         <button className="bg-[#ff6600] text-white px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-[#e65c00]">Confirm Receipt</button>
                         <button onClick={() => setModalType('request-modification')} className="bg-white border border-gray-300 text-gray-700 px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-gray-50 relative top-[-1px]">Request modification</button>
                         <button className="bg-white border border-gray-300 text-gray-700 px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-gray-50 relative top-[-1px]">Request Refund</button>
                       </>
                     )}
                     {order.status === 'Unsettled / Received' && (
                       <>
                         <button className="bg-[#ff6600] text-white px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-[#e65c00]">Pay the Balance</button>
                         <button onClick={() => setModalType('request-modification')} className="bg-white border border-gray-300 text-gray-700 px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-gray-50 relative top-[-1px]">Request modification</button>
                         <button className="bg-white border border-gray-300 text-gray-700 px-6 py-1.5 rounded-full text-[13px] font-medium hover:bg-gray-50 relative top-[-1px]">Request Refund</button>
                       </>
                     )}
                  </div>
                </div>

                <div className="w-[450px] shrink-0 border-l border-gray-200 pl-8 flex items-center justify-center">
                   <div className="flex items-start w-full relative">
                      <div className="absolute top-[7px] left-[10%] right-[10%] h-[2px] bg-gray-200 -z-10"></div>
                      <div className="absolute top-[7px] left-[10%] h-[2px] bg-black -z-10 transition-all duration-300" style={{ width: `${(meta.step / 3) * 80}%` }}></div>
                      
                      {STEPS.map((step, idx) => (
                        <div key={step} className="flex-1 flex flex-col items-center">
                           <div className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] mb-2 ${
                             meta.step > idx ? 'bg-black text-white' : meta.step === idx ? 'bg-black border-2 border-gray-300 w-4 h-4' : 'bg-gray-300'
                           }`}>
                             {meta.step > idx && <Check className="w-3 h-3" />}
                           </div>
                           <div className={`text-[12px] text-center mt-1 ${meta.step >= idx ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>
                             {step}
                           </div>
                           {meta.step >= idx && idx === 0 && (
                             <div className="text-[10px] text-gray-400 mt-1 whitespace-nowrap text-center">
                               {order.createTime.split(' ')[0]}<br/>(GMT-5)
                             </div>
                           )}
                        </div>
                      ))}
                   </div>
                </div>
             </div>
          </div>

          {/* Details Section Tabs */}
          <div className="bg-[#fafafa] mb-4">
             <div className="flex border-b border-gray-200 px-5 pt-3">
               <button className="pb-3 border-b-2 border-[#e31837] text-gray-800 font-bold text-[14px] px-2 me-6 relative top-[1px]">Order Details</button>
               <button className="pb-3 text-gray-500 text-[14px] px-2 me-6 hover:text-gray-800">Payment Details</button>
               <button className="pb-3 text-gray-500 text-[14px] px-2 hover:text-gray-800">Shipping Details</button>
             </div>
          </div>

          <div className="bg-white border border-gray-200">
            {/* Buyer Info */}
            <div className="p-6">
              <h3 className="font-bold text-[15px] mb-4 text-gray-800">Buyer Info.</h3>
              <div className="flex gap-6">
                 <div className="w-[300px] bg-[#fafafa] p-4 text-[12px] text-gray-600 rounded">
                   <div className="flex mb-2">
                     <span className="w-[50px] text-gray-400 text-right pr-2">Buyer:</span>
                     <span className="text-gray-800">Micautotest</span>
                   </div>
                   <div className="flex">
                     <span className="w-[50px] text-gray-400 text-right pr-2">Email:</span>
                     <span className="text-gray-800">mictest1996@outlook.com</span>
                   </div>
                 </div>

                 <div className="flex-1 border-l-[3px] border-[#e31837] bg-[#fafafa] p-4 rounded-r relative overflow-hidden flex gap-8">
                    <div className="flex-1">
                      <h4 className="font-bold text-[13px] text-gray-800 mb-2">Shipping Address:</h4>
                      <div className="text-[12px] text-gray-800">
                        micAutoTest +61-100000000<br/>
                        ceshi ceshi ceshi, ceshi, New South Wales,<br/>
                        00000000, Australia
                      </div>
                    </div>
                    <div className="w-[1px] bg-gray-200 my-2"></div>
                    <div className="flex-1">
                      <h4 className="font-bold text-[13px] text-gray-800 mb-2">Billing Address:</h4>
                      <div className="text-[12px] text-gray-800">
                        micAutoTest +61-100000000<br/>
                        ceshi ceshi ceshi, ceshi, New South Wales,<br/>
                        00000000, Australia
                      </div>
                    </div>
                 </div>
              </div>
            </div>

            <div className="h-[10px] bg-[#f0f2f5]"></div>
            
            {/* Product Info */}
            <div className="p-6">
              <h3 className="font-bold text-[15px] mb-2 text-gray-800">Product Info.</h3>
              <div className="text-[12px] text-gray-500 flex items-center gap-2 mb-4">
                 Seller: <span className="text-gray-800">{order.supplierName}</span>
                 <a href="#" className="text-blue-500 flex items-center gap-1 hover:underline ml-2">Chat with Supplier</a>
              </div>
              
              <table className="w-full text-left text-[12px]">
                <thead className="bg-[#fafafa] text-gray-500 border-y border-gray-200">
                  <tr>
                    <th className="py-2 px-4 w-[50px]">NO.</th>
                    <th className="py-2 px-4">Products</th>
                    <th className="py-2 px-4 w-[150px]">Price</th>
                    <th className="py-2 px-4 w-[150px]">Purchase Qty</th>
                    <th className="py-2 px-4 text-right">The Price of Products</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-4 px-4 text-gray-500">1</td>
                    <td className="py-4 px-4">
                       <div className="flex items-center gap-3">
                         <div className="w-[50px] h-[50px] bg-gray-50 border border-gray-100 flex items-center justify-center p-0.5">
                           <img src={order.productImg} className="max-w-full max-h-full mix-blend-multiply" />
                         </div>
                         <a href="#" className="text-blue-500 hover:underline max-w-[250px] line-clamp-2">{order.productName}</a>
                       </div>
                    </td>
                    <td className="py-4 px-4 text-gray-800">${order.unitPrice.toFixed(2)}/Rolls</td>
                    <td className="py-4 px-4 text-gray-800">{order.quantity} Rolls</td>
                    <td className="py-4 px-4 text-right font-bold text-gray-800">${(order.totalAmount).toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
              <div className="bg-[#fafafa] py-3 px-4 text-right text-[13px] border-b border-gray-200">
                 Total Price of Products: <span className="font-bold text-gray-800 ml-2">${(order.totalAmount).toFixed(2)}</span>
              </div>
            </div>

            <div className="h-[10px] bg-[#f0f2f5]"></div>
            
            {/* Remark */}
            <div className="p-6">
              <h3 className="font-bold text-[15px] mb-4 text-gray-800">Remark</h3>
              <div className="border border-gray-200 rounded p-4 text-[12px] text-gray-600 bg-white">
                 <div className="flex gap-4 mb-4 pb-4 border-b border-gray-100">
                    <div className="w-[100px] shrink-0 text-gray-500 text-right">Buyer Remarks:</div>
                    <div className="flex-1">
                      <p className="mb-2">Can you send me a dozen samples for this order Can you send me a dozen samples for this order Can you send me a dozen samples for this order...</p>
                      <div className="flex gap-2">
                        <button className="border border-gray-200 px-2 py-1 text-gray-500 hover:text-blue-500 flex items-center gap-1 bg-[#fafafa]">
                          <span className="text-red-500">📎</span> beizhufujian.jpg
                        </button>
                      </div>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-[100px] shrink-0 text-gray-500 text-right">Supplier Remarks:</div>
                    <div className="flex-1">
                      <p className="mb-2">Can you send me a dozen samples for this order Can you send me a dozen samples for this order Can you send me a dozen samples for this order...</p>
                    </div>
                 </div>
              </div>
            </div>

            <div className="h-[10px] bg-[#f0f2f5]"></div>
            
            {/* Logistics Info */}
            <div className="p-6">
              <h3 className="font-bold text-[15px] mb-4 text-gray-800">Logistics Info.</h3>
              <div className="grid grid-cols-2 gap-y-3 text-[12px]">
                 <div className="flex">
                   <span className="w-[120px] text-gray-400 text-right pr-4 shrink-0">Shipping Method:</span>
                   <span className="text-gray-800 font-medium">Express</span>
                 </div>
                 <div className="flex">
                   <span className="w-[120px] text-gray-400 text-right pr-4 shrink-0">Service Provider:</span>
                   <span className="text-gray-800 flex items-center gap-2">4PX EXPRESS-specia <span className="bg-red-50 text-red-500 border border-red-200 px-1 text-[10px] rounded scale-90 inline-block">Logistics Partner</span></span>
                 </div>
                 <div className="flex">
                   <span className="w-[120px] text-gray-400 text-right pr-4 shrink-0">Dispatch Days:</span>
                   <span className="text-gray-800">1day(s) after the initial payment is received.</span>
                 </div>
                 <div className="flex">
                   <span className="w-[120px] text-gray-400 text-right pr-4 shrink-0">Trade Terms:</span>
                   <span className="text-gray-800 flex items-center gap-1">FOB <span className="w-3 h-3 rounded-full bg-blue-500 text-white flex items-center justify-center text-[8px]">?</span></span>
                 </div>
                 <div className="flex">
                   <span className="w-[120px] text-gray-400 text-right pr-4 shrink-0">Shipping Cost:</span>
                   <span className="text-gray-800 font-medium">$90.00</span>
                 </div>
                 <div className="flex">
                   <span className="w-[120px] text-gray-400 text-right pr-4 shrink-0">Insurance:</span>
                   <span className="text-gray-800 font-medium">$10.00</span>
                 </div>
              </div>
            </div>

            <div className="h-[10px] bg-[#f0f2f5]"></div>

            {/* Cost Info */}
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                 <h3 className="font-bold text-[15px] text-gray-800">Cost Info.</h3>
                 <a href="#" className="text-blue-500 text-[13px] hover:underline">View Payment Method</a>
              </div>
              <div className="border border-gray-200 flex text-[13px]">
                 <div className="flex-1 flex flex-col">
                   <div className="flex border-b border-gray-200 bg-[#fafafa] text-gray-500">
                     <div className="flex-1 py-3 px-4">Amount Type</div>
                   </div>
                   <div className="flex border-b border-gray-200">
                     <div className="flex-1 py-3 px-4 text-gray-500">Total Price of Products</div>
                     <div className="w-[150px] py-3 px-4 text-gray-800 text-left border-l border-gray-200">${(order.totalAmount).toFixed(2)}</div>
                   </div>
                   <div className="flex border-b border-gray-200">
                     <div className="flex-1 py-3 px-4 text-gray-500">Shipping Cost</div>
                     <div className="w-[150px] py-3 px-4 text-gray-800 text-left border-l border-gray-200">$90.00</div>
                   </div>
                   <div className="flex">
                     <div className="flex-1 py-3 px-4 text-gray-500">Insurance</div>
                     <div className="w-[150px] py-3 px-4 text-gray-800 text-left border-l border-gray-200">$10.00</div>
                   </div>
                 </div>

                 <div className="w-[150px] shrink-0 border-l border-gray-200 flex flex-col">
                   <div className="py-3 px-4 bg-[#fafafa] text-gray-500 border-b border-gray-200 mb-auto">Total Orderount</div>
                   <div className="py-3 px-4 font-bold text-[15px] text-gray-800 mt-6">
                     ${(order.totalAmount + 100).toFixed(2)}
                   </div>
                   <div className="flex-1"></div>
                 </div>
                 
                 {(order.status !== 'Awaiting Quotation') && (
                    <div className="flex-1 shrink-0 border-l border-gray-200 flex flex-col">
                      <div className="h-[43px] bg-[#fafafa] border-b border-gray-200"></div>
                      <div className="flex border-b border-gray-200 h-[64px] items-center">
                        <div className="flex-1 py-3 px-4 text-gray-500">Initial</div>
                        <div className="w-[150px] py-3 px-4 text-gray-800 text-left border-l border-gray-200">$300.00</div>
                      </div>
                      <div className="flex h-[43px] items-center">
                        <div className="flex-1 py-3 px-4 text-gray-500">Balance</div>
                        <div className="w-[150px] py-3 px-4 text-gray-800 text-left border-l border-gray-200">${(order.totalAmount + 100 - 300).toFixed(2)}</div>
                      </div>
                    </div>
                 )}
              </div>
            </div>
            
            {order.status === 'Unpaid' && (
              <div className="p-6 py-4 flex justify-between items-center bg-[#fafafa] border-t border-gray-200">
                 <div className="flex items-center gap-4">
                   <select className="border border-gray-300 rounded px-2 py-1 text-[12px] text-gray-600 bg-white">
                     <option>Coupon</option>
                   </select>
                   <div className="text-[15px] font-bold text-gray-800">
                     Subtotal: <span className="text-[#e31837] text-[18px]">${(order.totalAmount + 100).toFixed(2)}</span>
                   </div>
                 </div>
                 <button className="bg-[#ff6600] text-white px-8 py-2 rounded-full text-[14px] font-medium hover:bg-[#e65c00]">Pay the initial</button>
              </div>
            )}
            
          </div>
       </div>

       {/* Modals */}
       {modalType === 'request-modification' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-[12px] shadow-xl w-[500px]">
            <div className="flex justify-between items-center px-6 py-4">
              <h3 className="text-[18px] font-bold text-gray-900">Modify Order</h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="px-6 py-2">
              <p className="text-[13px] text-gray-600 mb-4">
                Describe how you want to modify the order and chat with the supplier to follow up.
              </p>
              <textarea 
                placeholder="Please fill in"
                className="w-full border border-gray-300 rounded-[8px] p-3 text-[14px] h-[120px] resize-none focus:outline-none focus:border-blue-500"
              />
              <div className="text-right text-[12px] text-gray-400 mt-1">0/500</div>
            </div>
            <div className="px-6 py-6 flex justify-center gap-4">
              <button onClick={closeModal} className="px-8 py-2 rounded-full bg-[#ff6600] text-white text-[14px] font-medium hover:bg-[#e65c00]">Confirm</button>
              <button onClick={closeModal} className="px-8 py-2 rounded-full border border-gray-300 text-gray-700 text-[14px] font-medium hover:bg-gray-50 relative top-[-1px]">Cancel</button>
            </div>
          </div>
        </div>
       )}

       {modalType === 'cancel-order' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-[12px] shadow-xl w-[500px]">
            <div className="flex justify-between items-center px-6 py-4">
              <h3 className="text-[18px] font-bold text-gray-900">Cancel order</h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="px-6 py-2">
              <p className="text-[13px] text-gray-900 font-medium mb-1">
                Please tell us what was the reason for canceling this order?
              </p>
              <p className="text-[13px] text-gray-500 mb-4">
                Tell us why you would like to cancel
              </p>
              <div className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-2">
                {[
                  'Shipping fee increased',
                  'No stock',
                  'Order is not paid within 30 days',
                  'Unable to ship in accordance to agreed shipping method',
                  'Unable to ship in accordance to agreed shipping time',
                  'No longer needed',
                  'Wrong order information or a new order will be placed',
                  'Product price increased',
                  'Others'
                ].map((reason, idx) => (
                  <label key={idx} className="flex items-center gap-3 cursor-pointer group">
                    <input type="radio" name="cancelReason" className="w-4 h-4 text-[#ff6600] border-gray-300 focus:ring-[#ff6600]" />
                    <span className="text-[13px] text-gray-700">{reason}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="px-6 py-6 flex justify-center gap-4">
              <button onClick={closeModal} className="px-8 py-2 rounded-full bg-[#ff6600] text-white text-[14px] font-medium hover:bg-[#e65c00]">Confirm</button>
              <button onClick={closeModal} className="px-8 py-2 rounded-full border border-gray-300 text-gray-700 text-[14px] font-medium hover:bg-gray-50 relative top-[-1px]">Cancel</button>
            </div>
          </div>
        </div>
       )}

    </div>
  );
}


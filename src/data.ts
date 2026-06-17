export type TabCategory = 
  | 'All Orders'
  | 'Awaiting Quotation' 
  | 'To be confirmed' 
  | 'Payment Unsettled' 
  | 'Unshipped' 
  | 'In transit' 
  | 'Completed' 
  | 'Closed' 
  | 'Refund /Chargeback';

export type OrderStatus =
  | 'Awaiting Quotation'
  | 'Unpaid'
  | 'Unsettled/Unshipped'
  | 'Unsettled/In transit'
  | 'Paid in full / In transit'
  | 'Unsettled / Received'
  | 'Completed'
  | 'Refund /Chargeback'
  | 'To be confirmed';

export interface Order {
  id: string;
  isSample?: boolean;
  productImg: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  totalAmount: number;
  status: OrderStatus;
  tabCategory: TabCategory;
  createTime: string; 
  supplierName: string;
  orderSource: string;
  notice?: string;
}

export const mockOrders: Order[] = [
  {
    id: '16778578533100685',
    isSample: true,
    productImg: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200&h=200&fit=crop',
    productName: 'CE IP67 12V 24V 30watt 40W 50W 80W Luminate Outdoor LED Solar Street L...',
    unitPrice: 2.99,
    quantity: 100,
    totalAmount: 300.00,
    status: 'Awaiting Quotation',
    tabCategory: 'Awaiting Quotation',
    createTime: 'Nov 29, 2022 01:48:43',
    supplierName: 'Focus Tech88 Co., Ltd.',
    orderSource: 'Supplier Drafted Order'
  },
  {
    id: '16778578533100683',
    isSample: true,
    productImg: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=200&h=200&fit=crop',
    productName: 'CE IP67 12V 24V 30watt 40W 50W 80W Luminate Outdoor LED Solar Street L...',
    unitPrice: 2.99,
    quantity: 100,
    totalAmount: 300.00,
    status: 'Unpaid',
    tabCategory: 'Payment Unsettled',
    createTime: 'Nov 29, 2022 01:48:43',
    supplierName: 'Focus Tech88 Co., Ltd.',
    orderSource: 'Supplier Drafted Order'
  },
  {
    id: '16778578533100684',
    productImg: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=200&h=200&fit=crop',
    productName: 'CE IP67 12V 24V 30watt 40W 50W 80W Luminate Outdoor LED Solar Street L...',
    unitPrice: 2.99,
    quantity: 100,
    totalAmount: 300.00,
    status: 'Unsettled/Unshipped',
    tabCategory: 'Unshipped',
    createTime: 'Nov 29, 2022 01:48:43',
    supplierName: 'Focus Tech88 Co., Ltd.',
    orderSource: 'Supplier Drafted Order'
  },
  {
    id: '16778578533100686',
    productImg: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200&h=200&fit=crop',
    productName: 'CE IP67 12V 24V 30watt 40W 50W 80W Luminate Outdoor LED Solar Street L...',
    unitPrice: 2.99,
    quantity: 100,
    totalAmount: 300.00,
    status: 'Paid in full / In transit',
    tabCategory: 'In transit',
    createTime: 'Nov 29, 2022 01:48:43',
    supplierName: 'Focus Tech88 Co., Ltd.',
    orderSource: 'Supplier Drafted Order'
  },
  {
    id: '16778578533100687',
    productImg: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=200&h=200&fit=crop',
    productName: 'CE IP67 12V 24V 30watt 40W 50W 80W Luminate Outdoor LED Solar Street L...',
    unitPrice: 2.99,
    quantity: 100,
    totalAmount: 300.00,
    status: 'Completed',
    tabCategory: 'Completed',
    createTime: 'Nov 29, 2022 01:48:43',
    supplierName: 'Focus Tech88 Co., Ltd.',
    orderSource: 'Supplier Drafted Order'
  },
  {
    id: '16778578533100688',
    productImg: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=200&h=200&fit=crop',
    productName: 'CE IP67 12V 24V 30watt 40W 50W 80W Luminate Outdoor LED Solar Street L...',
    unitPrice: 2.99,
    quantity: 100,
    totalAmount: 300.00,
    status: 'Refund /Chargeback',
    tabCategory: 'Refund /Chargeback',
    createTime: 'Nov 29, 2022 01:48:43',
    supplierName: 'Focus Tech88 Co., Ltd.',
    orderSource: 'Supplier Drafted Order',
    notice: 'The order is frozen due to refund request.'
  },
  {
    id: '16778578533100689',
    productImg: 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200&h=200&fit=crop',
    productName: 'CE IP67 12V 24V 30watt 40W 50W 80W Luminate Outdoor LED Solar Street L...',
    unitPrice: 2.99,
    quantity: 100,
    totalAmount: 300.00,
    status: 'To be confirmed',
    tabCategory: 'To be confirmed',
    createTime: 'Nov 29, 2022 01:48:43',
    supplierName: 'Focus Tech88 Co., Ltd.',
    orderSource: 'Supplier Drafted Order',
    notice: 'Please confirm the order update.'
  }
];

export const getStatusColor = (status: OrderStatus) => {
  switch (status) {
    case 'Unpaid':
    case 'Unsettled/Unshipped':
    case 'Unsettled/In transit':
    case 'Unsettled / Received':
    case 'To be confirmed':
      return 'text-orange-500';
    case 'Completed': return 'text-green-600';
    case 'Refund /Chargeback': return 'text-red-500';
    default: return 'text-gray-800';
  }
};

export const getActionBtn = (status: OrderStatus) => {
  switch (status) {
    case 'Unpaid': 
      return { primaryText: 'Pay the Initial', primaryStyle: 'bg-white border text-gray-700', secondaryText: 'Request Revision' };
    case 'Unsettled/Unshipped':
    case 'Unsettled/In transit':
    case 'Unsettled / Received':
      return { primaryText: 'Pay the Balance', primaryStyle: 'bg-white border text-gray-700', secondaryText: 'Request Revision' };
    case 'Paid in full / In transit':
      return { primaryText: 'Confirm Receipt', primaryStyle: 'bg-white border border-gray-300 text-gray-700', secondaryText: 'Request Revision' };
    case 'Completed':
      return { primaryText: 'Write a Review', primaryStyle: 'bg-white border text-gray-700', secondaryText: 'Request Refund' };
    case 'To be confirmed':
      return { primaryText: 'Confirm Now', primaryStyle: 'bg-black text-white hover:bg-gray-800', secondaryText: 'Request Refund' };
    default: 
      return null;
  }
};

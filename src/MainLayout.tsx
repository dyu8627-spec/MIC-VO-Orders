import { Outlet, Link, useLocation } from 'react-router-dom';
import { Mail, ShoppingCart, User, ChevronDown, MessageSquare } from 'lucide-react';

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#f3f4f6] font-sans text-sm">
      {/* Top Header */}
      <header className="bg-white px-8 py-3 flex items-center justify-between border-b">
        <div className="flex items-center gap-2">
          <div className="text-[#e31837] font-bold text-3xl italic tracking-tighter">M</div>
          <div className="flex flex-col">
            <span className="text-xl font-bold leading-none text-gray-800">Made-in-China</span>
            <span className="text-[10px] text-gray-500 leading-none mt-1">Connecting Buyers with Chinese Suppliers</span>
          </div>
        </div>

        <div className="flex items-center gap-6 text-gray-600">
          <button className="hover:text-gray-900"><Mail className="w-5 h-5" /></button>
          <button className="hover:text-gray-900"><ShoppingCart className="w-5 h-5" /></button>
          <button className="text-[#e31837]"><User className="w-5 h-5" /></button>
          <div className="h-4 w-px bg-gray-300"></div>
          <button className="flex items-center gap-1 hover:text-gray-900">
            Buyer <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
          <button className="flex items-center gap-1 hover:text-gray-900">
            Apps <ChevronDown className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </header>

      {/* Internal Navigation */}
      <nav className="bg-[#4a4a4a] text-white px-8 h-12 flex items-center text-[15px]">
        <Link 
          to="/" 
          className={`h-full flex items-center px-6 border-b-2 hover:bg-black/20 ${location.pathname === '/' ? 'border-white bg-[#333333]' : 'border-transparent'}`}
        >
          Virtual Office
        </Link>
        <Link 
          to="#" 
          className="h-full flex items-center px-6 border-b-2 border-transparent hover:bg-black/20"
        >
          Buying Leads
        </Link>
        
        {/* Transactions Dropdown Indicator */}
        <div className="relative group h-full">
          <Link 
            to="/transactions/my-orders" 
            className={`h-full flex items-center px-6 border-b-2 hover:bg-black/20 ${location.pathname.startsWith('/transactions') ? 'border-white bg-[#333333]' : 'border-transparent'}`}
          >
            Transactions
          </Link>
        </div>

        <Link 
          to="#" 
          className="h-full flex items-center px-6 border-b-2 border-transparent hover:bg-black/20"
        >
          My Lists
        </Link>

        <div className="ml-4 flex items-center">
          <button className="bg-[#467499] hover:bg-[#345b7a] text-white px-4 py-1.5 rounded-full flex items-center gap-2 text-sm transition-colors">
            <div className="w-2 h-2 rounded-full bg-white opacity-80 border border-blue-200 shadow-[0_0_5px_#fff]"></div>
            TradeMessenger
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="max-w-[1400px] mx-auto w-full pb-12">
        <Outlet />
      </main>

      {/* Floating Messenger Widget */}
      <div className="fixed bottom-0 right-8 bg-white border border-gray-200 rounded-t-lg shadow-lg flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-50">
        <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-500"></div>
        <span className="font-medium text-gray-700">TradeMessenger</span>
      </div>
    </div>
  );
}

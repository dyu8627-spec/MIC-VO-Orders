import React from 'react';
import { Volume2, ChevronRight, User, Star, Copy, Download, Search } from 'lucide-react';
import { ProductCard, FindProductsCard } from '../components/ProductCard';
import { MyOrdersWidget } from '../components/MyOrdersWidget';
import { Link } from 'react-router-dom';

export default function VirtualOffice() {
  return (
    <div className="pt-6 px-8 flex flex-col gap-5">
      {/* Bulletin Board */}
      <div className="bg-white rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
        <h2 className="text-[22px] font-bold text-gray-800 mb-3">Bulletin Board</h2>
        <div className="flex flex-col gap-2.5">
          <div className="flex items-start gap-2">
            <Volume2 className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
            <div className="text-gray-600 text-[13px] leading-relaxed">
              Your <a href="#" className="text-blue-600 hover:underline">company profile</a> has not been accepted. Please edit and submit it again.<br />
              <span className="text-gray-500">Please note that your Email wangjiahui0922@made-in-china.com doesn\'t work properly. Please provide a valid one. Thanks!</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <a href="#" className="text-blue-600 hover:underline text-[13px]">One-Stop Building Materials & Furniture Sourcing</a>
          </div>
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <a href="#" className="text-blue-600 hover:underline text-[13px]">Bind WhatsApp: Never Miss Updates</a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-5">
        {/* User Profile Card */}
        <div className="col-span-5 bg-white rounded-lg px-6 py-8 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex items-center justify-between">
          <div className="flex items-center gap-5 relative w-1/2">
            <div className="w-[72px] h-[72px] rounded-full bg-[#82a3c7] flex items-center justify-center flex-shrink-0 relative overflow-hidden">
               <User className="w-10 h-10 text-white/50" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-2">Hi, jiahui</h2>
              <button className="text-[13px] text-gray-600 border border-gray-200 rounded-full px-3 py-1 hover:border-gray-400 flex items-center gap-1 group">
                My Account <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-1/2 pl-5">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2 text-[13px] text-gray-600">
                 Star Level: <span className="bg-yellow-400 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm flex items-center gap-1"><Star className="w-3 h-3 fill-current" /> LEVEL 2</span>
               </div>
               <button className="text-[13px] text-gray-500 hover:text-blue-600 flex items-center">
                 My Benefits <ChevronRight className="w-3.5 h-3.5" />
               </button>
            </div>
            
            <div className="bg-gray-50 rounded px-3 py-2 text-[13px] text-gray-600 flex items-center justify-between">
              <span className="truncate w-full pr-2">Email: wangjiahui0922@made-in-china.com</span>
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="col-span-7 bg-white rounded-lg p-6 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex justify-around items-center">
          <div className="flex flex-col items-center cursor-pointer group">
            <span className="text-[34px] font-bold text-gray-800 leading-none mb-1 group-hover:text-blue-600">0</span>
            <span className="text-[13px] text-gray-500 group-hover:text-blue-600">Awaiting Inquiries</span>
          </div>
          <div className="w-px h-12 bg-gray-100"></div>
          <div className="flex flex-col items-center cursor-pointer group">
            <span className="text-[34px] font-bold text-gray-800 leading-none mb-1 group-hover:text-blue-600">0</span>
            <span className="text-[13px] text-gray-500 group-hover:text-blue-600">Awaiting Quotations</span>
          </div>
          <div className="w-px h-12 bg-gray-100"></div>
          <div className="flex flex-col items-center cursor-pointer group">
            <span className="text-[34px] font-bold text-gray-800 leading-none mb-1 group-hover:text-blue-600">0</span>
            <span className="text-[13px] text-gray-500 group-hover:text-blue-600">Pending Payments</span>
          </div>
        </div>
      </div>

      {/* Orders & Browsing Modules */}
      <div className="grid grid-cols-12 gap-5">
        {/* Left Column: Orders */}
        <div className="col-span-7 h-full">
           <MyOrdersWidget />
        </div>

        {/* Right Column: Browsing & Favorites */}
        <div className="col-span-5 flex flex-col gap-5 h-full">
          {/* Browsing History */}
          <div className="bg-white rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex-1 flex flex-col">
            <h2 className="text-[16px] font-bold text-gray-800 mb-4">Browsing History</h2>
            <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 flex-1">
              <ProductCard 
                image="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200&h=200&fit=crop"
                title="Wooden DIY Traffic Light Toy for Kids' Stem..." 
                price="US$3.19-3.35" 
                moq="1000 Pieces" 
              />
              <ProductCard 
                image="https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=200&h=200&fit=crop"
                title="Wholesale Educational Plaything Girls Children..." 
                price="US$0.30-0.58" 
                moq="30 Pieces" 
              />
              <ProductCard 
                image="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=200&h=200&fit=crop"
                title="Crystals Prom Gown V-Neck Silver Champagn..." 
                price="US$79.00-149.00" 
                moq="1 Piece" 
              />
              <div className="flex justify-center items-center h-full">
                <FindProductsCard />
              </div>
            </div>
          </div>
          
          {/* Favorites */}
          <div className="bg-white rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] flex-1 flex flex-col">
             <h2 className="text-[16px] font-bold text-gray-800 mb-4">Favorites</h2>
             <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 flex-1">
               <ProductCard 
                image="https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=200&h=200&fit=crop"
                title="Wooden DIY Traffic Light Toy for Kids' Stem..." 
                price="US$3.19-3.35" 
                moq="1000 Pieces" 
               />
               <ProductCard 
                image="https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=200&h=200&fit=crop"
                title="Wholesale Educational Plaything Girls Children..." 
                price="US$0.30-0.58" 
                moq="30 Pieces" 
               />
               <div className="flex flex-col h-full border border-gray-100 rounded-lg p-4 justify-center items-center text-center cursor-pointer hover:shadow-md transition-shadow">
                 <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                   <Search className="w-5 h-5 text-gray-400" />
                 </div>
                 <div className="font-medium text-gray-800 text-[13px] mb-1">Find more products</div>
                 <div className="text-[11px] text-gray-500">Explore recommendations</div>
               </div>
             </div>
          </div>
        </div>
      </div>

      {/* Trade Service */}
      <div className="bg-white rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] mt-2">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-[16px] font-bold text-gray-800">Trade Service</h2>
          <a href="#" className="text-[13px] text-gray-500 hover:text-blue-600 flex items-center">
            View More <ChevronRight className="w-3.5 h-3.5" />
          </a>
        </div>
        <div className="grid grid-cols-5 gap-4 mb-6">
          {/* Using dummy visual blocks instead of specific icons since the screenshot uses 3D styled illustrations */}
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="w-full h-[88px] rounded-t-lg bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center overflow-hidden">
               <div className="w-16 h-16 bg-blue-200/50 rounded-lg transform -rotate-12 group-hover:rotate-0 transition-transform"></div>
            </div>
            <div className="bg-gray-50 w-full text-center py-2 rounded-b-lg font-bold text-[14px] text-gray-800 group-hover:text-blue-600 transition-colors">
              Easy Sourcing
            </div>
          </div>
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="w-full h-[88px] rounded-t-lg bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center overflow-hidden">
                <div className="w-16 h-12 bg-indigo-200/50 rounded transform rotate-12 group-hover:rotate-0 transition-transform"></div>
            </div>
            <div className="bg-gray-50 w-full text-center py-2 rounded-b-lg font-bold text-[14px] text-gray-800 group-hover:text-blue-600 transition-colors">
              TradeMessenger
            </div>
          </div>
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="w-full h-[88px] rounded-t-lg bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center overflow-hidden">
               <div className="flex gap-1 group-hover:scale-110 transition-transform">
                  <User className="w-6 h-6 text-pink-300" />
                  <User className="w-6 h-6 text-pink-400" />
                  <User className="w-8 h-8 text-pink-500 -mt-2" />
               </div>
            </div>
            <div className="bg-gray-50 w-full text-center py-2 rounded-b-lg font-bold text-[14px] text-gray-800 group-hover:text-blue-600 transition-colors">
              Find Audited Supplier
            </div>
          </div>
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="w-full h-[88px] rounded-t-lg bg-gradient-to-br from-teal-50 to-green-100 flex items-center justify-center overflow-hidden">
               <div className="w-12 h-14 bg-teal-200/50 rounded-b-full group-hover:scale-110 transition-transform"></div>
            </div>
            <div className="bg-gray-50 w-full text-center py-2 rounded-b-lg font-bold text-[14px] text-gray-800 group-hover:text-blue-600 transition-colors">
              Secured Trading Service
            </div>
          </div>
          <div className="flex flex-col items-center cursor-pointer group">
            <div className="w-full h-[88px] rounded-t-lg bg-gradient-to-br from-indigo-50 to-purple-100 flex items-center justify-center overflow-hidden">
                <div className="w-12 h-12 rounded-full border-4 border-indigo-200/50 group-hover:scale-110 transition-transform"></div>
            </div>
            <div className="bg-gray-50 w-full text-center py-2 rounded-b-lg font-bold text-[14px] text-gray-800 group-hover:text-blue-600 transition-colors">
              Trade Dispute Complaint
            </div>
          </div>
        </div>

        {/* Banners */}
        <div className="grid grid-cols-3 gap-4">
          <div className="h-[120px] bg-[#34495e] rounded-lg overflow-hidden relative cursor-pointer group">
            <div className="absolute inset-0 pattern-opacity-10 opacity-20"></div>
            <div className="h-full flex items-center px-6">
              <h3 className="text-white font-bold text-xl leading-tight w-2/3">One-Stop Building Materials & Furniture Sourcing</h3>
            </div>
            {/* dummy image space */}
          </div>
          <div className="h-[120px] bg-[#1a2b4c] rounded-lg overflow-hidden relative cursor-pointer group">
            <div className="h-full flex items-center justify-center gap-4">
               <h3 className="text-[#e2c5aa] font-bold text-2xl">Star Suppliers</h3>
               <div className="w-16 h-16 rounded-full bg-[#d4af37] flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                 <Star className="w-10 h-10 text-white fill-white" />
               </div>
            </div>
          </div>
          <div className="h-[120px] bg-[#2e9c4c] rounded-lg overflow-hidden relative cursor-pointer group px-6 py-4 flex flex-col justify-center">
             <h3 className="text-white font-bold text-2xl mb-1">Bind WhatsApp</h3>
             <span className="text-white/90 text-sm">Never Miss Updates</span>
          </div>
        </div>
      </div>

      {/* Connect & Download */}
      <div className="bg-white rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.05)] mt-2">
        <h2 className="text-[16px] font-bold text-gray-800 mb-6">Connect & Download</h2>
        <div className="grid grid-cols-2 gap-5">
          <div className="bg-[#f8f9fa] rounded p-6 flex flex-col justify-between min-h-[140px]">
            <div className="flex items-center gap-2 font-bold mb-4 text-[#333]">
              <span className="text-xl">📞</span> Contact Us
            </div>
             <div className="flex justify-between items-end">
               <div className="flex flex-col gap-2">
                 <span className="text-[13px] text-gray-600">Tel: +86-25-666 77777</span>
                 <span className="text-[13px] text-gray-600">Need Help? <a href="#" className="text-blue-500 hover:underline">Click Here</a></span>
               </div>
               <div className="flex items-center gap-3">
                 <div className="w-16 h-16 bg-white p-1 flex items-center justify-center">
                   <div className="w-full h-full bg-gray-200" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), repeating-linear-gradient(45deg, #000 25%, #fff 25%, #fff 75%, #000 75%, #000)', backgroundPosition: '0 0, 4px 4px', backgroundSize: '8px 8px' }}></div>
                 </div>
                 <span className="text-[13px] text-gray-600">WhatsApp service</span>
               </div>
             </div>
          </div>
          
          <div className="bg-[#f8f9fa] rounded p-6 flex flex-col min-h-[140px]">
            <div className="flex items-center gap-2 font-bold mb-4 text-[#333]">
              <Download className="w-5 h-5 text-gray-700" /> Download Made-in-China.com App
            </div>
            <div className="flex items-end gap-5">
                <div className="w-20 h-20 bg-white p-1">
                   <div className="w-full h-full bg-gray-200" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), repeating-linear-gradient(45deg, #000 25%, #fff 25%, #fff 75%, #000 75%, #000)', backgroundPosition: '0 0, 4px 4px', backgroundSize: '8px 8px' }}></div>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-[13px] text-gray-600">Tap into Promising Chances Anytime</span>
                  <div className="flex gap-2">
                    <button className="bg-black text-white px-3 py-1.5 rounded flex items-center gap-2 hover:bg-gray-800 transition-colors">
                       <span className="w-4 h-4 bg-white rounded-full flex items-center justify-center text-black text-[10px] font-bold">🍎</span>
                       <div className="flex flex-col items-start leading-none">
                         <span className="text-[9px]">Download on the</span>
                         <span className="text-[13px] font-semibold">App Store</span>
                       </div>
                    </button>
                    <button className="bg-black text-white px-3 py-1.5 rounded flex items-center gap-2 hover:bg-gray-800 transition-colors">
                       <span className="w-4 h-4 bg-white rounded flex items-center justify-center text-black text-[10px] font-bold">G</span>
                       <div className="flex flex-col items-start leading-none">
                         <span className="text-[9px]">GET IT ON</span>
                         <span className="text-[13px] font-semibold">Google Play</span>
                       </div>
                    </button>
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

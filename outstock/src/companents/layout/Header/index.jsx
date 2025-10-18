import React, { useState } from "react";
import { navigationData } from "../../../constants/navbar";

export default function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-10 py-13 flex justify-between items-center h-16">
                <a href="/" className="flex-shrink-0">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQez_2sAwpAOngR75enUOLKYKiYMpZe2Oip7oVnXJTW-dSfehlFsWK3WMbhNC2rJSN4fNU&usqp=CAU" alt="Outstock Logo" className="h-[120px] mt-[-14px] w-auto object-contain" />
                </a>

                <nav className="hidden lg:flex items-center gap-10 h-full">
                    <a href="#" className="font-[cursive] text-[21px] text-black hover:text-[#614D3A] flex items-center h-full" style={{ fontFamily: "Story Script" }}>Home</a>

                    <div className="relative group flex items-center h-full">
                        <button className="font-[cursive] text-[21px] text-black hover:text-[#614D3A] flex items-center h-full" style={{ fontFamily: "Story Script" }}>Shop</button>
                        <div className="absolute mt-[20px] top-full left-0  w-48 bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                            {navigationData.shop.map((item) => (
                                <a key={item.id} href={item.url} className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#614D3A] border-b last:border-b-0">{item.name}</a>
                            ))}
                        </div>
                    </div>

                    <div className="relative group flex items-center h-full">
                        <button className="font-[cursive] text-[21px] text-black hover:text-[#614D3A] flex items-center h-full" style={{ fontFamily: "Story Script" }}>Product</button>
                        <div className="absolute top-full left-0 mt-[20px] w-48 bg-white shadow-lg border border-gray-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                            {navigationData.product.map((item) => (
                                <a key={item.id} href={item.url} className="block px-4 py-3 text-gray-700 hover:bg-gray-50 hover:text-[#614D3A] border-b last:border-b-0">{item.name}</a>
                            ))}
                        </div>
                    </div>

                    <a href="#" className="font-[cursive] text-[21px] text-black hover:text-[#614D3A] flex items-center h-full" style={{ fontFamily: "Story Script" }}>Collections</a>
                    <a href="#" className="font-[cursive] text-[21px] text-black hover:text-[#614D3A] flex items-center h-full" style={{ fontFamily: "Story Script" }}>Blog</a>
                    <a href="#" className="font-[cursive] text-[21px] text-black hover:text-[#614D3A] flex items-center h-full" style={{ fontFamily: "Story Script" }}>Pages</a>
                </nav>

                <div className="flex items-center gap-4">
                    <button className="p-2 rounded-full hover:border border-[#614D3A]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                    </button>
                    <a href="/cart" className="p-2 rounded-full hover:border border-[#614D3A]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5" /><path d="M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244" /><path d="M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05" /></svg>
                    </a>
                    <a href="/cart" className="p-2 rounded-full hover:border border-[#614D3A]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2v2" /><path d="M14 2v2" /><path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" /><path d="M6 2v2" /></svg>
                    </a>

                    <div className="lg:hidden">
                        <button onClick={() => setMobileOpen((s) => !s)} className="p-2 rounded-md hover:bg-gray-100">
                            {mobileOpen ? (
                                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            ) : (
                                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <div className={`lg:hidden transition-max-height duration-300 overflow-hidden ${mobileOpen ? "max-h-[600px]" : "max-h-0"}`}>
                <div className="px-6 pb-6 border-t">
                    <nav className="flex flex-col gap-2">
                        <a href="#" className="py-2 text-gray-700 border-b">Home</a>
                        <details className="border-b">
                            <summary className="py-2 flex items-center justify-between cursor-pointer">Shop<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></summary>
                            <div className="pl-4 pb-2 flex flex-col gap-1">
                                {navigationData.shop.map((item) => (
                                    <a key={item.id} href={item.url} className="py-1 text-gray-600">{item.name}</a>
                                ))}
                            </div>
                        </details>
                        <details className="border-b">
                            <summary className="py-2 flex items-center justify-between cursor-pointer">Product<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></summary>
                            <div className="pl-4 pb-2 flex flex-col gap-1">
                                {navigationData.product.map((item) => (
                                    <a key={item.id} href={item.url} className="py-1 text-gray-600">{item.name}</a>
                                ))}
                            </div>
                        </details>
                        <a href="#" className="py-2 text-gray-700 border-b">Collections</a>
                        <a href="#" className="py-2 text-gray-700 border-b">Blog</a>
                        <a href="#" className="py-2 text-gray-700">Pages</a>
                    </nav>
                </div>
            </div>
        </header>
    );
}
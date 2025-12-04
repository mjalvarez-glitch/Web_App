'use client';

import { useRouter } from "next/navigation";
import { getToken, logoutUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { Search, User, LogOut } from "lucide-react";
import { jwtDecode } from "jwt-decode";
import Link from "next/link";

interface JwtPayload{
    username: string;
}

export default function DashboardLayout({ children }:
    { children: React.ReactNode;
}) {

    const router = useRouter();
    const token = getToken();
    let accountName = 'Guest';

    if (!token) {
        router.push('/login');
        return null;
    }

    try {
        const decoded = jwtDecode<JwtPayload>(token);
        if(decoded.username) {
            accountName = decoded.username;
        }
    } catch (e) {
        console.error('Failed to Login', e);
    }

    function handleLogout() {
        logoutUser();
        router.push('/');
    }

    return (
        <div className="flex flex-col min-h-screen font-sans bg-cover bg-center bg-no-repeat dashboard-bg">

            {/* Header */}
            <header className="w-full h-16 flex items-center justify-between bg-white/15 px-5 py-4 backdrop-blur-sm shadow-md"> 
                
                {/* Logo (Left Side) */}
                <div className="flex items-center gap-4">
                    <Image
                        src="/Zapify.png"
                        alt="Logo"
                        width={150}
                        height={100}
                        className="object-contain"
                    />
                </div>
                
                {/* Search Bar (Center) */}
                <div className="flex-grow max-w-lg mx-8 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        type="text"
                        placeholder="Search for gadgets, accessories, or deals..."
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-[#1694F5] bg-white/80 text-gray-800 focus:bg-white"
                    />
                </div>
                
                {/* Account Info and Logout (Right Side) */}
                <div className="flex items-center gap-4 text-white">
                    
                    {/* Account Icon and Name */}
                    <Link href="dashboard/address">
                        <div className="flex items-center gap-2 bg-black/30 p-2 rounded-full pr-3 border border-[#1694F5] hover:bg-[#1694F5]/100 transition-all">
                            <User className="h-5 w-5 text-white" />
                            <span className="text-sm font-medium hidden sm:inline">{accountName}</span>
                        </div>
                    </Link>

                    {/* Logout Button */}
                    <Button
                        variant="ghost"
                        onClick={handleLogout}
                        className="flex items-center gap-1 px-3 py-1 text-sm bg-red-600 hover:bg-red-700 text-white transition-colors">
                            <LogOut className="h-4 w-4" />
                            Logout
                    </Button>
                </div>
            </header>

            {/* Main Content Area (Children) */}
            <div className="flex-grow p-6">
                {children}
            </div>
            
            {/* Footer */}
            <footer className="py-2 text-center text-white border-t border-white/30 bg-black/30">
                &copy; {new Date().getFullYear()} Zapify. All Rights Reserved.
            </footer>
        </div>
    );
}
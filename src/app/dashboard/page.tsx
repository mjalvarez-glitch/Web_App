'use client';

import { getToken } from "@/lib/auth";
import { jwtDecode } from "jwt-decode";
import React, {useEffect} from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import Link from "next/link";
import { ShoppingBag, Heart, ShoppingBasket } from "lucide-react";

interface JwtPayload {
    sub: number;
    username: string;
    role: string;
    iat: number;
    exp: number;
}

export default function DashboardPage() {

    const token = getToken();
    let username = 'Guest';

    if(token) {
        try {
            const decoded = jwtDecode<JwtPayload>(token);

            if (decoded.username) {
                username = decoded.username;
            }
        }
        catch (e) {
            console.error('Token decoding failed:', e);
        }
    }

    return (
        <div className="min-h-full px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
            <h2 className="text-2xl font-bold text-white">Welcome, {username}</h2>

            <div className="max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Inline Data Array & MApping for Profile Data */}
                {[
                    {icon: ShoppingBag, title: "2 Pending Orders"},
                    {icon: Heart, title: "14 saved items"},
                    {icon: ShoppingBasket, title: "14 Items on the Cart"},
                ].map((item, index) => (
                    <Card key={index} className="p-4 bg-gray-900 border border-gray-700 rounded-xl shadow-lg hover:border-[#1694F5] transition-colors">
                        <div className="flex items-center space-x-2 text-white">
                            <item.icon className={`w-5 h-5 text-gray-400`}/>
                            <h3 className="text-sm font-light">{item.title}</h3>
                        </div>
                    </Card>
                ))}
            </div>

            <div>
                <h3 className="text-xl font-bold text-white mb-4">Recommednded for You</h3>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    {/* Inline Data Array and Mapping for Products */}
                    {[
                        {name: "Smartwatch", price:"25.00", image:"/smartwatch.png"},
                        {name: "Earbuds", price:"15.00", image:"/earbuds.png"},
                        {name: "Headphone", price:"32.00", image:"/headphone.png"},
                        {name: "Iphone", price:"1,335.00", image:"/iphone.png"},
                        {name: "Drone", price:"1,933.00", image:"/drone.png"},
                        {name: "Digital Camera", price:"4,183.00", image:"/camera.png"},
                    ].map((product, index) => (
                        <Card key={index} className="p-4 bg-gray-900 border border-gray-700 text-white rounded-xl flex flex-col items-center text-center space-y-0.5 hover:border-[#1694F5] transition-colors">
                            <div className="w-full pt-2 pb-1 flex items-center justify-center mb-1">
                                <Image
                                src={product.image}
                                alt={product.name}
                                width={160}
                                height={160}
                                className="object-contain"
                                />
                            </div>

                            <h4 className="font-semibold text-xl leading-tight mb-0">{product.name}</h4>
                            <p className="text-lg font-bold text-white -mt-1">$ {product.price}</p>
                            <Button className="w-full bg-[#1694F5] hover:bg-[#1694F5]/70 text-white transitions-colors">
                                View Details
                            </Button>
                        </Card>
                    ))}
                </div>
            </div>
        
        <div className="flex justify-center items-center gap-4 text-gray-500 text-sm">
            <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" /> Camarines Sur, Philippines
            </span>
            <span className="flex items-center gap-1">
                <Mail className="w-4 h-4" /> support@zapifystore.com
            </span>
            <span className="flex items-center gap-1">
                <Phone className="w-4 h-4" /> (555) 123-4567
            </span>
        </div>
        </div>
    );
}
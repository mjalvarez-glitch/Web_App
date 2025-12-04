'use client';

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

import { API_BASE } from "@/lib/config";

import { FormEvent } from "react";

export default function RegisterPage() {

    const router = useRouter();
    const [full_name, setFullname] = useState('');
    const [age, setAge] = useState('');
    const [sex, setSex] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isRegistered, setIsRegistered] = useState(false);

    async function handleRegister(e: FormEvent) {
        e.preventDefault();
        setError('');
        setIsRegistered(false);
    
    const ageNum = parseInt(age);
    if (isNaN(ageNum)) {
        setError('Age must be a number');
        return;
    }

    const sexUpper = sex.toUpperCase();
    if (sexUpper !== 'M' && sexUpper !== 'F') {
        setError('Sex must be "M" or "F"');
        return;
    }

    const res = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ full_name, age: ageNum, sex:sexUpper, username, password }),
    });

    const data = await res.json();
        if (!res.ok) {
            setError(data.message || 'Registration failed');
        return;
        }
        setIsRegistered(true);
        router.push('/login');
    }
    
    const renderContent = () => {
        if (isRegistered) {
            return (
                <div className="flex flex-col items-center text-center py-10 px-4">
                    <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Registration Successful!</h2>
                    <p className="text-gray-600 mb-6">
                        Your account has been created. You will be automatically redirected to the login page shortly.
                    </p>
                    <Button 
                        onClick={() => router.push('/login')}
                        className="w-full bg-[#1694F5] hover:bg-[#1694F5]/90 text-white font-semibold py-2">
                        Go to Login Now
                    </Button>
                </div>
            );
        }
    }

    return (
        <div className="flex flex-col min-h-screen font-sans bg-cover bg-center bg-no-repeat dashboard-bg">

            <div className="flex flex-grow items-center justify-center p-6 md:p-10">
                <Card className="w-full max-w-sm p-6 ">
                    <CardContent>
                        <h1 className="text-xl font-bold mb-4 text-[#1694F5]">Register</h1>
                        <form onSubmit={handleRegister} className="space-y-4">
                            
                            <Input
                            placeholder="Full Name"
                            value={full_name}
                            className="border-[#1694F5] border-2"
                            onChange={(e) => setFullname(e.target.value)}/>
                            
                            <Input
                            placeholder="Age"
                            type="number"
                            value={age}
                            className="border-[#1694F5] border-2"
                            onChange={(e) => setAge(e.target.value)}/>
                            
                            <Input
                            placeholder="M or F"
                            value={sex}
                            className="border-[#1694F5] border-2"
                            onChange={(e) => setSex(e.target.value)}/>

                            <Input
                            placeholder="Username"
                            value={username}
                            className="border-[#1694F5] border-2"
                            onChange={(e) => setUsername(e.target.value)}/>
                            
                            <Input
                            type="password"
                            placeholder="Password"
                            value={password}
                            className="border-[#1694F5] border-2"
                            onChange={(e) => setPassword(e.target.value)}/>
                            {error && <p className="text-red-500">{error}</p>}
                            
                            <Button className="w-full" type="submit">Register</Button>
                        </form>

                        <Button
                        variant="link"
                        className="mt-2 w-full"
                        onClick={() => router.push('/login')}>
                            Back to Login
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Footer */}
            <footer className="py-2 text-center text-white border-t border-white">
                &copy; {new Date().getFullYear()} Zapify. All Rights Reserved.
            </footer>
        </div>
    );
}
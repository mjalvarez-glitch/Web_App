'use client';
import { useRouter } from "next/navigation";
import { useState } from "react";
import { saveToken } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

import { API_BASE } from "@/lib/config";

import { FormEvent } from "react";

export default function LoginPage() {

    const router = useRouter();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    async function handleLogin(e: FormEvent) {
        e.preventDefault();
    setError('');

    const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
        if (!res.ok) {
            setError(data.message || 'Login failed');
        return;
    }
    
    saveToken(data.accessToken);
        router.push('/dashboard');
    }

    return (
        <div className="flex flex-col min-h-screen font-sans bg-cover bg-center bg-no-repeat dashboard-bg">

            <div className="flex flex-grow items-center justify-center p-6 md:p-10">
                <Card className="w-full max-w-sm p-6">
                    <CardContent>

                        <h1 className="text-xl font-bold mb-4 text-[#1694F5]/400">Login</h1>

                        <form onSubmit={handleLogin} className="space-y-4">
                            <Input
                            placeholder="Username"
                            value={username}
                            className="border-[#1694F5] border-2"
                            onChange={(e) => setUsername(e.target.value)} />
                            <Input type="password"
                            placeholder="Password"
                            value={password}
                            className="border-[#1694F5] border-2"
                            onChange={(e) => setPassword(e.target.value)}/>
                            {error && <p className="text-red-500">{error}</p>}

                            <Button
                            className="w-full"
                            type="submit">
                                Login
                            </Button>
                        </form>

                        <Button
                        variant="link"
                        className="mt-2 w-full"
                        onClick={() => router.push('/register')}>
                            Create an account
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
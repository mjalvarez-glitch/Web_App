'use client';

import React, { useEffect, useState } from 'react';
import { getToken, logoutUser } from '@/lib/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { useRouter } from 'next/navigation';
import { API_BASE } from '@/lib/config';

// Define the Address Interface
interface Address {
    address_id?: number;
    label: string;
    recipient_name: string;
    street_address: string;
    city: string;
    postal_code: string;
    country: string;
}

export default function UserAddressCRUDPage() {
    const router = useRouter();
    const [addresses, setAddresses] = useState<Address[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // State for Create/Edit Form Fields
    const [label, setLabel] = useState('');
    const [recipientName, setRecipientName] = useState('');
    const [streetAddress, setStreetAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [country, setCountry] = useState('');
    const [editingId, setEditingId] = useState<number | null>(null);

    // --- Authentication and Initial Load ---
    useEffect(() => {
        const token = getToken();
        if (!token) {
            router.push('/login');
            return;
        }
        fetchAddresses();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    function authHeaders() {
        const token = getToken();
        return {
            'Content-Type': 'application/json',
            Authorization: token ? `Bearer ${token}` : '',
        };
    }

    // --- READ: Fetch Addresses [GET /user-addresses] ---
    async function fetchAddresses() {
        setLoading(true);
        setError(null);
        try {
            // NOTE: The endpoint is now '/user-addresses'
            const res = await fetch(`${API_BASE}/user-addresses`, {
                method: 'GET',
                headers: authHeaders(),
            });

            if (res.status === 401) {
                logoutUser();
                router.push('/login');
                return;
            }

            if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
            const data = await res.json();
            setAddresses(data);
        } catch (e: any) {
            setError(e?.message || 'Failed to fetch addresses');
        } finally {
            setLoading(false);
        }
    }

    // --- CREATE/UPDATE: Handle Form Submission [POST / PUT] ---
    async function handleCreateOrUpdate(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        const payload: Address = { 
            label, 
            recipient_name: recipientName,
            street_address: streetAddress,
            city,
            postal_code: postalCode,
            country
        };

        try {
            let res: Response;
            const url = `${API_BASE}/user-addresses`;

            if (editingId) {
                // UPDATE
                res = await fetch(`${url}/${editingId}`, {
                    method: 'PUT',
                    headers: authHeaders(),
                    body: JSON.stringify(payload),
                });
            } else {
                // CREATE
                res = await fetch(url, {
                    method: 'POST',
                    headers: authHeaders(),
                    body: JSON.stringify(payload),
                });
            }

            if (res.status === 401) {
                logoutUser();
                router.push('/login');
                return;
            }

            if (!res.ok) {
                const err = await res.json().catch(() => ({}));
                throw new Error(err?.message || `Request failed: ${res.status}`);
            }

            // Success: Reset form and refresh list
            handleCancelEdit();
            await fetchAddresses();

        } catch (e: any) {
            setError(e?.message || 'Save failed');
        }
    }

    // --- DELETE: Handle Address Deletion [DELETE /user-addresses/:id] ---
    async function handleDelete(id?: number) {
        if (!id) return;
        if (!confirm("Permanently delete this saved address?")) return;
        setError(null);
        try {
            const res = await fetch(`${API_BASE}/user-addresses/${id}`, {
                method: "DELETE",
                headers: authHeaders(),
            });

            if (res.status === 401) {
                logoutUser();
                router.push('/login');
                return;
            }

            if (!res.ok) throw new Error(`Delete failed: ${res.status}`);
            await fetchAddresses();
        } catch (e: any) {
            setError(e?.message || 'Delete failed');
        }
    }

    // --- UI/State Management Functions ---
    function startEdit(a: Address) {
        setEditingId(a.address_id ?? null);
        setLabel(a.label);
        setRecipientName(a.recipient_name);
        setStreetAddress(a.street_address);
        setCity(a.city);
        setPostalCode(a.postal_code);
        setCountry(a.country);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function handleCancelEdit() {
        setEditingId(null);
        setLabel('');
        setRecipientName('');
        setStreetAddress('');
        setCity('');
        setPostalCode('');
        setCountry('');
    }

    return (
        <div className="min-h-screen p-6 bg-transparent lg:px-20">
            <div className="max-3xl mx-auto lg:mx-20">

                <Card className="mb-6 bg-white/30 border-[#1694F5] border-2">
                    <CardContent className="pt-6">
                        <h2 className="text-xl font-semibold mb-4 text-white">{editingId ? 'Edit Saved Address' : 'Add New Address'}</h2>
                        <form onSubmit={handleCreateOrUpdate} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                            <Input
                            placeholder="Address Label (e.g., Home, Work)"
                            value={label} onChange={(e) => setLabel(e.target.value)}
                            className='border-[#1694F5] !placeholder-white/60 !text-white'
                            required />
                            <Input 
                            placeholder="Recipient Full Name" 
                            value={recipientName} onChange={(e) => setRecipientName(e.target.value)} 
                            className='border-[#1694F5] !placeholder-white/60 !text-white'
                            required />
                            <Input 
                            placeholder="Street Address" 
                            value={streetAddress} onChange={(e) => setStreetAddress(e.target.value)} 
                            className='border-[#1694F5] !placeholder-white/60 !text-white'
                            required />
                            <Input 
                            placeholder="City" 
                            value={city} onChange={(e) => setCity(e.target.value)} 
                            className='border-[#1694F5] !placeholder-white/60 !text-white'
                            required />
                            <Input 
                            placeholder="Postal Code / Zip" 
                            value={postalCode} onChange={(e) => setPostalCode(e.target.value)} 
                            className='border-[#1694F5] !placeholder-white/60 !text-white'
                            required />
                            <Input 
                            placeholder="Country" 
                            value={country} 
                            onChange={(e) => setCountry(e.target.value)} 
                            className='border-[#1694F5] !placeholder-white/60 !text-white'
                            required />

                            <div className="flex gap-2 col-span-full pt-2">
                                <Button type="submit" className='hover:bg-[#1694F5]'>{editingId ? 'Save Changes' : 'Save Address'}</Button>
                                {editingId && (
                                    <Button variant="outline" onClick={handleCancelEdit}>Cancel Edit</Button>
                                )}
                            </div>
                        </form>
                        {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
                    </CardContent>
                </Card>

                <Card className='bg-white/30 border-[#1694F5]'>
                    <CardContent>
                        <h2 className="text-xl font-semibold mb-2 text-white">My Saved Address {loading && '(loading...)'}</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {addresses.length === 0 && !loading ? (
                                <p className="text-center md:col-span-3 py-6 text-sm text-slate-500 text-white/60">You have no saved addresses. Add one above!</p>
                            ) : (
                                addresses.map((a) => (
                                    <Card key={a.address_id} className="p-4 border-l-4 border-blue-500 shadow-md">
                                        <h3 className="font-bold text-lg mb-1">{a.label}</h3>
                                        <p className="text-sm text-gray-700">{a.recipient_name}</p>
                                        <p className="text-sm text-gray-700">{a.street_address}</p>
                                        <p className="text-sm text-gray-700">{a.city}, {a.postal_code} {a.country}</p>
                                        
                                        <div className="flex gap-2 mt-3">
                                            <Button variant="outline" size="sm" onClick={() => startEdit(a)}>Edit</Button>
                                            <Button variant="destructive" size="sm" onClick={() => handleDelete(a.address_id)}>Delete</Button>
                                        </div>
                                    </Card>
                                ))
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
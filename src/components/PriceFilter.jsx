'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useState } from 'react';

const PriceFilter = () => {

    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString())
    const pathname = usePathname()
    const router = useRouter()

    const currentMin = params.get('min') || '';
    const currentMax = params.get('max') || '';

    const handleMin = (e) => {
        const minVal = e.target.value

        if (minVal) {
            params.set('min', minVal)
        } else {
            params.delete('min')
        }

        router.push(`${pathname}?${params.toString()}`)

    }
    const handleMax = (e) => {
        const maxVal = e.target.value



        if (maxVal) {
            params.set('max', maxVal)
        } else {
            params.delete('max')
        }

        router.push(`${pathname}?${params.toString()}`)

    }
    return (
        <div className='flex gap-2'>
            <input
                type="number"
                value={currentMin}
                onChange={handleMin}
                placeholder="Min price"
                className="border border-gray-300 rounded px-4 py-2 w-full"
            />
            <input
                type="number"
                value={currentMax}
                onChange={handleMax}
                placeholder="Max price"
                className="border border-gray-300 rounded px-4 py-2 w-full"
            />
        </div>
    );
};

export default PriceFilter;
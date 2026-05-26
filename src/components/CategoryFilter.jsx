"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"

export default function CategoryFilter() {

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const router = useRouter();
    const params = new URLSearchParams(searchParams.toString())

    // console.log(pathname)
    // console.log(searchParams.toString())

    const currentCategory = params.get('category') || ''


    const handleCategory = (e) => {
        // console.log(e.target.value)


        if (e.target.value) {
            params.set('category', e.target.value)
        } else {

            params.delete('category')
        }

        router.push(`${pathname}?${params.toString()}`)
    }

    return (
        <select

            value={currentCategory}
            onChange={handleCategory}
            className="border border-gray-300 rounded px-4 py-2">
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
        </select>
    )
}
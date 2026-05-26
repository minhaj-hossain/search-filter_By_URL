"use client"

import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

export default function SearchBar() {
    const [value, setValue] = useState('')
    const searchParams = useSearchParams()
    const router = useRouter()
    const params = new URLSearchParams(searchParams.toString())
    const pathname = usePathname()

    const currentSearch = params.get('q') || ''

    const handleInput = (e) => {
        const search = e.target.value
        setValue(search)

        // console.log(searchParams.toString())

        if (search) {
            params.set("q", search)
        } else {
            params.delete("q")
        }

        // params.delete()
        // params.get()

        // console.log(params.toString())
        router.push(`${pathname}?${params.toString()}`)
    }

    const handleClearPathname = () => {
        router.push(`${pathname}`);
    }
    // console.log(value)

    return (<>
        <input
            type="text"
            className="border rounded-full py-2 px-5 mb-3"
            value={currentSearch}
            onChange={handleInput}
            placeholder="Search products..."
        />
        <button className="bg-red-500 text-white py-2 px-5 rounded-full hover:bg-red-600"
            onClick={handleClearPathname}
        >
            clear
        </button>

    </>
    )
}
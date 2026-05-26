import CategoryFilter from '@/components/CategoryFilter';
import PriceFilter from '@/components/PriceFilter';
import ProductCard from '@/components/ProductCard';
import SearchBar from '@/components/SearchBar';
import React from 'react';

const ProductsPage = async ({ searchParams }) => {

    const resolvedParams = await searchParams;

    // console.log(search)
    const q = resolvedParams.q || ""
    const category = resolvedParams.category || ""
    const minPrice = resolvedParams.minPrice || ""
    const maxPrice = resolvedParams.maxPrice || ""
    const page = '';

    const params = new URLSearchParams();

    if (q) params.set('q', q);
    if (category) params.set('category', category)
    if (minPrice) params.set('minPrice', minPrice)
    if (maxPrice) params.set('maxPrice', maxPrice)

    let products = [];

    try {
        const res = await fetch(`http://localhost:5000/products?${params.toString()}`)
        products = await res.json()

    } catch (error) {
        console.error("error happend while fetching", error)
    }








    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-4">Products Page</h1>

            {/* Let's display the current params so we can see them */}
            <div className='flex gap-3 justify-center items-center'>
                <SearchBar />
                <CategoryFilter />
                <PriceFilter />


            </div>

            <div className="bg-gray-100 p-4 rounded mb-6">
                <h2 className="font-semibold mb-2">Current URL Params:</h2>
                <p>Search Query: <strong>{q || "none"}</strong></p>
                <p>Category: <strong>{category || "none"}</strong></p>
                <p>Page: <strong>{page}</strong></p>
            </div>

            {products.length === 0 && (
                <div className="text-center py-16 text-gray-400">
                    <p className="text-xl">No products found</p>
                    <p className="text-sm mt-2">Try adjusting your filters</p>
                </div>
            )}

            <div className='grid grid-cols-3 gap-4'>


                {
                    products.length > 0 && (
                        products.map(product => <ProductCard key={product._id} product={product} />)

                    )
                }
            </div>
        </div>
    );
};

export default ProductsPage;
// components/ProductCard.jsx

// this is a simple display component
// it receives one product and renders it nicely
// no hooks, no logic — just display
export default function ProductCard({ product }) {
    return (
        <div className="border border-gray-200 rounded-lg p-4">

            <h2 className="text-lg font-semibold">{product.name}</h2>

            <p className="text-gray-500 text-sm mt-1">{product.description}</p>

            <div className="flex justify-between items-center mt-4">

                <span className="text-blue-600 font-bold text-lg">
                    ৳{product.price.toLocaleString()}
                </span>

                <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">
                    {product.category}
                </span>

            </div>

        </div>
    )
}

import React from 'react'

const Filter = ({ sortOrder, setSortOrder, minRating, setMinRating, priceRange, setPriceRange, maxPrice }) => {
    return (
        <div>
            {/* Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-8 text-gray-700">
                {/* Sort */}
                <div className="flex items-center gap-2">
                    <label className="text-sm">Sort by price:</label>
                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-400"
                    >
                        <option value="asc">Lowest first</option>
                        <option value="desc">Highest first</option>
                    </select>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-2">
                    <label className="text-sm">Min rating:</label>
                    <select
                        value={minRating}
                        onChange={(e) => setMinRating(parseFloat(e.target.value))}
                        className="border border-gray-300 rounded px-3 py-2 text-sm focus:ring-2 focus:ring-emerald-400"
                    >
                        {[0,3,3.5,4,4.5].map(r => (
                            <option key={r} value={r}>{r}+</option>
                        ))}
                    </select>
                </div>

                {/* Price range */}
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <label className="text-sm whitespace-nowrap">Max price: ₹{priceRange}</label>
                    <input
                        type="range"
                        min={0}
                        max={maxPrice}
                        step={500}
                        value={priceRange}
                        onChange={(e) => setPriceRange(parseInt(e.target.value))}
                        className="w-full sm:w-56"
                    />
                </div>
            </div>
        </div>
    )
}

export default Filter;
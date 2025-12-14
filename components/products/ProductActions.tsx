'use client'

import { useState } from 'react'
import { useCartStore } from '@/lib/store/cartStore'
import { FiShoppingCart, FiHeart } from 'react-icons/fi'
import toast from 'react-hot-toast'

interface ProductActionsProps {
  product: {
    id: string
    name: string
    price: number
    image_url: string | null
    stock_quantity: number
  }
}

export default function ProductActions({ product }: ProductActionsProps) {
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    if (product.stock_quantity === 0) {
      toast.error('Product is out of stock')
      return
    }

    if (quantity > product.stock_quantity) {
      toast.error(`Only ${product.stock_quantity} items available`)
      return
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image_url: product.image_url,
      stock_quantity: product.stock_quantity,
      quantity,
    })

    toast.success('Added to cart!')
  }

  return (
    <div className="space-y-4">
      {/* Quantity Selector */}
      <div className="flex items-center space-x-4">
        <label className="text-gray-700 font-semibold">Quantity:</label>
        <div className="flex items-center border border-gray-300 rounded-md">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="px-4 py-2 hover:bg-gray-100 transition"
            disabled={quantity <= 1}
          >
            -
          </button>
          <input
            type="number"
            min="1"
            max={product.stock_quantity}
            value={quantity}
            onChange={(e) => {
              const val = parseInt(e.target.value) || 1
              setQuantity(Math.min(Math.max(1, val), product.stock_quantity))
            }}
            className="w-16 text-center border-x border-gray-300 py-2 focus:outline-none"
          />
          <button
            onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))}
            className="px-4 py-2 hover:bg-gray-100 transition"
            disabled={quantity >= product.stock_quantity}
          >
            +
          </button>
        </div>
        <span className="text-gray-600 text-sm">
          {product.stock_quantity} available
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleAddToCart}
          disabled={product.stock_quantity === 0}
          className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
        >
          <FiShoppingCart className="mr-2" />
          Add to Cart
        </button>
        <button
          className="border-2 border-primary-600 text-primary-600 px-6 py-3 rounded-lg font-semibold hover:bg-primary-50 transition flex items-center justify-center"
          onClick={() => toast.success('Wishlist feature coming soon!')}
        >
          <FiHeart className="mr-2" />
          Wishlist
        </button>
      </div>
    </div>
  )
}


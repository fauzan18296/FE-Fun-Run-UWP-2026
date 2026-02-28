import React, { useState, useEffect } from 'react';
import { Check, Zap, Users } from 'feather-icons-react';

const CategoryList = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [pricesCategory, setPricesCategory] = useState([])

  const categories = [
    {
      id: 'early-5k',
      name: 'Early Bird 5K',
      distance: '5 Kilometer',
      price: 150000,
      originalPrice: 200000,
      badge: 'Early Bird',
      badgeColor: 'bg-emerald-500',
      slots: 50,
      filled: 32,
      features: ['Medali Finisher', 'Race Bib', 'Refreshment', 'E-Certificate']
    },
    {
      id: 'early-10k',
      name: 'Early Bird 10K',
      distance: '10 Kilometer',
      price: 200000,
      originalPrice: 275000,
      badge: 'Early Bird',
      badgeColor: 'bg-emerald-500',
      slots: 100,
      filled: 67,
      features: ['Medali Finisher Premium', 'Race Bib', 'Running Belt', 'Refreshment', 'E-Certificate']
    },
    {
      id: '5k',
      name: 'Regular 5K',
      distance: '5 Kilometer',
      price: 200000,
      originalPrice: null,
      badge: 'Regular',
      badgeColor: 'bg-blue-500',
      slots: 200,
      filled: 45,
      features: ['Medali Finisher', 'Race Bib', 'Refreshment', 'E-Certificate']
    },
    {
      id: '10k',
      name: 'Regular 10K',
      distance: '10 Kilometer',
      price: 275000,
      originalPrice: null,
      badge: 'Regular',
      badgeColor: 'bg-blue-500',
      slots: 300,
      filled: 128,
      features: ['Medali Finisher Premium', 'Race Bib', 'Running Belt', 'Refreshment', 'E-Certificate', 'Finisher T-Shirt']
    }
  ];

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

    if (!localStorage.getItem('pricesfunruncategory')) {
      localStorage.setItem('pricesfunruncategory', JSON.stringify([]))
      }

      setPricesCategory(JSON.parse(localStorage.getItem('pricesfunruncategory')) || [])
      const data = {}
      data.id = categories.id
      data.name = categories.name
      data.price = categories.price
      pricesCategory.push(data)

  return (
    <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-white/20">
      <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Pilih Kategori Lomba</h2>
      <p className="text-gray-600 text-center mb-6 text-sm">Silakan pilih kategori yang sesuai dengan kemampuan Anda</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`
              relative bg-white rounded-xl shadow-md border-2 cursor-pointer
              transition-all duration-300 ease-out transform hover:-translate-y-1 hover:shadow-lg
              ${selectedCategory === category.id 
                ? 'border-indigo-600 ring-4 ring-indigo-100 shadow-xl' 
                : 'border-gray-200 hover:border-indigo-300'
              }
            `}
          >
            {/* Badge */}
            <div className={`absolute -top-2 left-3 ${category.badgeColor} text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm flex items-center gap-1`}>
              <Zap size={10} />
              {category.badge}
            </div>

            <div className="p-4 pt-6">
              {/* Category Name */}
              <h3 className="text-lg font-bold text-gray-900 mb-0.5">
                {category.name}
              </h3>
              <p className="text-xs text-gray-500 mb-3">{category.distance}</p>

              {/* Price Section */}
              <div className="mb-3">
                {category.originalPrice && (
                  <p className="text-xs text-gray-400 line-through mb-0.5">
                    {formatPrice(category.originalPrice)}
                  </p>
                )}
                <p className="text-2xl font-bold text-indigo-600">
                  {formatPrice(category.price)}
                </p>
              </div>

              {/* Progress Bar for Slots */}
              <div className="mb-3">
                <div className="flex justify-between text-xs text-gray-600 mb-1">
                  <span className="flex items-center gap-1">
                    <Users size={10} />
                    {category.filled}/{category.slots}
                  </span>
                  <span className="font-medium">{Math.round((category.filled / category.slots) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${
                      (category.filled / category.slots) > 0.8 ? 'bg-red-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${(category.filled / category.slots) * 100}%` }}
                  />
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-1 mb-3">
                {category.features.slice(0, 3).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-xs text-gray-600">
                    <Check size={12} className="text-emerald-500 mt-0.5 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
                {category.features.length > 3 && (
                  <li className="text-xs text-gray-400 pl-4">+{category.features.length - 3} lainnya</li>
                )}
              </ul>

              {/* Selection Indicator */}
              <div className={`
                py-1.5 px-3 rounded-lg text-center font-semibold text-xs transition-colors
                ${selectedCategory === category.id 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}>
                {selectedCategory === category.id ? 'Terpilih ✓' : 'Pilih'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryList;
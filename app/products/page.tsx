'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter } from 'lucide-react';
import { Product } from '@/types';

const allProducts: Product[] = [
  {
    _id: '1',
    name: 'VF 3',
    brand: 'VinElectric',
    price:  299000000,
    originalPrice: 320000000,
    image: '/car-vf3.jpg',
    images: ['/car-vf3.jpg'],
    description: 'Xe điện compact với thiết kế hiện đại và tính năng an toàn cao.',
    specifications: {
      range: '210km',
      acceleration: '6.5s',
      topSpeed: '160km/h',
      battery: '18.64kWh',
      seating: 5,
    },
    category: 'sedan',
    rating: 4.5,
    reviews: 128,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '2',
    name: 'VF 5',
    brand: 'VinElectric',
    price: 529000000,
    originalPrice: 560000000,
    image: '/car-vf5.jpg',
    images: ['/car-vf5.jpg'],
    description: 'SUV điện với không gian rộng rãi và hiệu suất mạnh mẽ.',
    specifications: {
      range: '326km',
      acceleration: '7.2s',
      topSpeed: '180km/h',
      battery: '37.23kWh',
      seating: 5,
    },
    category: 'suv',
    rating: 4.7,
    reviews: 256,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '3',
    name: 'VF 6',
    brand: 'VinElectric',
    price: 749000000,
    image: '/car-vf6.jpg',
    images: ['/car-vf6.jpg'],
    description: 'SUV hạng sang với công nghệ tự động lái và trang bị cao cấp.',
    specifications: {
      range: '399kmkm',
      acceleration: '5.5s',
      topSpeed: '200km/h',
      battery: '59.6kWh',
      seating: 5,
    },
    category: 'suv',
    rating: 4.8,
    reviews: 512,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '4',
    name: 'VF 7',
    brand: 'VinElectric',
    price: 969000000,
    image: '/car-vf7.jpg',
    images: ['/car-vf7.jpg'],
    description: 'SUV hạng siêu sang với mức trang bị và hiệu suất tối đa.',
    specifications: {
      range: '431km',
      acceleration: '4.8s',
      topSpeed: '220km/h',
      battery: '75.3kWh',
      seating: 7,
    },
    category: 'suv',
    rating: 5,
    reviews: 1024,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '5',
    name: 'EVan',
    brand: 'VinElectric',
    price: 450000000,
    image: '/car-evan.jpg',
    images: ['/car-evan.jpg'],
    description: 'Van điện cho gia đình với không gian rộng rãi và thoải mái.',
    specifications: {
      range: '285km',
      acceleration: '8.0s',
      topSpeed: '170km/h',
      battery: '42kWh',
      seating: 8,
    },
    category: 'van',
    rating: 4.6,
    reviews: 192,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '6',
    name: 'EBus',
    brand: 'VinElectric',
    price: 2500000000,
    image: '/car-ebus.jpg',
    images: ['/car-ebus.jpg'],
    description: 'Xe buýt điện cho giao thông công cộng bền vững.',
    specifications: {
      range: '250km',
      acceleration: '12.0s',
      topSpeed: '100km/h',
      battery: '281kWh',
      seating: 50,
    },
    category: 'bus',
    rating: 4.4,
    reviews: 64,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '7',
    name: 'VF 8',
    brand: 'VinElectric',
    price: 1019000000,
    originalPrice: 1199000000,
    image: '/car-vf8.jpg',
    images: ['/car-vf8.jpg'],
    description: 'SUV điện cỡ lớn với công nghệ tự lái và trang bị cao cấp.',
    specifications: {
      range: '471km',
      acceleration: '5.2s',
      topSpeed: '210km/h',
      battery: '87.7kWh',
      seating: 7,
    },
    category: 'suv',
    rating: 4.9,
    reviews: 456,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '8',
    name: 'VF 9',
    brand: 'VinElectric',
    price: 1699000000,
    image: '/car-vf9.jpg',
    images: ['/car-vf9.jpg'],
    description: 'Xe sang trọng nhất dòng VinElectric với nội thất hạng sang.',
    specifications: {
      range: '626km',
      acceleration: '4.5s',
      topSpeed: '230km/h',
      battery: '123kWh',
      seating: 7,
    },
    category: 'suv',
    rating: 5,
    reviews: 768,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '9',
    name: 'Limo Green',
    brand: 'VinElectric',
    price: 850000000,
    image: '/car-limo-green.jpg',
    images: ['/car-limo-green.jpg'],
    description: 'Xe limousine điện cao cấp cho các chuyến công vụ và sự kiện.',
    specifications: {
      range: '450km',
      acceleration: '6.0s',
      topSpeed: '200km/h',
      battery: '75kWh',
      seating: 6,
    },
    category: 'sedan',
    rating: 4.9,
    reviews: 89,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    _id: '10',
    name: 'E34',
    brand: 'VinElectric',
    price: 690000000,
    originalPrice: 750000000,
    image: '/car-e34.jpg',
    images: ['/car-e34.jpg'],
    description: 'Sedan điện hiện đại với thiết kế thể thao và hiệu suất vượt trội.',
    specifications: {
      range: '300km',
      acceleration: '6.8s',
      topSpeed: '190km/h',
      battery: '44.5kWh',
      seating: 5,
    },
    category: 'sedan',
    rating: 4.7,
    reviews: 234,
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'newest' | 'popular'>('newest');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = allProducts;

    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        result.sort((a, b) => b.reviews - a.reviews);
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  const categories = ['all', 'sedan', 'suv', 'van', 'bus'] as const;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h1 className="text-4xl font-bold mb-4">Danh sách sản phẩm</h1>
            <p className="text-muted-foreground">Tìm kiếm xe điện hoàn hảo cho bạn</p>
          </motion.div>

          {/* Search and Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-8"
          >
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Tìm kiếm xe..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Filters Toggle */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary transition"
              >
                <Filter className="w-5 h-5" />
                Bộ lọc
              </button>
            </div>

            {/* Filters */}
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${!showFilters && 'hidden md:grid'}`}>
              {/* Category Filter */}
              <div>
                <h3 className="font-semibold mb-4">Danh mục</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label key={cat} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={cat}
                        checked={selectedCategory === cat}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="rounded"
                      />
                      <span className="capitalize">
                        {cat === 'all' ? 'Tất cả' : cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sort */}
              <div>
                <h3 className="font-semibold mb-4">Sắp xếp</h3>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="newest">Mới nhất</option>
                  <option value="popular">Phổ biến nhất</option>
                  <option value="price-low">Giá: Thấp đến cao</option>
                  <option value="price-high">Giá: Cao đến thấp</option>
                </select>
              </div>
            </div>
          </motion.div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mb-6">
            Hiển thị {filteredProducts.length} kết quả
          </p>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground text-lg">
                Không tìm thấy sản phẩm nào. Vui lòng thử lại.
              </p>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

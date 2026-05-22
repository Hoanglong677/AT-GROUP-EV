'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ShoppingCart, Heart, Zap, Gauge, Fuel } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useCartStore } from '@/lib/store';

const product = {
  _id: '1',
  name: 'VF 5',
  brand: 'VinElectric',
  price: 500000000,
  originalPrice: 550000000,
  image: '/car-vf5.jpg',
  images: ['/car-vf5.jpg', '/hero-1.jpg', '/hero-2.jpg'],
  description: 'SUV điện cao cấp với không gian rộng rãi, hiệu suất mạnh mẽ và công nghệ sạc nhanh tiên tiến.',
  specifications: {
    range: '400km',
    acceleration: '7.2s',
    topSpeed: '180km/h',
    battery: '40kWh',
    seating: 5,
  },
  category: 'suv',
  rating: 4.7,
  reviews: 256,
  inStock: true,
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

const details = [
  { label: 'Quãng đường', value: product.specifications.range, icon: Gauge },
  { label: 'Pin', value: product.specifications.battery, icon: Zap },
  { label: 'Vận tốc tối đa', value: product.specifications.topSpeed, icon: Fuel },
  { label: 'Gia tốc 0-100', value: product.specifications.acceleration, icon: Zap },
];

const specs = [
  { name: 'Động cơ', value: 'Điện 2 chiều độc lập' },
  { name: 'Công suất', value: '300kW' },
  { name: 'Mô-men xoắn', value: '660Nm' },
  { name: 'Hệ dẫn động', value: 'AWD' },
  { name: 'Kiểu lái', value: 'Tự động, bán tự động, thủ công' },
  { name: 'Hệ thống an toàn', value: 'Tổng hợp 5 sao' },
  { name: 'Hệ thống lái', value: 'Lái có độ giảm xóc điểm' },
  { name: 'Ghế ngồi', value: 'Chất liệu cao cấp, tựa đầu thuyết' },
];

export default function ProductDetailsPage() {
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem(product as any, quantity);
    toast.success(`Đã thêm ${quantity} ${product.name} vào giỏ hàng`);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="relative h-96 bg-secondary rounded-lg overflow-hidden">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
                {discount > 0 && (
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-bold">
                    -{discount}%
                  </div>
                )}
              </div>

              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(idx)}
                    className={`relative h-20 bg-secondary rounded-lg overflow-hidden border-2 transition ${
                      selectedImage === idx ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <p className="text-sm text-muted-foreground uppercase mb-2">{product.brand}</p>
              <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

              <p className="text-muted-foreground mb-6">{product.description}</p>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-2xl ${
                        i < Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-muted-foreground">({product.reviews} đánh giá)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3 mb-8">
                <span className="text-5xl font-bold text-primary">
                  {product.price.toLocaleString('vi-VN')}₫
                </span>
                {product.originalPrice && (
                  <span className="text-2xl text-muted-foreground line-through">
                    {product.originalPrice.toLocaleString('vi-VN')}₫
                  </span>
                )}
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {details.map((detail, idx) => {
                  const Icon = detail.icon;
                  return (
                    <div key={idx} className="bg-secondary p-4 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="w-5 h-5 text-primary" />
                        <span className="text-sm text-muted-foreground">{detail.label}</span>
                      </div>
                      <p className="font-bold text-lg">{detail.value}</p>
                    </div>
                  );
                })}
              </div>

              {/* Quantity and Actions */}
              <div className="flex gap-4 mb-8">
                <div className="flex items-center border border-border rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-secondary transition"
                  >
                    −
                  </button>
                  <span className="px-6 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-secondary transition"
                  >
                    +
                  </button>
                </div>

                <motion.button
                  onClick={handleAddToCart}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Thêm vào giỏ hàng
                </motion.button>

                <motion.button
                  onClick={() => setIsFavorite(!isFavorite)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-3 border border-border rounded-lg hover:bg-secondary transition"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
                    }`}
                  />
                </motion.button>
              </div>

              <div className="bg-secondary p-4 rounded-lg text-sm">
                <p className="text-muted-foreground mb-2">Giao hàng miễn phí cho đơn hàng trên 10 triệu đồng</p>
                <p className="text-muted-foreground">Bảo hành 8 năm hoặc 160,000km</p>
              </div>
            </motion.div>
          </div>

          {/* Specifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mt-16"
          >
            <h2 className="text-3xl font-bold mb-8">Thông số kỹ thuật</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {specs.map((spec, idx) => (
                <div key={idx} className="bg-card p-4 rounded-lg border border-border">
                  <p className="text-muted-foreground text-sm mb-1">{spec.name}</p>
                  <p className="font-semibold">{spec.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

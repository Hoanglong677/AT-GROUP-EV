'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HeroSlider } from '@/components/HeroSlider';
import { ProductCard } from '@/components/ProductCard';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, Shield, Leaf } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Product } from '@/types';

const featuredProducts: Product[] = [
  {
    _id: '1',
    name: 'VF 3',
    brand: 'VinElectric',
    price: 299000000,
    originalPrice: 329000000,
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
      range: '399km',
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
];

const features = [
  {
    icon: Zap,
    title: 'Công nghệ sạc nhanh',
    description: 'Sạc 30 phút để đi được 80% quãng đường',
  },
  {
    icon: Shield,
    title: 'An toàn tối đa',
    description: 'Hệ thống an toàn 5 sao từ tổ chức GNCAP',
  },
  {
    icon: Leaf,
    title: 'Thân thiện môi trường',
    description: 'Zero khí thải, năng lượng tái tạo 100%',
  },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* Hero Section */}
      <HeroSlider />

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="inline-block p-4 bg-primary text-primary-foreground rounded-lg mb-4">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Sản phẩm nổi bật</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Khám phá bộ sưu tập xe điện cao cấp của VinElectric với công nghệ tiên tiến và thiết kế đẹp mắt.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Xem tất cả sản phẩm
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            Sẵn sàng bắt đầu hành trình của bạn?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg opacity-90 mb-8"
          >
            Hãy liên hệ với chúng tôi ngay hôm nay để nhận được tư vấn cá nhân và mua chiếc xe điện mơ ước của bạn.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-block bg-background text-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Liên hệ ngay
            </Link>
            <Link
              href="/products"
              className="inline-block border-2 border-background px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition"
            >
              Mua sắm ngay
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

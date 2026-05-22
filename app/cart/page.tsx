'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useCartStore } from '@/lib/store';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ShoppingCart, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { useState, useEffect } from 'react';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const total = getTotalPrice();
  const tax = total * 0.1;
  const shipping = total > 0 ? 500000 : 0;
  const finalTotal = total + tax + shipping;

  const handleRemoveItem = (productId: string) => {
    removeItem(productId);
    toast.success('Đã xóa sản phẩm khỏi giỏ hàng');
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 py-12 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-8"
          >
            Giỏ hàng của bạn
          </motion.h1>

          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-12"
            >
              <ShoppingCart className="w-16 h-16 mx-auto text-muted-foreground mb-4 opacity-50" />
              <p className="text-2xl font-semibold mb-4">Giỏ hàng trống</p>
              <p className="text-muted-foreground mb-6">Bạn chưa thêm sản phẩm nào vào giỏ hàng.</p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Tiếp tục mua sắm
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  {items.map((item, index) => (
                    <motion.div
                      key={item._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-card rounded-lg p-6 flex gap-6 items-center"
                    >
                      {/* Image */}
                      <div className="relative w-32 h-24 flex-shrink-0 bg-secondary rounded-lg overflow-hidden">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1">
                        <h3 className="font-bold text-lg mb-2">{item.product.name}</h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          {item.product.specifications.range} • {item.product.specifications.battery}
                        </p>
                        <p className="text-2xl font-bold text-primary">
                          {item.product.price.toLocaleString('vi-VN')}₫
                        </p>
                      </div>

                      {/* Quantity and Price */}
                      <div className="flex flex-col items-end gap-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity - 1)}
                            className="px-3 py-1 border border-border rounded hover:bg-secondary transition"
                          >
                            −
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item._id, item.quantity + 1)}
                            className="px-3 py-1 border border-border rounded hover:bg-secondary transition"
                          >
                            +
                          </button>
                        </div>

                        <button
                          onClick={() => handleRemoveItem(item._id)}
                          className="text-red-500 hover:text-red-700 transition flex items-center gap-2"
                        >
                          <Trash2 className="w-5 h-5" />
                          <span className="text-sm">Xóa</span>
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Order Summary */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="lg:col-span-1"
              >
                <div className="bg-card rounded-lg p-6 sticky top-20">
                  <h2 className="text-xl font-bold mb-6">Tóm tắt đơn hàng</h2>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between text-muted-foreground">
                      <span>Tổng cộng sản phẩm:</span>
                      <span>{items.length} sản phẩm</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Giá tạm tính:</span>
                      <span>{total.toLocaleString('vi-VN')}₫</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Thuế (10%):</span>
                      <span>{tax.toLocaleString('vi-VN')}₫</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Phí vận chuyển:</span>
                      <span>{shipping.toLocaleString('vi-VN')}₫</span>
                    </div>
                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between text-xl font-bold">
                        <span>Tổng cộng:</span>
                        <span className="text-primary">
                          {finalTotal.toLocaleString('vi-VN')}₫
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href="/checkout"
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition block text-center mb-4"
                  >
                    Tiến hành thanh toán
                  </Link>

                  <button
                    onClick={() => clearCart()}
                    className="w-full border border-border py-3 rounded-lg font-semibold hover:bg-secondary transition"
                  >
                    Xóa toàn bộ giỏ hàng
                  </button>

                  <Link
                    href="/products"
                    className="block text-center mt-4 text-primary hover:underline text-sm"
                  >
                    Tiếp tục mua sắm
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

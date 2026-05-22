'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { useCartStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const clearCart = useCartStore((state) => state.clearCart);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'credit-card',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: any) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success('Đơn hàng đã được xác nhận! Cảm ơn bạn.');
      clearCart();
      setTimeout(() => {
        window.location.href = '/';
      }, 2000);
    } catch (error) {
      toast.error('Có lỗi xảy ra. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const total = getTotalPrice();
  const tax = total * 0.1;
  const shipping = total > 0 ? 500000 : 0;
  const finalTotal = total + tax + shipping;

  if (items.length === 0) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 py-12">
          <div className="mx-auto max-w-7xl px-4 text-center">
            <p className="text-xl font-semibold mb-4">Giỏ hàng của bạn trống</p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <ArrowLeft className="w-5 h-5" />
              Tiếp tục mua sắm
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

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
            Thanh toán
          </motion.h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="bg-card rounded-lg p-6 space-y-6"
              >
                <div>
                  <h2 className="text-xl font-bold mb-4">Thông tin giao hàng</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Họ và tên *</label>
                        <input
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Nguyễn Văn A"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="email@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Số điện thoại *</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="+84 279 999 999"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Địa chỉ *</label>
                        <input
                          type="text"
                          name="address"
                          value={formData.address}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Đường ABC"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Thành phố *</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Thành Phố"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Tỉnh/Bang *</label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                          placeholder="Tỉnh Thành"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-2">Mã bưu điện *</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="100000"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h2 className="text-xl font-bold mb-4">Phương thức thanh toán</h2>
                  {/* Hiển thị QR thanh toán */}
{(formData.paymentMethod === 'bank-transfer' ||
  formData.paymentMethod === 'momo' ||
  formData.paymentMethod === 'vnpay') && (
  <div className="mt-6 border border-border rounded-xl p-6 bg-secondary space-y-4">

    <h3 className="text-lg font-bold">Thông tin thanh toán</h3>

    {/* MoMo */}
    {formData.paymentMethod === 'momo' && (
      <div className="space-y-3">
        <p><strong>Ví điện tử:</strong> MoMo</p>
        <p><strong>Số điện thoại:</strong> 0123456789</p>

        <img
          src="/qr-momo.jpg"
          alt="QR MoMo"
          className="w-64 rounded-xl border"
        />
      </div>
    )}

    {/* VNPay */}
    {formData.paymentMethod === 'vnpay' && (
      <div className="space-y-3">
        <p><strong>Cổng thanh toán:</strong> VNPay</p>
        <p><strong>Chủ tài khoản:</strong> Nguyễn Quốc Hoàng Long</p>

        <img
          src="/qr-vnpay.jpg"
          alt="QR VNPay"
          className="w-64 rounded-xl border"
        />
      </div>
    )}

    {/* Ngân hàng */}
    {formData.paymentMethod === 'bank-transfer' && (
      <div className="space-y-3">
        <p><strong>Ngân hàng:</strong> MB Bank</p>
        <p><strong>Chủ tài khoản:</strong> Nguyễn Quốc Hoàng Long</p>
        <p><strong>Số tài khoản:</strong> 0279999999</p>

        <img
          src="/qr-bank.jpg"
          alt="QR Banking"
          className="w-64 rounded-xl border"
        />
      </div>
    )}

  </div>
)}
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="credit-card"
                        checked={formData.paymentMethod === 'credit-card'}
                        onChange={handleInputChange}
                      />
                      <span>Thẻ tín dụng / Thẻ ghi nợ</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank-transfer"
                        checked={formData.paymentMethod === 'bank-transfer'}
                        onChange={handleInputChange}
                      />
                      <span>Chuyển khoản ngân hàng</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleInputChange}
                      />
                      <span>Thanh toán khi nhận hàng (COD)</span>
                    </label>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                  >
                    {isSubmitting ? 'Đang xử lý...' : 'Hoàn tất đơn hàng'}
                  </button>
                </div>
              </motion.form>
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

                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {items.map((item) => (
                    <div key={item._id} className="flex justify-between text-sm">
                      <span>{item.product.name} x{item.quantity}</span>
                      <span>
                        {(item.product.price * item.quantity).toLocaleString('vi-VN')}₫
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-4 border-t border-border pt-4">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tạm tính:</span>
                    <span>{total.toLocaleString('vi-VN')}₫</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Thuế (10%):</span>
                    <span>{tax.toLocaleString('vi-VN')}₫</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Vận chuyển:</span>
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
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

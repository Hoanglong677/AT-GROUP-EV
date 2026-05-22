'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">VinElectric</h3>
            <p className="text-sm opacity-80">
              Công ty hàng đầu trong lĩnh vực xe điện tại Việt Nam. Chúng tôi cam kết cung cấp các sản phẩm chất lượng cao và dịch vụ tốt nhất.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold mb-4">Menu</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="opacity-80 hover:opacity-100 transition">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link href="/products" className="opacity-80 hover:opacity-100 transition">
                  Sản phẩm
                </Link>
              </li>
              <li>
                <Link href="/about" className="opacity-80 hover:opacity-100 transition">
                  Giới thiệu
                </Link>
              </li>
              <li>
                <Link href="/contact" className="opacity-80 hover:opacity-100 transition">
                  Liên hệ
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-bold mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="mailto:support@vinelectric.com" className="opacity-80 hover:opacity-100 transition">
                  Liên hệ hỗ trợ
                </a>
              </li>
              <li>
                <a href="#" className="opacity-80 hover:opacity-100 transition">
                  Chính sách bảo hành
                </a>
              </li>
              <li>
                <a href="#" className="opacity-80 hover:opacity-100 transition">
                  Điều khoản dịch vụ
                </a>
              </li>
              <li>
                <a href="#" className="opacity-80 hover:opacity-100 transition">
                  Chính sách riêng tư
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold mb-4">Liên hệ</h4>
            <ul className="space-y-2 text-sm">
              <li>Địa chỉ: 66/4 Y Wang . TP BMT, DAKLAK</li>
              <li>Điện thoại: +84 (0) 279 999 999</li>
              <li>Email: Evcar@electric.com</li>
              <li className="flex gap-4 pt-2">
                <a href="#" className="opacity-80 hover:opacity-100 transition">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="opacity-80 hover:opacity-100 transition">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="opacity-80 hover:opacity-100 transition">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="opacity-80 hover:opacity-100 transition">
                  <Linkedin className="w-5 h-5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm opacity-80">
            &copy; 2026 VinElectric. Tất cả các quyền được bảo lưu.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0 text-sm opacity-80">
            <a href="#" className="hover:opacity-100 transition">
              Chính sách Cookies
            </a>
            <a href="#" className="hover:opacity-100 transition">
              Tuyên bố tiếp cận
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

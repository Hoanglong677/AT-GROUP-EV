'use client';

import Link from 'next/link';
import { useCartStore } from '@/lib/store';
import { ShoppingCart, Menu, X, Moon, Sun } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useThemeStore } from '@/lib/store';

export function Header() {
  
  const [isOpen, setIsOpen] = useState(false);
  const cartItems = useCartStore((state) => state.getTotalItems());
  const { theme, toggleTheme } = useThemeStore();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  useEffect(() => {
    setMounted(true);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <motion.div
              className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              V
            </motion.div>
            <span className="hidden sm:inline">VinElectric</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/products" className="text-sm font-medium hover:text-primary transition">
              Sản phẩm
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-primary transition">
              Giới thiệu
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-primary transition">
              Liên hệ
            </Link>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            {mounted && (
              <motion.button
                onClick={toggleTheme}
                className="p-2 hover:bg-secondary rounded-lg transition"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </motion.button>
            )}
            
            <Link
              href="/cart"
              className="relative p-2 hover:bg-secondary rounded-lg transition"
            >
              <ShoppingCart className="w-5 h-5" />
              {mounted && cartItems > 0 && (
  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center font-bold">
    {cartItems}
  </span>
)}
            </Link>

            <Link
              href="/login"
              className="hidden sm:inline px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
            >
              Đăng nhập
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-secondary rounded-lg transition"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 border-t border-border"
          >
            <Link href="/products" className="block py-2 text-sm font-medium hover:text-primary">
              Sản phẩm
            </Link>
            <Link href="/about" className="block py-2 text-sm font-medium hover:text-primary">
              Giới thiệu
            </Link>
            <Link href="/contact" className="block py-2 text-sm font-medium hover:text-primary">
              Liên hệ
            </Link>
            <Link
              href="/login"
              className="block mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-lg text-center"
            >
              Đăng nhập
            </Link>
          </motion.div>
        )}
      </nav>
    </header>
  );
}

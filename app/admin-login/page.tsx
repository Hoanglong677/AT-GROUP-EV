'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  useEffect(() => {
    const isAdmin = localStorage.getItem('admin-auth');

    if (isAdmin === 'true') {
      router.push('/admin');
    }
  }, [router]);

  const handleLogin = () => {
    const adminUser = 'localadmin';
    const adminPass = '123456';

    if (username === adminUser && password === adminPass) {
      localStorage.setItem('admin-auth', 'true');

      toast.success('Đăng nhập thành công');

      router.push('/admin');
    } else {
      toast.error('Sai tài khoản hoặc mật khẩu');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card border border-border rounded-2xl p-8 shadow-xl"
      >
        <h1 className="text-3xl font-bold text-center mb-2">
          Admin Login
        </h1>

        <p className="text-muted-foreground text-center mb-8">
          Đăng nhập quản trị hệ thống
        </p>

        <div className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">
              Tên đăng nhập
            </label>

            <input
              type="text"
              placeholder="Nhập tài khoản"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Mật khẩu
            </label>

            <input
              type="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <button
            onClick={handleLogin}
            className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            Đăng nhập
          </button>
        </div>

        
      </motion.div>
    </div>
  );
}
'use client';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { toast } from 'sonner';
import Link from 'next/link';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
} from 'recharts';
import { Package, ShoppingCart, Users, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const revenueData = [
    { month: 'T1', revenue: 120 },
    { month: 'T2', revenue: 210 },
    { month: 'T3', revenue: 180 },
    { month: 'T4', revenue: 350 },
    { month: 'T5', revenue: 500 },
    { month: 'T6', revenue: 700 },
  ];
  
  const salesData = [
    { name: 'VF 3', sold: 45 },
    { name: 'VF 5', sold: 30 },
    { name: 'VF 6', sold: 18 },
  ];
  // ✅ DATA GỐC
  const defaultProducts = [
    {
      id: 1,
      name: 'VF 3',
      price: '299000000',
      battery: '45kWh',
      range: '210km',
      status: 'Còn hàng',
      stock: 45,
      image: '/car-vf3.jpg',
    },
    {
      id: 2,
      name: 'VF 5',
      price: '529000000',
      battery: '57kWh',
      range: '300km',
      status: 'Còn hàng',
      stock: 32,
      image: '/car-vf5.jpg',
    },
    {
      id: 3,
      name: 'VF 6',
      price: '749000000',
      battery: '75kWh',
      range: '420km',
      status: 'Còn hàng',
      stock: 20,
      image: '/car-vf6.jpg',
    },
  ];

  // ✅ STATE CHÍNH
  const [products, setProducts] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  useEffect(() => {
    const isAdmin = localStorage.getItem('admin-auth');
  
    if (isAdmin !== 'true') {
      window.location.href = '/admin-login';
    }
  
    setMounted(true);
  }, []);


  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    stock: '',
    image: '',
    battery: '',
    range: '',
  });

  // =========================
  // ✅ LOAD LOCALSTORAGE (QUAN TRỌNG)
  // =========================
  useEffect(() => {
    localStorage.removeItem('products');
  
    setProducts(defaultProducts);
  
    setIsLoaded(true);
  }, []);

  // =========================
  // ✅ SAVE LOCALSTORAGE
  // =========================
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('products', JSON.stringify(products));
    }
  }, [products, isLoaded]);


  
  
  // =========================
  // ADD PRODUCT
  // =========================
  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock || !newProduct.image) {
      toast.error('Vui lòng nhập đầy đủ thông tin');
      return;
    }

    const product = {
      id: Date.now(),
      name: newProduct.name,
      price: newProduct.price,
      battery: newProduct.battery ? newProduct.battery + ' kWh' : 'N/A',
      range: newProduct.range ? newProduct.range + ' km' : 'N/A',
      status: 'Còn hàng',
      stock: Number(newProduct.stock),
      image: newProduct.image,
    };

    setProducts((prev) => [...prev, product]);

    toast.success('Đã thêm xe mới');

    setNewProduct({
      name: '',
      price: '',
      stock: '',
      image: '',
      battery: '',
      range: '',
    });

    setShowProductForm(false);
  };

  // =========================
  // DELETE PRODUCT
  // =========================
  const handleDelete = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
    toast.success('Đã xoá xe');
  };
  const isAdmin =
  typeof window !== 'undefined' &&
  localStorage.getItem('admin-auth') === 'true';

if (!isAdmin) {
  return null;
}
  return (
    <div className="min-h-screen bg-black text-white flex">

      {/* SIDEBAR */}
      <div className="w-64 bg-zinc-900 p-6 border-r border-zinc-800">
        <h1 className="text-3xl font-bold text-yellow-400 mb-10">
          AT GROUP
        </h1>

        <div className="space-y-4">
        <button
  onClick={() => {
    localStorage.removeItem('admin-auth');
    window.location.href = '/admin-login';
  }}
  className="w-full bg-red-500 text-white px-4 py-3 rounded-lg"
>
  Đăng xuất
</button>
          <Link href="/admin" className="block bg-yellow-400 text-black px-4 py-3 rounded-lg">
            Dashboard
          </Link>
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-8">

        <h2 className="text-4xl font-bold mb-8">Admin Dashboard</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

<div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
  <h3 className="text-xl font-bold mb-4 text-yellow-400">
    Doanh thu
  </h3>

  <ResponsiveContainer width="100%" height={300}>
    <LineChart data={revenueData}>
      <XAxis dataKey="month" />
      <YAxis />
      <Tooltip />

      <Line
        type="monotone"
        dataKey="revenue"
        stroke="#facc15"
        strokeWidth={4}
      />
    </LineChart>
  </ResponsiveContainer>
</div>

<div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
  <h3 className="text-xl font-bold mb-4 text-yellow-400">
    Xe bán chạy
  </h3>

  <ResponsiveContainer width="100%" height={300}>
    <BarChart data={salesData}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />

      <Bar
        dataKey="sold"
        fill="#facc15"
        radius={[10, 10, 0, 0]}
      />
    </BarChart>
  </ResponsiveContainer>
</div>

</div>
<div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 mb-8">
        

        {/* FORM */}
        {showProductForm && (
          <div className="bg-zinc-900 p-6 rounded-2xl mb-6 space-y-3">

            <input
              placeholder="Tên xe"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              className="w-full p-2 bg-black border rounded"
            />

            <input
              placeholder="Giá"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              className="w-full p-2 bg-black border rounded"
            />

            <input
              placeholder="Pin"
              value={newProduct.battery}
              onChange={(e) => setNewProduct({ ...newProduct, battery: e.target.value })}
              className="w-full p-2 bg-black border rounded"
            />

            <input
              placeholder="KM"
              value={newProduct.range}
              onChange={(e) => setNewProduct({ ...newProduct, range: e.target.value })}
              className="w-full p-2 bg-black border rounded"
            />

            <input
              placeholder="Số lượng"
              value={newProduct.stock}
              onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
              className="w-full p-2 bg-black border rounded"
            />

            <input
              placeholder="Ảnh"
              value={newProduct.image}
              onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
              className="w-full p-2 bg-black border rounded"
            />

            <button
              onClick={handleAddProduct}
              className="bg-green-500 px-4 py-2 rounded"
            >
              Lưu
            </button>
          </div>
        )}

  <h3 className="text-2xl font-bold mb-6 text-yellow-400">
    Danh sách giao dịch
  </h3>

  <table className="w-full text-sm">
    <thead>
      <tr className="border-b border-zinc-700 text-zinc-400">
        <th className="py-3 text-left">Khách hàng</th>
        <th className="text-left">Xe</th>
        <th className="text-left">Trạng thái</th>
        <th className="text-right">Giá</th>
      </tr>
    </thead>

    <tbody>
      <tr className="border-b border-zinc-800">
        <td className="py-4">Nguyễn Văn A</td>
        <td>VF 5</td>
        <td className="text-green-400">Đã thanh toán</td>
        <td className="text-right text-yellow-400">
          529.000.000đ
        </td>
      </tr>

      <tr className="border-b border-zinc-800">
        <td className="py-4">Trần Văn B</td>
        <td>VF 6</td>
        <td className="text-blue-400">Đang xử lý</td>
        <td className="text-right text-yellow-400">
          749.000.000đ
        </td>
      </tr>
    </tbody>
  </table>
</div>
{/* BUTTON */}
<button
  onClick={() => setShowProductForm(!showProductForm)}
  className="bg-yellow-400 text-black px-4 py-2 rounded-lg mb-4"
>
  + Thêm xe
</button>
        {/* TABLE */}
        <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 shadow-lg">
  <table className="w-full text-sm">


    <thead>
      <tr className="text-left text-zinc-400 border-b border-zinc-700">
        <th className="py-3">Ảnh</th>
        <th>Tên xe</th>
        <th>Giá</th>
        <th>Pin</th>
        <th>KM</th>
        <th className="text-center">Hành động</th>
      </tr>
    </thead>

    <tbody>
      {products.map((p) => (
        <tr
          key={p.id}
          className="border-b border-zinc-800 hover:bg-zinc-800/40 transition"
        >
          {/* Ảnh */}
          <td className="py-3">
            <Image
              src={p.image}
              alt={p.name}
              width={70}
              height={45}
              className="rounded-md object-cover"
            />
          </td>

          {/* Tên */}
          <td className="font-semibold">{p.name}</td>

          {/* Giá */}
          <td className="text-yellow-400">
          {parseInt(p.price || '0').toLocaleString()} đ
          </td>

          {/* Pin */}
          <td className="text-zinc-300">{p.battery}</td>

          {/* KM */}
          <td className="text-zinc-300">{p.range}</td>

          {/* Action */}
          <td className="text-center">
            <button
              onClick={() => handleDelete(p.id)}
              className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 transition group"
            >
              <Trash2 className="w-5 h-5 text-red-400 group-hover:scale-110 transition" />
            </button>
          </td>
        </tr>
      ))}
    </tbody>

  </table>
</div>

      </div>
    </div>
  );
}
'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Users, Target, Award, Leaf } from 'lucide-react';

const teamMembers = [
  { name: 'Nguyễn QUốc Hoàng Long', role: 'CEO - 23103043 ', image: '/CEO.jpg' },
  { name: 'Huỳnh Minh Thắng', role: 'CTO - 23103070', image: '/CTO.jpg' },
  { name: 'K Văn Sang', role: 'COO - 23103065', image: '/COO.jpg' },
  { name: 'Nguyễn Đình Long', role: 'CMO - 23103042', image: '/CMO.jpg' },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 bg-background">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-4">Về VinElectric</h1>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Công ty hàng đầu trong lĩnh vực xe điện tại Việt Nam, cam kết cung cấp các giải pháp giao thông bền vững.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl font-bold mb-6">Câu chuyện của chúng tôi</h2>
                <div className="mt-6 rounded-xl overflow-hidden shadow-lg">
                <video
                  controls
                  autoPlay
                  muted
                  loop
                  className="w-full rounded-xl"
                >
                  <source src="/gioithieu.mp4" type="video/mp4" />
                </video>
              </div>
                <p className="text-muted-foreground mb-4">
                  VinElectric được thành lập vào năm 2020 với một sứ mệnh rõ ràng: cách mạng hóa giao thông bằng công nghệ xe điện tiên tiến.
                </p>
                <p className="text-muted-foreground mb-4">
                  Từ một startup nhỏ, chúng tôi đã phát triển thành một công ty hàng đầu với mạng lưới phân phối trên khắp Việt Nam.
                </p>
                <p className="text-muted-foreground">
                  Chúng tôi tin rằng tương lai của giao thông là bền vững, an toàn và thông minh. Đó là lý do tại sao mỗi sản phẩm của chúng tôi được thiết kế với sự chăm sóc đặc biệt.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="relative h-96 rounded-lg overflow-hidden"
              >
                <Image
                  src="/hero-1.jpg"
                  alt="VinElectric Factory"
                  fill
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24 bg-secondary">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold mb-12 text-center"
            >
              Giá trị cốt lõi của chúng tôi
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { icon: Target, title: 'Lấy khách hàng làm trung tâm', desc: 'Mỗi quyết định được đưa ra với khách hàng ở tâm điểm' },
                { icon: Leaf, title: 'Bền vững', desc: 'Cam kết giảm khí thải carbon và bảo vệ môi trường' },
                { icon: Award, title: 'Chất lượng cao', desc: 'Không bao giờ thỏa hiệp về chất lượng và an toàn' },
                { icon: Users, title: 'Đội ngũ xuất sắc', desc: 'Những chuyên gia tâm đắc với sứ mệnh của chúng tôi' },
              ].map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="inline-block p-3 bg-primary text-primary-foreground rounded-lg mb-4">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold mb-12 text-center"
            >
              Đội ngũ lãnh đạo
            </motion.h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="relative h-64 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-semibold">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

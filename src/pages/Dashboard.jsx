import React, { useState } from 'react'
import { TrendingUp, ShoppingCart, Users, DollarSign, Calendar, ArrowUp, ArrowDown, User, Mail, MapPin } from 'lucide-react'

function Dashboard() {
  const [selectedMonth, setSelectedMonth] = useState('11');
  const [selectedYear, setSelectedYear] = useState('2025');

  const months = [
    { value: '1', label: 'Tháng 1' },
    { value: '2', label: 'Tháng 2' },
    { value: '3', label: 'Tháng 3' },
    { value: '4', label: 'Tháng 4' },
    { value: '5', label: 'Tháng 5' },
    { value: '6', label: 'Tháng 6' },
    { value: '7', label: 'Tháng 7' },
    { value: '8', label: 'Tháng 8' },
    { value: '9', label: 'Tháng 9' },
    { value: '10', label: 'Tháng 10' },
    { value: '11', label: 'Tháng 11' },
    { value: '12', label: 'Tháng 12' },
  ];

  const years = ['2023', '2024', '2025'];

  // Fake data dựa theo tháng được chọn
  const statsData = {
    revenue: {
      value: 125000000,
      change: 12.5,
      trend: 'up'
    },
    orders: {
      value: 1847,
      change: 8.3,
      trend: 'up'
    },
    customers: {
      value: 892,
      change: -3.2,
      trend: 'down'
    },
    products: {
      value: 10,
      change: 0,
      trend: 'neutral'
    }
  };

  const newUsers = [
    {
      id: 1,
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@gmail.com',
      avatar: '👨',
      location: 'Hà Nội',
      joinDate: '2025-11-25',
      orders: 3,
      spent: 450000
    },
    {
      id: 2,
      name: 'Trần Thị B',
      email: 'tranthib@gmail.com',
      avatar: '👩',
      location: 'Hồ Chí Minh',
      joinDate: '2025-11-24',
      orders: 5,
      spent: 680000
    },
    {
      id: 3,
      name: 'Lê Minh C',
      email: 'leminhc@gmail.com',
      avatar: '👨',
      location: 'Đà Nẵng',
      joinDate: '2025-11-23',
      orders: 2,
      spent: 320000
    },
    {
      id: 4,
      name: 'Phạm Thu D',
      email: 'phamthud@gmail.com',
      avatar: '👩',
      location: 'Cần Thơ',
      joinDate: '2025-11-22',
      orders: 4,
      spent: 520000
    },
    {
      id: 5,
      name: 'Hoàng Văn E',
      email: 'hoangvane@gmail.com',
      avatar: '👨',
      location: 'Hải Phòng',
      joinDate: '2025-11-21',
      orders: 1,
      spent: 150000
    }
  ];

  const recentOrders = [
    { id: '#ORD-1234', customer: 'Nguyễn Văn A', product: 'Cappuccino x2', amount: 110000, status: 'completed' },
    { id: '#ORD-1235', customer: 'Trần Thị B', product: 'Latte x3', amount: 150000, status: 'pending' },
    { id: '#ORD-1236', customer: 'Lê Minh C', product: 'Espresso x1', amount: 45000, status: 'completed' },
    { id: '#ORD-1237', customer: 'Phạm Thu D', product: 'Cold Brew x2', amount: 120000, status: 'processing' },
    { id: '#ORD-1238', customer: 'Hoàng Văn E', product: 'Mocha x1', amount: 65000, status: 'completed' },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(value);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'processing': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className='p-6'>
      {/* Header with Filter */}
      <div className='mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold text-slate-800 dark:text-white'>Dashboard</h1>
          <p className='text-slate-600 dark:text-slate-400 mt-2'>Chào mừng đến với Coffee Manager Dashboard</p>
        </div>
        
        {/* Filter theo tháng */}
        <div className='flex items-center gap-3 bg-white dark:bg-slate-800 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm'>
          <Calendar className='w-5 h-5 text-slate-400' />
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className='bg-transparent text-slate-800 dark:text-white font-medium focus:outline-none cursor-pointer'
          >
            {months.map(month => (
              <option key={month.value} value={month.value}>{month.label}</option>
            ))}
          </select>
          <span className='text-slate-400'>/</span>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className='bg-transparent text-slate-800 dark:text-white font-medium focus:outline-none cursor-pointer'
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>
      </div>
      
      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6'>
        {/* Revenue Card */}
        <div className='p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg text-white'>
          <div className='flex items-center justify-between mb-4'>
            <div className='w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center'>
              <DollarSign className='w-6 h-6' />
            </div>
            <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${
              statsData.revenue.trend === 'up' ? 'bg-green-400/20' : 'bg-red-400/20'
            }`}>
              {statsData.revenue.trend === 'up' ? <ArrowUp className='w-3 h-3' /> : <ArrowDown className='w-3 h-3' />}
              {Math.abs(statsData.revenue.change)}%
            </div>
          </div>
          <p className='text-blue-100 text-sm mb-1'>Doanh Thu</p>
          <h3 className='text-2xl font-bold'>{formatCurrency(statsData.revenue.value)}</h3>
        </div>

        {/* Orders Card */}
        <div className='p-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg text-white'>
          <div className='flex items-center justify-between mb-4'>
            <div className='w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center'>
              <ShoppingCart className='w-6 h-6' />
            </div>
            <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${
              statsData.orders.trend === 'up' ? 'bg-green-400/20' : 'bg-red-400/20'
            }`}>
              {statsData.orders.trend === 'up' ? <ArrowUp className='w-3 h-3' /> : <ArrowDown className='w-3 h-3' />}
              {Math.abs(statsData.orders.change)}%
            </div>
          </div>
          <p className='text-purple-100 text-sm mb-1'>Đơn Hàng</p>
          <h3 className='text-2xl font-bold'>{statsData.orders.value.toLocaleString()}</h3>
        </div>

        {/* Customers Card */}
        <div className='p-6 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg text-white'>
          <div className='flex items-center justify-between mb-4'>
            <div className='w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center'>
              <Users className='w-6 h-6' />
            </div>
            <div className={`flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full ${
              statsData.customers.trend === 'up' ? 'bg-green-400/20' : 'bg-red-400/20'
            }`}>
              {statsData.customers.trend === 'up' ? <ArrowUp className='w-3 h-3' /> : <ArrowDown className='w-3 h-3' />}
              {Math.abs(statsData.customers.change)}%
            </div>
          </div>
          <p className='text-green-100 text-sm mb-1'>Khách Hàng</p>
          <h3 className='text-2xl font-bold'>{statsData.customers.value.toLocaleString()}</h3>
        </div>

        {/* Products Card */}
        <div className='p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg text-white'>
          <div className='flex items-center justify-between mb-4'>
            <div className='w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center'>
              <TrendingUp className='w-6 h-6' />
            </div>
            <div className='flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full bg-white/20'>
              {statsData.products.change}%
            </div>
          </div>
          <p className='text-orange-100 text-sm mb-1'>Sản Phẩm</p>
          <h3 className='text-2xl font-bold'>{statsData.products.value}</h3>
        </div>
      </div>

      {/* New Users & Recent Orders */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* New Users */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <div className='p-6 border-b border-slate-200 dark:border-slate-700'>
            <h2 className='text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2'>
              <User className='w-5 h-5 text-blue-600' />
              Khách Hàng Mới
            </h2>
            <p className='text-sm text-slate-600 dark:text-slate-400 mt-1'>5 người dùng đăng ký gần đây</p>
          </div>
          <div className='p-4 space-y-3'>
            {newUsers.map((user) => (
              <div key={user.id} className='flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 
                hover:shadow-md transition-all border border-transparent hover:border-blue-200 dark:hover:border-blue-800'>
                <div className='w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 
                  flex items-center justify-center text-2xl flex-shrink-0'>
                  {user.avatar}
                </div>
                <div className='flex-1 min-w-0'>
                  <h3 className='font-semibold text-slate-800 dark:text-white truncate'>{user.name}</h3>
                  <div className='flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1'>
                    <span className='flex items-center gap-1'>
                      <Mail className='w-3 h-3' />
                      {user.email}
                    </span>
                  </div>
                  <div className='flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-1'>
                    <span className='flex items-center gap-1'>
                      <MapPin className='w-3 h-3' />
                      {user.location}
                    </span>
                    <span>•</span>
                    <span>{user.joinDate}</span>
                  </div>
                </div>
                <div className='text-right flex-shrink-0'>
                  <div className='text-sm font-bold text-slate-800 dark:text-white'>
                    {formatCurrency(user.spent)}
                  </div>
                  <div className='text-xs text-slate-500 dark:text-slate-400'>
                    {user.orders} đơn
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <div className='p-6 border-b border-slate-200 dark:border-slate-700'>
            <h2 className='text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2'>
              <ShoppingCart className='w-5 h-5 text-purple-600' />
              Đơn Hàng Gần Đây
            </h2>
            <p className='text-sm text-slate-600 dark:text-slate-400 mt-1'>Đơn hàng mới nhất trong hệ thống</p>
          </div>
          <div className='p-4 space-y-3'>
            {recentOrders.map((order) => (
              <div key={order.id} className='flex items-center justify-between p-4 rounded-xl bg-slate-50 
                dark:bg-slate-700/50 hover:shadow-md transition-all border border-transparent 
                hover:border-purple-200 dark:hover:border-purple-800'>
                <div className='flex-1'>
                  <div className='flex items-center gap-2 mb-1'>
                    <span className='font-semibold text-slate-800 dark:text-white'>{order.id}</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className='text-sm text-slate-600 dark:text-slate-300'>{order.customer}</p>
                  <p className='text-xs text-slate-500 dark:text-slate-400 mt-1'>{order.product}</p>
                </div>
                <div className='text-right'>
                  <div className='text-lg font-bold text-slate-800 dark:text-white'>
                    {formatCurrency(order.amount)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

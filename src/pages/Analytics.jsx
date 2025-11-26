import React, { useState } from 'react'
import { TrendingUp, DollarSign, ShoppingCart, Users, Package, ArrowUp, ArrowDown, Calendar, Download } from 'lucide-react'

function Analytics() {
  const [selectedMonth, setSelectedMonth] = useState('11');
  const [selectedYear, setSelectedYear] = useState('2025');

  const months = [
    { value: '1', label: 'Tháng 1' }, { value: '2', label: 'Tháng 2' },
    { value: '3', label: 'Tháng 3' }, { value: '4', label: 'Tháng 4' },
    { value: '5', label: 'Tháng 5' }, { value: '6', label: 'Tháng 6' },
    { value: '7', label: 'Tháng 7' }, { value: '8', label: 'Tháng 8' },
    { value: '9', label: 'Tháng 9' }, { value: '10', label: 'Tháng 10' },
    { value: '11', label: 'Tháng 11' }, { value: '12', label: 'Tháng 12' },
  ];

  const years = ['2023', '2024', '2025'];

  // TODO: Thay thế bằng API call - GET /api/analytics/revenue?month=...&year=...
  const revenueData = {
    total: 125000000,
    growth: 15.3,
    trend: 'up',
    byDay: [
      { day: '01', amount: 3200000 }, { day: '02', amount: 4100000 },
      { day: '03', amount: 3800000 }, { day: '04', amount: 4500000 },
      { day: '05', amount: 5200000 }, { day: '06', amount: 4800000 },
      { day: '07', amount: 6100000 }, { day: '08', amount: 3900000 },
    ]
  };

  // TODO: Thay thế bằng API call - GET /api/analytics/top-products
  const topProducts = [
    { id: 1, name: 'Espresso', sold: 245, revenue: 11025000, growth: 12 },
    { id: 2, name: 'Cappuccino', sold: 198, revenue: 10890000, growth: 8 },
    { id: 3, name: 'Cold Brew', sold: 187, revenue: 11220000, growth: 15 },
    { id: 4, name: 'Latte', sold: 176, revenue: 8800000, growth: -3 },
    { id: 5, name: 'Mocha', sold: 142, revenue: 9230000, growth: 20 },
  ];

  // TODO: Thay thế bằng API call - GET /api/analytics/by-region
  const salesByRegion = [
    { region: 'TP. Hồ Chí Minh', orders: 342, revenue: 45600000, percentage: 38 },
    { region: 'Hà Nội', orders: 298, revenue: 39800000, percentage: 32 },
    { region: 'Đà Nẵng', orders: 156, revenue: 18900000, percentage: 15 },
    { region: 'Cần Thơ', orders: 89, revenue: 11200000, percentage: 9 },
    { region: 'Khác', orders: 62, revenue: 9500000, percentage: 6 },
  ];

  // TODO: Thay thế bằng API call - GET /api/analytics/payment-methods
  const paymentMethods = [
    { method: 'COD', count: 428, amount: 52000000, percentage: 42 },
    { method: 'VNPay', count: 312, amount: 38500000, percentage: 31 },
    { method: 'Momo', count: 187, amount: 24300000, percentage: 19 },
    { method: 'ZaloPay', count: 120, amount: 10200000, percentage: 8 },
  ];

  // TODO: Thay thế bằng API call - GET /api/analytics/low-stock
  const lowStockProducts = [
    { id: 1, name: 'Flat White', currentStock: 25, minStock: 50, status: 'warning' },
    { id: 2, name: 'Vietnamese Coffee', currentStock: 0, minStock: 30, status: 'critical' },
    { id: 3, name: 'Caramel Macchiato', currentStock: 45, minStock: 50, status: 'warning' },
    { id: 4, name: 'Americano', currentStock: 35, minStock: 100, status: 'warning' },
  ];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(value);
  };

  return (
    <div className='p-6'>
      {/* Header with Filter */}
      <div className='mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2'>
            <TrendingUp className='w-8 h-8 text-green-600' />
            Analytics & Reports
          </h1>
          <p className='text-slate-600 dark:text-slate-400 mt-2'>Phân tích kinh doanh chi tiết</p>
        </div>
        
        {/* Filter theo tháng */}
        <div className='flex items-center gap-3'>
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
          <button className='flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-green-600 to-emerald-600 
            text-white rounded-xl hover:shadow-lg transition-all font-medium'>
            <Download className='w-5 h-5' />
            Xuất Báo Cáo
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-6'>
        <div className='p-6 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg text-white'>
          <div className='flex items-center justify-between mb-4'>
            <div className='w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center'>
              <DollarSign className='w-6 h-6' />
            </div>
            <div className='flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full bg-white/20'>
              <ArrowUp className='w-3 h-3' />
              {revenueData.growth}%
            </div>
          </div>
          <p className='text-green-100 text-sm mb-1'>Tổng Doanh Thu</p>
          <h3 className='text-2xl font-bold'>{formatCurrency(revenueData.total)}</h3>
        </div>

        <div className='p-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg text-white'>
          <div className='flex items-center justify-between mb-4'>
            <div className='w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center'>
              <ShoppingCart className='w-6 h-6' />
            </div>
            <div className='flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full bg-white/20'>
              <ArrowUp className='w-3 h-3' />
              8.3%
            </div>
          </div>
          <p className='text-blue-100 text-sm mb-1'>Tổng Đơn Hàng</p>
          <h3 className='text-2xl font-bold'>1,047</h3>
        </div>

        <div className='p-6 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg text-white'>
          <div className='flex items-center justify-between mb-4'>
            <div className='w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center'>
              <Users className='w-6 h-6' />
            </div>
            <div className='flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full bg-white/20'>
              <ArrowUp className='w-3 h-3' />
              12.5%
            </div>
          </div>
          <p className='text-purple-100 text-sm mb-1'>Khách Hàng Mới</p>
          <h3 className='text-2xl font-bold'>248</h3>
        </div>

        <div className='p-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg text-white'>
          <div className='flex items-center justify-between mb-4'>
            <div className='w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center'>
              <Package className='w-6 h-6' />
            </div>
            <div className='flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full bg-red-500/30'>
              <ArrowDown className='w-3 h-3' />
              Cảnh Báo
            </div>
          </div>
          <p className='text-orange-100 text-sm mb-1'>Sắp Hết Hàng</p>
          <h3 className='text-2xl font-bold'>{lowStockProducts.length}</h3>
        </div>
      </div>

      {/* Charts Section */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6'>
        {/* Top Products */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
          <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4'>
            Top 5 Sản Phẩm Bán Chạy
          </h2>
          <div className='space-y-4'>
            {topProducts.map((product, index) => (
              <div key={product.id} className='flex items-center gap-4'>
                <div className='w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 
                  flex items-center justify-center text-white font-bold flex-shrink-0'>
                  {index + 1}
                </div>
                <div className='flex-1'>
                  <div className='flex items-center justify-between mb-1'>
                    <span className='font-semibold text-slate-800 dark:text-white'>{product.name}</span>
                    <span className='text-sm font-bold text-slate-800 dark:text-white'>
                      {formatCurrency(product.revenue)}
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <div className='flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2'>
                      <div 
                        className='bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full'
                        style={{ width: `${(product.sold / 250) * 100}%` }}
                      />
                    </div>
                    <span className='text-xs text-slate-500 dark:text-slate-400 w-16'>
                      {product.sold} bán
                    </span>
                    <span className={`text-xs font-medium flex items-center gap-1 ${
                      product.growth > 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {product.growth > 0 ? <ArrowUp className='w-3 h-3' /> : <ArrowDown className='w-3 h-3' />}
                      {Math.abs(product.growth)}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sales by Region */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
          <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4'>
            Doanh Thu Theo Khu Vực
          </h2>
          <div className='space-y-4'>
            {salesByRegion.map((region) => (
              <div key={region.region}>
                <div className='flex items-center justify-between mb-2'>
                  <span className='font-medium text-slate-800 dark:text-white'>{region.region}</span>
                  <span className='text-sm font-bold text-slate-800 dark:text-white'>
                    {formatCurrency(region.revenue)}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <div className='flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2'>
                    <div 
                      className='bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full'
                      style={{ width: `${region.percentage}%` }}
                    />
                  </div>
                  <span className='text-xs text-slate-500 dark:text-slate-400 w-20'>
                    {region.orders} đơn
                  </span>
                  <span className='text-xs font-semibold text-green-600 dark:text-green-400 w-12'>
                    {region.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Methods & Low Stock */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* Payment Methods */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
          <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4'>
            Phương Thức Thanh Toán
          </h2>
          <div className='space-y-4'>
            {paymentMethods.map((method) => (
              <div key={method.method} className='flex items-center justify-between p-4 rounded-xl 
                bg-slate-50 dark:bg-slate-700/50 hover:shadow-md transition-all'>
                <div className='flex-1'>
                  <div className='font-semibold text-slate-800 dark:text-white mb-1'>
                    {method.method}
                  </div>
                  <div className='text-sm text-slate-600 dark:text-slate-300'>
                    {method.count} giao dịch
                  </div>
                </div>
                <div className='text-right'>
                  <div className='text-lg font-bold text-slate-800 dark:text-white'>
                    {formatCurrency(method.amount)}
                  </div>
                  <div className='text-xs text-slate-500 dark:text-slate-400'>
                    {method.percentage}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
          <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2'>
            <Package className='w-6 h-6 text-orange-600' />
            Cảnh Báo Tồn Kho
          </h2>
          <div className='space-y-3'>
            {lowStockProducts.map((product) => (
              <div key={product.id} className={`p-4 rounded-xl border-l-4 ${
                product.status === 'critical' 
                  ? 'bg-red-50 dark:bg-red-900/20 border-red-500' 
                  : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500'
              }`}>
                <div className='flex items-center justify-between mb-2'>
                  <span className='font-semibold text-slate-800 dark:text-white'>
                    {product.name}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.status === 'critical'
                      ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400'
                      : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/50 dark:text-yellow-400'
                  }`}>
                    {product.status === 'critical' ? 'Hết Hàng' : 'Sắp Hết'}
                  </span>
                </div>
                <div className='text-sm text-slate-600 dark:text-slate-300'>
                  Còn: <span className='font-bold'>{product.currentStock}</span> / 
                  Tối thiểu: <span className='font-bold'>{product.minStock}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics

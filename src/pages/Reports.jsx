import React, { useState } from 'react'
import { FileText, Download, Calendar, TrendingUp, DollarSign, Users, Package, Eye } from 'lucide-react'

function Reports() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMonth, setSelectedMonth] = useState('11');
  const [selectedYear, setSelectedYear] = useState('2025');

  // TODO: Thay thế bằng API call - GET /api/reports/list
  const reports = [
    {
      id: 1,
      name: 'Báo Cáo Doanh Thu Tháng 11/2025',
      type: 'revenue',
      period: 'Tháng 11/2025',
      generatedDate: '2025-11-27',
      size: '2.4 MB',
      status: 'completed',
      summary: {
        totalRevenue: 125000000,
        totalOrders: 1047,
        averageOrder: 119389,
        growth: 15.3
      }
    },
    {
      id: 2,
      name: 'Báo Cáo Sản Phẩm Bán Chạy - Tháng 11',
      type: 'products',
      period: 'Tháng 11/2025',
      generatedDate: '2025-11-26',
      size: '1.8 MB',
      status: 'completed',
      summary: {
        totalProducts: 10,
        topProduct: 'Espresso',
        totalSold: 1248,
        revenue: 56160000
      }
    },
    {
      id: 3,
      name: 'Báo Cáo Khách Hàng - Quý 4/2025',
      type: 'customers',
      period: 'Q4 2025',
      generatedDate: '2025-11-25',
      size: '3.1 MB',
      status: 'completed',
      summary: {
        totalCustomers: 892,
        newCustomers: 248,
        returningRate: 68,
        vipCustomers: 45
      }
    },
    {
      id: 4,
      name: 'Báo Cáo Tồn Kho - Tháng 11',
      type: 'inventory',
      period: 'Tháng 11/2025',
      generatedDate: '2025-11-24',
      size: '1.2 MB',
      status: 'completed',
      summary: {
        totalProducts: 10,
        inStock: 8,
        lowStock: 1,
        outOfStock: 1
      }
    },
    {
      id: 5,
      name: 'Báo Cáo Thanh Toán - Tháng 11',
      type: 'payment',
      period: 'Tháng 11/2025',
      generatedDate: '2025-11-23',
      size: '890 KB',
      status: 'completed',
      summary: {
        cod: 42,
        vnpay: 31,
        momo: 19,
        zalopay: 8
      }
    }
  ];

  const months = [
    { value: '1', label: 'Tháng 1' }, { value: '2', label: 'Tháng 2' },
    { value: '3', label: 'Tháng 3' }, { value: '4', label: 'Tháng 4' },
    { value: '5', label: 'Tháng 5' }, { value: '6', label: 'Tháng 6' },
    { value: '7', label: 'Tháng 7' }, { value: '8', label: 'Tháng 8' },
    { value: '9', label: 'Tháng 9' }, { value: '10', label: 'Tháng 10' },
    { value: '11', label: 'Tháng 11' }, { value: '12', label: 'Tháng 12' },
  ];

  const years = ['2023', '2024', '2025'];

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const getReportIcon = (type) => {
    switch(type) {
      case 'revenue': return <DollarSign className='w-5 h-5' />;
      case 'products': return <Package className='w-5 h-5' />;
      case 'customers': return <Users className='w-5 h-5' />;
      case 'inventory': return <Package className='w-5 h-5' />;
      case 'payment': return <TrendingUp className='w-5 h-5' />;
      default: return <FileText className='w-5 h-5' />;
    }
  };

  const getReportColor = (type) => {
    switch(type) {
      case 'revenue': return 'from-green-500 to-emerald-500';
      case 'products': return 'from-blue-500 to-cyan-500';
      case 'customers': return 'from-purple-500 to-pink-500';
      case 'inventory': return 'from-orange-500 to-red-500';
      case 'payment': return 'from-indigo-500 to-blue-500';
      default: return 'from-gray-500 to-slate-500';
    }
  };

  // TODO: Thay thế bằng API call - POST /api/reports/generate
  const handleGenerateReport = () => {
    alert(`Tạo báo cáo cho ${selectedPeriod} - ${selectedMonth}/${selectedYear}`);
    // API call: axios.post('/api/reports/generate', { period, month, year })
  };

  // TODO: Thay thế bằng API call - GET /api/reports/:id/download
  const handleDownloadReport = (reportId, reportName) => {
    alert(`Tải báo cáo: ${reportName}`);
    // API call: axios.get(`/api/reports/${reportId}/download`, { responseType: 'blob' })
  };

  return (
    <div className='p-6'>
      {/* Header */}
      <div className='mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
        <div>
          <h1 className='text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2'>
            <FileText className='w-8 h-8 text-indigo-600' />
            Reports Management
          </h1>
          <p className='text-slate-600 dark:text-slate-400 mt-2'>Tạo và quản lý báo cáo kinh doanh</p>
        </div>
      </div>

      {/* Generate New Report */}
      <div className='mb-6 p-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl shadow-lg text-white'>
        <h2 className='text-xl font-bold mb-4'>Tạo Báo Cáo Mới</h2>
        <div className='flex flex-col md:flex-row gap-4'>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className='px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl 
              text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/50'
          >
            <option value='day'>Theo Ngày</option>
            <option value='week'>Theo Tuần</option>
            <option value='month'>Theo Tháng</option>
            <option value='quarter'>Theo Quý</option>
            <option value='year'>Theo Năm</option>
          </select>

          {selectedPeriod === 'month' && (
            <>
              <select
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className='px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl 
                  text-white focus:outline-none focus:ring-2 focus:ring-white/50'
              >
                {months.map(month => (
                  <option key={month.value} value={month.value}>{month.label}</option>
                ))}
              </select>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className='px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl 
                  text-white focus:outline-none focus:ring-2 focus:ring-white/50'
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </>
          )}

          <button
            onClick={handleGenerateReport}
            className='flex items-center justify-center gap-2 px-6 py-3 bg-white text-indigo-600 
              rounded-xl hover:bg-white/90 transition-all font-bold shadow-lg'
          >
            <FileText className='w-5 h-5' />
            Tạo Báo Cáo
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-6'>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Tổng Báo Cáo</p>
          <h3 className='text-2xl font-bold text-slate-800 dark:text-white mt-1'>{reports.length}</h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Tháng Này</p>
          <h3 className='text-2xl font-bold text-green-600 dark:text-green-400 mt-1'>3</h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Quý Này</p>
          <h3 className='text-2xl font-bold text-blue-600 dark:text-blue-400 mt-1'>5</h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Năm Này</p>
          <h3 className='text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1'>12</h3>
        </div>
      </div>

      {/* Reports List */}
      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {reports.map((report) => (
          <div key={report.id} className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border 
            border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-all'>
            {/* Report Header */}
            <div className={`p-4 bg-gradient-to-r ${getReportColor(report.type)} text-white`}>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-3'>
                  <div className='w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center'>
                    {getReportIcon(report.type)}
                  </div>
                  <div>
                    <h3 className='font-bold text-lg'>{report.name}</h3>
                    <p className='text-sm text-white/80 flex items-center gap-1'>
                      <Calendar className='w-3 h-3' />
                      {report.period}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Report Body */}
            <div className='p-6'>
              {/* Summary based on report type */}
              {report.type === 'revenue' && (
                <div className='grid grid-cols-2 gap-4 mb-4'>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Tổng Doanh Thu</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {formatCurrency(report.summary.totalRevenue)}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Tổng Đơn</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.totalOrders}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Đơn TB</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {formatCurrency(report.summary.averageOrder)}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Tăng Trưởng</p>
                    <p className='text-lg font-bold text-green-600 dark:text-green-400'>
                      +{report.summary.growth}%
                    </p>
                  </div>
                </div>
              )}

              {report.type === 'products' && (
                <div className='grid grid-cols-2 gap-4 mb-4'>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Tổng SP</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.totalProducts}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Bán Chạy Nhất</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.topProduct}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Đã Bán</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.totalSold}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Doanh Thu</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {formatCurrency(report.summary.revenue)}
                    </p>
                  </div>
                </div>
              )}

              {report.type === 'customers' && (
                <div className='grid grid-cols-2 gap-4 mb-4'>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Tổng KH</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.totalCustomers}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>KH Mới</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.newCustomers}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Tỷ Lệ Quay Lại</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.returningRate}%
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>VIP</p>
                    <p className='text-lg font-bold text-purple-600 dark:text-purple-400'>
                      {report.summary.vipCustomers}
                    </p>
                  </div>
                </div>
              )}

              {report.type === 'inventory' && (
                <div className='grid grid-cols-2 gap-4 mb-4'>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Tổng SP</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.totalProducts}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Còn Hàng</p>
                    <p className='text-lg font-bold text-green-600 dark:text-green-400'>
                      {report.summary.inStock}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Sắp Hết</p>
                    <p className='text-lg font-bold text-yellow-600 dark:text-yellow-400'>
                      {report.summary.lowStock}
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Hết Hàng</p>
                    <p className='text-lg font-bold text-red-600 dark:text-red-400'>
                      {report.summary.outOfStock}
                    </p>
                  </div>
                </div>
              )}

              {report.type === 'payment' && (
                <div className='grid grid-cols-2 gap-4 mb-4'>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>COD</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.cod}%
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>VNPay</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.vnpay}%
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>Momo</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.momo}%
                    </p>
                  </div>
                  <div>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>ZaloPay</p>
                    <p className='text-lg font-bold text-slate-800 dark:text-white'>
                      {report.summary.zalopay}%
                    </p>
                  </div>
                </div>
              )}

              {/* Report Meta */}
              <div className='flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-700'>
                <div className='text-xs text-slate-500 dark:text-slate-400'>
                  <div>Tạo: {formatDate(report.generatedDate)}</div>
                  <div>Kích thước: {report.size}</div>
                </div>
                <div className='flex gap-2'>
                  <button className='p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 
                    rounded-lg transition-colors' title='Xem'>
                    <Eye className='w-4 h-4' />
                  </button>
                  <button 
                    onClick={() => handleDownloadReport(report.id, report.name)}
                    className='p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 
                      rounded-lg transition-colors' 
                    title='Tải xuống'
                  >
                    <Download className='w-4 h-4' />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Reports

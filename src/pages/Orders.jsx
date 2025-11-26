import React, { useState } from 'react'
import { Search, Filter, Eye, Edit, Trash2, Package, Clock, CheckCircle, XCircle, Truck, Download, Calendar } from 'lucide-react'

function Orders() {
  // TODO: Thay thế bằng API call - GET /api/orders
  const [orders, setOrders] = useState([
    {
      id: 1,
      orderNumber: '#ORD-2024-001',
      customer: {
        name: 'Nguyễn Văn Anh',
        email: 'nguyenvananh@gmail.com',
        phone: '0901234567'
      },
      items: [
        { product: 'Espresso', quantity: 2, price: 45000 },
        { product: 'Cappuccino', quantity: 1, price: 55000 }
      ],
      totalAmount: 145000,
      paymentMethod: 'COD',
      paymentStatus: 'pending',
      orderStatus: 'processing',
      shippingAddress: '123 Nguyễn Huệ, Q.1, TP.HCM',
      orderDate: '2024-11-25 10:30',
      deliveryDate: null,
      notes: 'Giao giờ hành chính'
    },
    {
      id: 2,
      orderNumber: '#ORD-2024-002',
      customer: {
        name: 'Trần Thị Bình',
        email: 'tranthib@gmail.com',
        phone: '0912345678'
      },
      items: [
        { product: 'Cold Brew', quantity: 3, price: 60000 },
        { product: 'Latte', quantity: 2, price: 50000 }
      ],
      totalAmount: 280000,
      paymentMethod: 'VNPay',
      paymentStatus: 'paid',
      orderStatus: 'completed',
      shippingAddress: '456 Lê Lợi, Q.3, TP.HCM',
      orderDate: '2024-11-24 14:20',
      deliveryDate: '2024-11-25 16:30',
      notes: ''
    },
    {
      id: 3,
      orderNumber: '#ORD-2024-003',
      customer: {
        name: 'Lê Minh Công',
        email: 'leminhc@gmail.com',
        phone: '0923456789'
      },
      items: [
        { product: 'Mocha', quantity: 1, price: 65000 },
        { product: 'Caramel Macchiato', quantity: 1, price: 70000 }
      ],
      totalAmount: 135000,
      paymentMethod: 'Momo',
      paymentStatus: 'paid',
      orderStatus: 'shipping',
      shippingAddress: '789 Trần Hưng Đạo, Q.5, TP.HCM',
      orderDate: '2024-11-26 09:15',
      deliveryDate: null,
      notes: 'Không gọi điện, nhắn tin'
    },
    {
      id: 4,
      orderNumber: '#ORD-2024-004',
      customer: {
        name: 'Phạm Thu Dung',
        email: 'phamthud@gmail.com',
        phone: '0934567890'
      },
      items: [
        { product: 'Vietnamese Coffee', quantity: 5, price: 48000 }
      ],
      totalAmount: 240000,
      paymentMethod: 'COD',
      paymentStatus: 'pending',
      orderStatus: 'pending',
      shippingAddress: '321 Nguyễn Thị Minh Khai, Q.1, TP.HCM',
      orderDate: '2024-11-27 08:00',
      deliveryDate: null,
      notes: ''
    },
    {
      id: 5,
      orderNumber: '#ORD-2024-005',
      customer: {
        name: 'Hoàng Văn Em',
        email: 'hoangvane@gmail.com',
        phone: '0945678901'
      },
      items: [
        { product: 'Flat White', quantity: 2, price: 58000 }
      ],
      totalAmount: 116000,
      paymentMethod: 'ZaloPay',
      paymentStatus: 'paid',
      orderStatus: 'cancelled',
      shippingAddress: '654 Võ Văn Tần, Q.3, TP.HCM',
      orderDate: '2024-11-23 16:45',
      deliveryDate: null,
      notes: 'Khách hủy đơn'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPayment, setFilterPayment] = useState('all');

  // TODO: Thay thế bằng API call khi filter - GET /api/orders?status=...&payment=...
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.phone.includes(searchTerm);
    const matchesStatus = filterStatus === 'all' || order.orderStatus === filterStatus;
    const matchesPayment = filterPayment === 'all' || order.paymentStatus === filterPayment;
    return matchesSearch && matchesStatus && matchesPayment;
  });

  // Hàm format tiền VND
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(value);
  };

  // Hàm format ngày giờ
  const formatDateTime = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString('vi-VN');
  };

  // Hàm lấy màu cho trạng thái đơn hàng
  const getOrderStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'processing': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'shipping': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'completed': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'cancelled': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  // Hàm lấy icon cho trạng thái đơn hàng
  const getOrderStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <Clock className='w-4 h-4' />;
      case 'processing': return <Package className='w-4 h-4' />;
      case 'shipping': return <Truck className='w-4 h-4' />;
      case 'completed': return <CheckCircle className='w-4 h-4' />;
      case 'cancelled': return <XCircle className='w-4 h-4' />;
      default: return null;
    }
  };

  // Hàm lấy nhãn cho trạng thái đơn hàng
  const getOrderStatusLabel = (status) => {
    switch(status) {
      case 'pending': return 'Chờ Xử Lý';
      case 'processing': return 'Đang Xử Lý';
      case 'shipping': return 'Đang Giao';
      case 'completed': return 'Hoàn Thành';
      case 'cancelled': return 'Đã Hủy';
      default: return status;
    }
  };

  // Hàm lấy màu cho trạng thái thanh toán
  const getPaymentStatusColor = (status) => {
    switch(status) {
      case 'paid': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'pending': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'failed': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  // Hàm lấy nhãn cho trạng thái thanh toán
  const getPaymentStatusLabel = (status) => {
    switch(status) {
      case 'paid': return 'Đã Thanh Toán';
      case 'pending': return 'Chờ Thanh Toán';
      case 'failed': return 'Thất Bại';
      default: return status;
    }
  };

  // TODO: Thay thế bằng API call - DELETE /api/orders/:id
  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa đơn hàng này?')) {
      setOrders(orders.filter(o => o.id !== id));
      // API call: axios.delete(`/api/orders/${id}`)
    }
  };

  // TODO: Thay thế bằng API call - PUT /api/orders/:id/status
  const handleUpdateStatus = (id, newStatus) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, orderStatus: newStatus } : order
    ));
    // API call: axios.put(`/api/orders/${id}/status`, { status: newStatus })
  };

  // TODO: Thay thế bằng API call - GET /api/orders/:id/invoice/download
  const handleDownloadInvoice = (orderNumber) => {
    alert(`Tải hóa đơn ${orderNumber}`);
    // API call: axios.get(`/api/orders/${id}/invoice/download`, { responseType: 'blob' })
  };

  return (
    <div className='p-6'>
      {/* Header */}
      <div className='mb-6 flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2'>
            <Package className='w-8 h-8 text-blue-600' />
            Orders Management
          </h1>
          <p className='text-slate-600 dark:text-slate-400 mt-2'>Quản lý tất cả đơn hàng</p>
        </div>
        <button className='flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 
          text-white rounded-xl hover:shadow-lg transition-all font-medium'>
          <Download className='w-5 h-5' />
          Xuất Excel
        </button>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-5 gap-4 mb-6'>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Tổng Đơn</p>
          <h3 className='text-2xl font-bold text-slate-800 dark:text-white mt-1'>{orders.length}</h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Chờ Xử Lý</p>
          <h3 className='text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1'>
            {orders.filter(o => o.orderStatus === 'pending').length}
          </h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Đang Giao</p>
          <h3 className='text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1'>
            {orders.filter(o => o.orderStatus === 'shipping').length}
          </h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Hoàn Thành</p>
          <h3 className='text-2xl font-bold text-green-600 dark:text-green-400 mt-1'>
            {orders.filter(o => o.orderStatus === 'completed').length}
          </h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Đã Hủy</p>
          <h3 className='text-2xl font-bold text-red-600 dark:text-red-400 mt-1'>
            {orders.filter(o => o.orderStatus === 'cancelled').length}
          </h3>
        </div>
      </div>

      {/* Search and Filters */}
      <div className='mb-6 flex flex-col md:flex-row gap-4'>
        <div className='flex-1 relative'>
          <Search className='w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400' />
          <input
            type='text'
            placeholder='Tìm theo mã đơn, tên khách hàng, số điện thoại...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 
              dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder:text-slate-500
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
          />
        </div>
        <div className='flex items-center gap-2'>
          <Filter className='w-5 h-5 text-slate-400' />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className='px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 
              rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 
              focus:border-transparent transition-all'
          >
            <option value='all'>Tất Cả Trạng Thái</option>
            <option value='pending'>Chờ Xử Lý</option>
            <option value='processing'>Đang Xử Lý</option>
            <option value='shipping'>Đang Giao</option>
            <option value='completed'>Hoàn Thành</option>
            <option value='cancelled'>Đã Hủy</option>
          </select>
          <select
            value={filterPayment}
            onChange={(e) => setFilterPayment(e.target.value)}
            className='px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 
              rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 
              focus:border-transparent transition-all'
          >
            <option value='all'>Tất Cả Thanh Toán</option>
            <option value='paid'>Đã Thanh Toán</option>
            <option value='pending'>Chờ Thanh Toán</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead className='bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700'>
              <tr>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Mã Đơn
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Khách Hàng
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Sản Phẩm
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Tổng Tiền
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Thanh Toán
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Trạng Thái
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Ngày Đặt
                </th>
                <th className='px-6 py-4 text-center text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Thao Tác
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-200 dark:divide-slate-700'>
              {filteredOrders.map((order) => (
                <tr key={order.id} className='hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors'>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='font-semibold text-blue-600 dark:text-blue-400'>
                      {order.orderNumber}
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div>
                      <div className='text-sm font-medium text-slate-800 dark:text-white'>
                        {order.customer.name}
                      </div>
                      <div className='text-xs text-slate-500 dark:text-slate-400'>
                        {order.customer.phone}
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='text-xs space-y-1'>
                      {order.items.map((item, idx) => (
                        <div key={idx} className='text-slate-600 dark:text-slate-300'>
                          {item.product} x{item.quantity}
                        </div>
                      ))}
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className='text-sm font-bold text-slate-800 dark:text-white'>
                      {formatCurrency(order.totalAmount)}
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='space-y-1'>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.paymentStatus)}`}>
                        {getPaymentStatusLabel(order.paymentStatus)}
                      </span>
                      <div className='text-xs text-slate-500 dark:text-slate-400'>
                        {order.paymentMethod}
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit ${getOrderStatusColor(order.orderStatus)}`}>
                      {getOrderStatusIcon(order.orderStatus)}
                      {getOrderStatusLabel(order.orderStatus)}
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1'>
                      <Calendar className='w-3 h-3' />
                      {formatDateTime(order.orderDate)}
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center justify-center gap-2'>
                      <button 
                        className='p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors'
                        title='Xem chi tiết'
                      >
                        <Eye className='w-4 h-4' />
                      </button>
                      <button 
                        className='p-2 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors'
                        title='Cập nhật'
                        onClick={() => {
                          const newStatus = prompt('Nhập trạng thái mới (pending/processing/shipping/completed/cancelled):');
                          if (newStatus) handleUpdateStatus(order.id, newStatus);
                        }}
                      >
                        <Edit className='w-4 h-4' />
                      </button>
                      <button 
                        className='p-2 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 rounded-lg transition-colors'
                        title='Tải hóa đơn'
                        onClick={() => handleDownloadInvoice(order.orderNumber)}
                      >
                        <Download className='w-4 h-4' />
                      </button>
                      <button 
                        onClick={() => handleDelete(order.id)}
                        className='p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors'
                        title='Xóa'
                      >
                        <Trash2 className='w-4 h-4' />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredOrders.length === 0 && (
          <div className='text-center py-12'>
            <Package className='w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4' />
            <p className='text-slate-600 dark:text-slate-400'>Không tìm thấy đơn hàng nào</p>
          </div>
        )}

        {/* Pagination */}
        <div className='px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>
            Hiển thị <span className='font-medium'>{filteredOrders.length}</span> / <span className='font-medium'>{orders.length}</span> đơn hàng
          </p>
          <div className='flex gap-2'>
            <button className='px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 
              bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg 
              hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors'>
              Trước
            </button>
            <button className='px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg 
              hover:bg-blue-700 transition-colors'>
              1
            </button>
            <button className='px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 
              bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg 
              hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors'>
              Sau
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Orders

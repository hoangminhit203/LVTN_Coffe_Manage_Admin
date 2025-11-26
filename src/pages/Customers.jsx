import React, { useState } from 'react'
import { Plus, Search, Edit, Trash2, Eye, Filter, Users, Mail, Phone, MapPin, Calendar, ShoppingBag, Star } from 'lucide-react'

function Customers() {
  const [customers, setCustomers] = useState([
    {
      id: 1,
      name: 'Nguyễn Văn Anh',
      email: 'nguyenvananh@gmail.com',
      phone: '0901234567',
      avatar: '👨',
      location: 'Hà Nội',
      joinDate: '2024-01-15',
      totalOrders: 24,
      totalSpent: 2450000,
      status: 'active',
      rating: 5
    },
    {
      id: 2,
      name: 'Trần Thị Bình',
      email: 'tranthib@gmail.com',
      phone: '0912345678',
      avatar: '👩',
      location: 'Hồ Chí Minh',
      joinDate: '2024-02-20',
      totalOrders: 18,
      totalSpent: 1890000,
      status: 'active',
      rating: 4
    },
    {
      id: 3,
      name: 'Lê Minh Công',
      email: 'leminhc@gmail.com',
      phone: '0923456789',
      avatar: '👨',
      location: 'Đà Nẵng',
      joinDate: '2024-03-10',
      totalOrders: 32,
      totalSpent: 3200000,
      status: 'vip',
      rating: 5
    },
    {
      id: 4,
      name: 'Phạm Thu Dung',
      email: 'phamthud@gmail.com',
      phone: '0934567890',
      avatar: '👩',
      location: 'Cần Thơ',
      joinDate: '2024-04-05',
      totalOrders: 15,
      totalSpent: 1500000,
      status: 'active',
      rating: 4
    },
    {
      id: 5,
      name: 'Hoàng Văn Em',
      email: 'hoangvane@gmail.com',
      phone: '0945678901',
      avatar: '👨',
      location: 'Hải Phòng',
      joinDate: '2024-05-12',
      totalOrders: 8,
      totalSpent: 800000,
      status: 'active',
      rating: 3
    },
    {
      id: 6,
      name: 'Vũ Thị Phương',
      email: 'vuthiphuong@gmail.com',
      phone: '0956789012',
      avatar: '👩',
      location: 'Nha Trang',
      joinDate: '2024-06-18',
      totalOrders: 42,
      totalSpent: 4500000,
      status: 'vip',
      rating: 5
    },
    {
      id: 7,
      name: 'Đặng Minh Giang',
      email: 'dangminhg@gmail.com',
      phone: '0967890123',
      avatar: '👨',
      location: 'Huế',
      joinDate: '2024-07-22',
      totalOrders: 5,
      totalSpent: 450000,
      status: 'active',
      rating: 4
    },
    {
      id: 8,
      name: 'Bùi Thu Hà',
      email: 'buithuh@gmail.com',
      phone: '0978901234',
      avatar: '👩',
      location: 'Vũng Tàu',
      joinDate: '2024-08-30',
      totalOrders: 2,
      totalSpent: 180000,
      status: 'inactive',
      rating: 3
    },
    {
      id: 9,
      name: 'Trịnh Văn Ích',
      email: 'trinhvani@gmail.com',
      phone: '0989012345',
      avatar: '👨',
      location: 'Quy Nhơn',
      joinDate: '2024-09-15',
      totalOrders: 19,
      totalSpent: 2100000,
      status: 'active',
      rating: 5
    },
    {
      id: 10,
      name: 'Lương Thị Kim',
      email: 'luongthik@gmail.com',
      phone: '0990123456',
      avatar: '👩',
      location: 'Đà Lạt',
      joinDate: '2024-10-08',
      totalOrders: 28,
      totalSpent: 2980000,
      status: 'vip',
      rating: 5
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm);
    const matchesStatus = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const statuses = ['all', 'active', 'vip', 'inactive'];

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'vip': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
      case 'inactive': return 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'active': return 'Hoạt Động';
      case 'vip': return 'VIP';
      case 'inactive': return 'Không Hoạt Động';
      default: return status;
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa khách hàng này?')) {
      setCustomers(customers.filter(c => c.id !== id));
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-3 h-3 ${
          i < rating
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-300 dark:text-gray-600'
        }`}
      />
    ));
  };

  return (
    <div className='p-6'>
      {/* Header */}
      <div className='mb-6 flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2'>
            <Users className='w-8 h-8 text-purple-600' />
            Customers Management
          </h1>
          <p className='text-slate-600 dark:text-slate-400 mt-2'>Quản lý thông tin khách hàng</p>
        </div>
        <button className='flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-purple-600 to-pink-600 
          text-white rounded-xl hover:shadow-lg transition-all font-medium'>
          <Plus className='w-5 h-5' />
          Thêm Khách Hàng
        </button>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-6'>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Tổng Khách Hàng</p>
          <h3 className='text-2xl font-bold text-slate-800 dark:text-white mt-1'>{customers.length}</h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>VIP</p>
          <h3 className='text-2xl font-bold text-purple-600 dark:text-purple-400 mt-1'>
            {customers.filter(c => c.status === 'vip').length}
          </h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Hoạt Động</p>
          <h3 className='text-2xl font-bold text-green-600 dark:text-green-400 mt-1'>
            {customers.filter(c => c.status === 'active').length}
          </h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Không Hoạt Động</p>
          <h3 className='text-2xl font-bold text-gray-600 dark:text-gray-400 mt-1'>
            {customers.filter(c => c.status === 'inactive').length}
          </h3>
        </div>
      </div>

      {/* Search and Filter */}
      <div className='mb-6 flex flex-col md:flex-row gap-4'>
        <div className='flex-1 relative'>
          <Search className='w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400' />
          <input
            type='text'
            placeholder='Tìm kiếm theo tên, email, số điện thoại...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 
              dark:border-slate-700 rounded-xl text-slate-800 dark:text-white placeholder:text-slate-500
              focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all'
          />
        </div>
        <div className='flex items-center gap-2'>
          <Filter className='w-5 h-5 text-slate-400' />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className='px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 
              rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 
              focus:border-transparent transition-all'
          >
            <option value='all'>Tất Cả Trạng Thái</option>
            <option value='active'>Hoạt Động</option>
            <option value='vip'>VIP</option>
            <option value='inactive'>Không Hoạt Động</option>
          </select>
        </div>
      </div>

      {/* Customers Table */}
      <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead className='bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700'>
              <tr>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Khách Hàng
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Liên Hệ
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Địa Chỉ
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Đơn Hàng
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Tổng Chi
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Đánh Giá
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Trạng Thái
                </th>
                <th className='px-6 py-4 text-center text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Thao Tác
                </th>
              </tr>
            </thead>
            <tbody className='divide-y divide-slate-200 dark:divide-slate-700'>
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className='hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors'>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center gap-3'>
                      <div className='w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 
                        flex items-center justify-center text-2xl flex-shrink-0'>
                        {customer.avatar}
                      </div>
                      <div>
                        <div className='text-sm font-semibold text-slate-800 dark:text-white'>
                          {customer.name}
                        </div>
                        <div className='text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1'>
                          <Calendar className='w-3 h-3' />
                          {formatDate(customer.joinDate)}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4'>
                    <div className='space-y-1'>
                      <div className='text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1'>
                        <Mail className='w-3 h-3' />
                        {customer.email}
                      </div>
                      <div className='text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1'>
                        <Phone className='w-3 h-3' />
                        {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='text-sm text-slate-600 dark:text-slate-300 flex items-center gap-1'>
                      <MapPin className='w-4 h-4' />
                      {customer.location}
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center gap-1 text-sm text-slate-800 dark:text-white'>
                      <ShoppingBag className='w-4 h-4 text-blue-600' />
                      <span className='font-semibold'>{customer.totalOrders}</span>
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className='text-sm font-bold text-slate-800 dark:text-white'>
                      {formatCurrency(customer.totalSpent)}
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center gap-1'>
                      {renderStars(customer.rating)}
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(customer.status)}`}>
                      {getStatusLabel(customer.status)}
                    </span>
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
                        title='Chỉnh sửa'
                      >
                        <Edit className='w-4 h-4' />
                      </button>
                      <button 
                        onClick={() => handleDelete(customer.id)}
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
        {filteredCustomers.length === 0 && (
          <div className='text-center py-12'>
            <Users className='w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4' />
            <p className='text-slate-600 dark:text-slate-400'>Không tìm thấy khách hàng nào</p>
          </div>
        )}

        {/* Pagination Info */}
        <div className='px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>
            Hiển thị <span className='font-medium'>{filteredCustomers.length}</span> / <span className='font-medium'>{customers.length}</span> khách hàng
          </p>
          <div className='flex gap-2'>
            <button className='px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 
              bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg 
              hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors'>
              Trước
            </button>
            <button className='px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg 
              hover:bg-purple-700 transition-colors'>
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

export default Customers

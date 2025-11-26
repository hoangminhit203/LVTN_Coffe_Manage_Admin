import React, { useState } from 'react'
import { Plus, Search, Edit, Trash2, Eye, Filter, Coffee } from 'lucide-react'

function Products() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Espresso',
      category: 'Hot Coffee',
      price: 45000,
      stock: 150,
      image: '☕',
      status: 'active',
      description: 'Strong and bold espresso shot'
    },
    {
      id: 2,
      name: 'Cappuccino',
      category: 'Hot Coffee',
      price: 55000,
      stock: 200,
      image: '☕',
      status: 'active',
      description: 'Classic cappuccino with foam'
    },
    {
      id: 3,
      name: 'Latte',
      category: 'Hot Coffee',
      price: 50000,
      stock: 180,
      image: '☕',
      status: 'active',
      description: 'Smooth and creamy latte'
    },
    {
      id: 4,
      name: 'Americano',
      category: 'Hot Coffee',
      price: 40000,
      stock: 120,
      image: '☕',
      status: 'active',
      description: 'Espresso with hot water'
    },
    {
      id: 5,
      name: 'Iced Coffee',
      category: 'Cold Coffee',
      price: 45000,
      stock: 90,
      image: '🧊',
      status: 'active',
      description: 'Refreshing iced coffee'
    },
    {
      id: 6,
      name: 'Cold Brew',
      category: 'Cold Coffee',
      price: 60000,
      stock: 75,
      image: '🧊',
      status: 'active',
      description: 'Smooth cold brew coffee'
    },
    {
      id: 7,
      name: 'Mocha',
      category: 'Specialty',
      price: 65000,
      stock: 60,
      image: '🍫',
      status: 'active',
      description: 'Coffee with chocolate'
    },
    {
      id: 8,
      name: 'Caramel Macchiato',
      category: 'Specialty',
      price: 70000,
      stock: 45,
      image: '🍮',
      status: 'active',
      description: 'Espresso with caramel'
    },
    {
      id: 9,
      name: 'Flat White',
      category: 'Hot Coffee',
      price: 58000,
      stock: 25,
      image: '☕',
      status: 'low stock',
      description: 'Velvety microfoam coffee'
    },
    {
      id: 10,
      name: 'Vietnamese Coffee',
      category: 'Specialty',
      price: 48000,
      stock: 0,
      image: '🇻🇳',
      status: 'out of stock',
      description: 'Traditional Vietnamese style'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...new Set(products.map(p => p.category))];

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'low stock': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
      case 'out of stock': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className='p-6'>
      {/* Header */}
      <div className='mb-6 flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2'>
            <Coffee className='w-8 h-8 text-blue-600' />
            Products Management
          </h1>
          <p className='text-slate-600 dark:text-slate-400 mt-2'>Quản lý sản phẩm coffee của bạn</p>
        </div>
        <button className='flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 
          text-white rounded-xl hover:shadow-lg transition-all font-medium'>
          <Plus className='w-5 h-5' />
          Thêm Sản Phẩm
        </button>
      </div>

      {/* Stats Cards */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-6'>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Tổng Sản Phẩm</p>
          <h3 className='text-2xl font-bold text-slate-800 dark:text-white mt-1'>{products.length}</h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Còn Hàng</p>
          <h3 className='text-2xl font-bold text-green-600 dark:text-green-400 mt-1'>
            {products.filter(p => p.status === 'active').length}
          </h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Sắp Hết</p>
          <h3 className='text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1'>
            {products.filter(p => p.status === 'low stock').length}
          </h3>
        </div>
        <div className='p-4 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>Hết Hàng</p>
          <h3 className='text-2xl font-bold text-red-600 dark:text-red-400 mt-1'>
            {products.filter(p => p.status === 'out of stock').length}
          </h3>
        </div>
      </div>

      {/* Search and Filter */}
      <div className='mb-6 flex flex-col md:flex-row gap-4'>
        <div className='flex-1 relative'>
          <Search className='w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400' />
          <input
            type='text'
            placeholder='Tìm kiếm sản phẩm...'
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
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className='px-4 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 
              rounded-xl text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 
              focus:border-transparent transition-all'
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>
                {cat === 'all' ? 'Tất Cả Danh Mục' : cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead className='bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700'>
              <tr>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Sản Phẩm
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Danh Mục
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Giá
                </th>
                <th className='px-6 py-4 text-left text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider'>
                  Tồn Kho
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
              {filteredProducts.map((product) => (
                <tr key={product.id} className='hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors'>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <div className='flex items-center gap-3'>
                      <div className='w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 
                        flex items-center justify-center text-xl'>
                        {product.image}
                      </div>
                      <div>
                        <div className='text-sm font-medium text-slate-800 dark:text-white'>
                          {product.name}
                        </div>
                        <div className='text-xs text-slate-500 dark:text-slate-400'>
                          {product.description}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className='text-sm text-slate-600 dark:text-slate-300'>
                      {product.category}
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className='text-sm font-semibold text-slate-800 dark:text-white'>
                      {formatPrice(product.price)}
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className='text-sm text-slate-600 dark:text-slate-300'>
                      {product.stock} units
                    </span>
                  </td>
                  <td className='px-6 py-4 whitespace-nowrap'>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}>
                      {product.status}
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
                        onClick={() => handleDelete(product.id)}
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
        {filteredProducts.length === 0 && (
          <div className='text-center py-12'>
            <Coffee className='w-16 h-16 text-slate-300 dark:text-slate-600 mx-auto mb-4' />
            <p className='text-slate-600 dark:text-slate-400'>Không tìm thấy sản phẩm nào</p>
          </div>
        )}

        {/* Pagination Info */}
        <div className='px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between'>
          <p className='text-sm text-slate-600 dark:text-slate-400'>
            Hiển thị <span className='font-medium'>{filteredProducts.length}</span> / <span className='font-medium'>{products.length}</span> sản phẩm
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

export default Products

import React from 'react'
import { NavLink } from 'react-router-dom'
import { Coffee, LayoutDashboard, ShoppingCart, Package, Users, Settings, BarChart3, FileText } from 'lucide-react';
import avatar from '../../assets/avata.jpg';

// Bổ sung các lớp để định nghĩa Sidebar là một thanh cố định, full height
function Sidebar() {
  const menuItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/orders', icon: ShoppingCart, label: 'Orders' },
    { path: '/products', icon: Package, label: 'Products' },
    { path: '/customers', icon: Users, label: 'Customers' },
    { path: '/analytics', icon: BarChart3, label: 'Analytics' },
    { path: '/reports', icon: FileText, label: 'Reports' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className='h-screen w-64 bg-white dark:bg-slate-900 flex flex-col shadow-xl'>
      
      {/* Logo/Tên Ứng Dụng */}
      <div className='p-6 border-b border-slate-200/50 dark:border-slate-700/50'>
         {/* Sử dụng items-center để căn giữa logo và text theo chiều dọc */}
         <div className='flex items-center space-x-3'>
            
            {/* Khối Icon Logo */}
            <div className='w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl 
                flex items-center justify-center shadow-lg'>
                <Coffee className='w-6 h-6 text-white'/>
            </div>
            
            {/* Khối Tên và Phụ đề */}
            {/* Đã bỏ đi flex flex-col dư thừa bên ngoài, giữ nguyên cấu trúc cũ */}
            <div className='flex flex-col'>
              <h1 className='text-xl font-bold text-slate-800 dark:text-white'>
                Coffee Manager
              </h1>
              <p className='text-xs text-slate-500 dark:text-slate-400 '>
               Admin Panel 
              </p>
            </div>
          </div>
      </div>
      
      {/* Navigation - Sử dụng flex-1 để nó chiếm hết không gian còn lại */}
      <nav className='flex-1 p-4 space-y-2 overflow-y-auto'>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive
                    ? 'text-white bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`
              }
            >
              <Icon className='w-5 h-5' />
              <span className='font-medium'>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>      {/* User profile - Thêm border-t để ngăn cách với menu */}
      <div className="p-4 border-t border-slate-200/50 dark:border-slate-700/50">
        <div className='flex items-center space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50'>
                    <img src={avatar} alt="user"
                        className='w-10 h-10 rounded-full ring-2 ring-blue-500' />
          <div className='flex-1 min-w-0'>
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-medium text-slate-800 dark:text-white truncate'>
                 Hoang Minh
              </p>
              <p className='text-xs text-slate-500 dark:text-slate-400 truncate'>Administrator</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
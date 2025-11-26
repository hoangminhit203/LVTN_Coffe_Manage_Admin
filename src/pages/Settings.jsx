import React, { useState } from 'react'
import { Settings as SettingsIcon, Save, Bell, CreditCard, Truck, Mail, Shield, Globe, Sun, Moon } from 'lucide-react'

function Settings() {
  // TODO: Thay thế bằng API call - GET /api/settings
  const [settings, setSettings] = useState({
    // Cài đặt chung
    siteName: 'Coffee Manager',
    siteEmail: 'admin@coffeemanager.com',
    sitePhone: '1900-xxxx',
    siteAddress: '123 Nguyễn Huệ, Q.1, TP.HCM',
    currency: 'VND',
    timezone: 'Asia/Ho_Chi_Minh',
    language: 'vi',

    // Thanh toán
    enableCOD: true,
    enableVNPay: true,
    enableMomo: true,
    enableZaloPay: false,
    vnpayMerchantId: 'VNPAY_MERCHANT_ID',
    momoPartnerCode: 'MOMO_PARTNER_CODE',

    // Vận chuyển
    enableGHN: true,
    enableGHTK: true,
    ghnToken: 'GHN_API_TOKEN',
    ghtkToken: 'GHTK_API_TOKEN',
    freeShippingThreshold: 500000,
    shippingFee: 30000,

    // Email Marketing
    enableEmailMarketing: true,
    smtpHost: 'smtp.gmail.com',
    smtpPort: 587,
    smtpUser: 'noreply@coffeemanager.com',
    smtpPassword: '********',

    // Thuế & Phí
    vatRate: 10,
    serviceFee: 0,

    // Thông báo
    notifyNewOrder: true,
    notifyLowStock: true,
    notifyNewCustomer: false,
    notifyPayment: true,

    // SEO
    metaTitle: 'Coffee Manager - Cà Phê Chất Lượng Cao',
    metaDescription: 'Hệ thống bán cà phê trực tuyến với đa dạng sản phẩm chất lượng',
    metaKeywords: 'cà phê, coffee, espresso, latte, cappuccino',

    // Giao diện
    darkMode: false,
    primaryColor: '#3B82F6',
    accentColor: '#8B5CF6'
  });

  // TODO: Thay thế bằng API call - PUT /api/settings
  const handleSave = () => {
    alert('Đã lưu cài đặt thành công!');
    // API call: axios.put('/api/settings', settings)
  };

  const handleChange = (field, value) => {
    setSettings({ ...settings, [field]: value });
  };

  return (
    <div className='p-6'>
      {/* Header */}
      <div className='mb-6 flex items-center justify-between'>
        <div>
          <h1 className='text-3xl font-bold text-slate-800 dark:text-white flex items-center gap-2'>
            <SettingsIcon className='w-8 h-8 text-slate-600' />
            System Settings
          </h1>
          <p className='text-slate-600 dark:text-slate-400 mt-2'>Cấu hình hệ thống và tích hợp</p>
        </div>
        <button 
          onClick={handleSave}
          className='flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 
            text-white rounded-xl hover:shadow-lg transition-all font-medium'
        >
          <Save className='w-5 h-5' />
          Lưu Cài Đặt
        </button>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
        {/* Cài đặt chung */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
          <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2'>
            <Globe className='w-5 h-5 text-blue-600' />
            Cài Đặt Chung
          </h2>
          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                Tên Website
              </label>
              <input
                type='text'
                value={settings.siteName}
                onChange={(e) => handleChange('siteName', e.target.value)}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                Email
              </label>
              <input
                type='email'
                value={settings.siteEmail}
                onChange={(e) => handleChange('siteEmail', e.target.value)}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                Số Điện Thoại
              </label>
              <input
                type='text'
                value={settings.sitePhone}
                onChange={(e) => handleChange('sitePhone', e.target.value)}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                Địa Chỉ
              </label>
              <textarea
                value={settings.siteAddress}
                onChange={(e) => handleChange('siteAddress', e.target.value)}
                rows={2}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div className='grid grid-cols-2 gap-4'>
              <div>
                <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                  Tiền Tệ
                </label>
                <select
                  value={settings.currency}
                  onChange={(e) => handleChange('currency', e.target.value)}
                  className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                    dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                    focus:ring-2 focus:ring-blue-500'
                >
                  <option value='VND'>VND</option>
                  <option value='USD'>USD</option>
                </select>
              </div>
              <div>
                <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                  Ngôn Ngữ
                </label>
                <select
                  value={settings.language}
                  onChange={(e) => handleChange('language', e.target.value)}
                  className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                    dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                    focus:ring-2 focus:ring-blue-500'
                >
                  <option value='vi'>Tiếng Việt</option>
                  <option value='en'>English</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Cài đặt thanh toán */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
          <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2'>
            <CreditCard className='w-5 h-5 text-green-600' />
            Thanh Toán
          </h2>
          <div className='space-y-4'>
            {/* COD */}
            <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
              <div>
                <p className='font-medium text-slate-800 dark:text-white'>COD (Thanh toán khi nhận hàng)</p>
                <p className='text-xs text-slate-500 dark:text-slate-400'>Cho phép thanh toán tiền mặt</p>
              </div>
              <label className='relative inline-flex items-center cursor-pointer'>
                <input
                  type='checkbox'
                  checked={settings.enableCOD}
                  onChange={(e) => handleChange('enableCOD', e.target.checked)}
                  className='sr-only peer'
                />
                <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                  peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                  dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                  after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                  after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                  after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
              </label>
            </div>

            {/* VNPay */}
            <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
              <div>
                <p className='font-medium text-slate-800 dark:text-white'>VNPay</p>
                <p className='text-xs text-slate-500 dark:text-slate-400'>Cổng thanh toán VNPay</p>
              </div>
              <label className='relative inline-flex items-center cursor-pointer'>
                <input
                  type='checkbox'
                  checked={settings.enableVNPay}
                  onChange={(e) => handleChange('enableVNPay', e.target.checked)}
                  className='sr-only peer'
                />
                <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                  peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                  dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                  after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                  after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                  after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
              </label>
            </div>
            {settings.enableVNPay && (
              <input
                type='text'
                placeholder='VNPay Merchant ID'
                value={settings.vnpayMerchantId}
                onChange={(e) => handleChange('vnpayMerchantId', e.target.value)}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500 text-sm'
              />
            )}

            {/* Momo */}
            <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
              <div>
                <p className='font-medium text-slate-800 dark:text-white'>Momo</p>
                <p className='text-xs text-slate-500 dark:text-slate-400'>Ví điện tử Momo</p>
              </div>
              <label className='relative inline-flex items-center cursor-pointer'>
                <input
                  type='checkbox'
                  checked={settings.enableMomo}
                  onChange={(e) => handleChange('enableMomo', e.target.checked)}
                  className='sr-only peer'
                />
                <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                  peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                  dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                  after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                  after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                  after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
              </label>
            </div>

            {/* ZaloPay */}
            <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
              <div>
                <p className='font-medium text-slate-800 dark:text-white'>ZaloPay</p>
                <p className='text-xs text-slate-500 dark:text-slate-400'>Ví điện tử ZaloPay</p>
              </div>
              <label className='relative inline-flex items-center cursor-pointer'>
                <input
                  type='checkbox'
                  checked={settings.enableZaloPay}
                  onChange={(e) => handleChange('enableZaloPay', e.target.checked)}
                  className='sr-only peer'
                />
                <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                  peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                  dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                  after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                  after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                  after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
              </label>
            </div>
          </div>
        </div>

        {/* Cài đặt vận chuyển */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
          <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2'>
            <Truck className='w-5 h-5 text-purple-600' />
            Vận Chuyển
          </h2>
          <div className='space-y-4'>
            {/* GHN */}
            <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
              <div>
                <p className='font-medium text-slate-800 dark:text-white'>Giao Hàng Nhanh (GHN)</p>
                <p className='text-xs text-slate-500 dark:text-slate-400'>Tích hợp API GHN</p>
              </div>
              <label className='relative inline-flex items-center cursor-pointer'>
                <input
                  type='checkbox'
                  checked={settings.enableGHN}
                  onChange={(e) => handleChange('enableGHN', e.target.checked)}
                  className='sr-only peer'
                />
                <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                  peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                  dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                  after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                  after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                  after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
              </label>
            </div>

            {/* GHTK */}
            <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
              <div>
                <p className='font-medium text-slate-800 dark:text-white'>Giao Hàng Tiết Kiệm (GHTK)</p>
                <p className='text-xs text-slate-500 dark:text-slate-400'>Tích hợp API GHTK</p>
              </div>
              <label className='relative inline-flex items-center cursor-pointer'>
                <input
                  type='checkbox'
                  checked={settings.enableGHTK}
                  onChange={(e) => handleChange('enableGHTK', e.target.checked)}
                  className='sr-only peer'
                />
                <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                  peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                  dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                  after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                  after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                  after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
              </label>
            </div>

            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                Miễn Phí Ship (VND)
              </label>
              <input
                type='number'
                value={settings.freeShippingThreshold}
                onChange={(e) => handleChange('freeShippingThreshold', parseInt(e.target.value))}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
              <p className='text-xs text-slate-500 dark:text-slate-400 mt-1'>
                Miễn phí vận chuyển cho đơn hàng trên giá trị này
              </p>
            </div>

            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                Phí Ship Cố Định (VND)
              </label>
              <input
                type='number'
                value={settings.shippingFee}
                onChange={(e) => handleChange('shippingFee', parseInt(e.target.value))}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
          </div>
        </div>

        {/* Thuế & Thông báo */}
        <div className='space-y-6'>
          {/* Thuế */}
          <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
            <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2'>
              <Shield className='w-5 h-5 text-red-600' />
              Thuế & Phí
            </h2>
            <div className='space-y-4'>
              <div>
                <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                  Thuế VAT (%)
                </label>
                <input
                  type='number'
                  value={settings.vatRate}
                  onChange={(e) => handleChange('vatRate', parseInt(e.target.value))}
                  className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                    dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                    focus:ring-2 focus:ring-blue-500'
                />
              </div>
              <div>
                <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                  Phí Dịch Vụ (%)
                </label>
                <input
                  type='number'
                  value={settings.serviceFee}
                  onChange={(e) => handleChange('serviceFee', parseInt(e.target.value))}
                  className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                    dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                    focus:ring-2 focus:ring-blue-500'
                />
              </div>
            </div>
          </div>

          {/* Thông báo */}
          <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6'>
            <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2'>
              <Bell className='w-5 h-5 text-yellow-600' />
              Thông Báo
            </h2>
            <div className='space-y-3'>
              <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
                <span className='text-sm text-slate-700 dark:text-slate-300'>Đơn hàng mới</span>
                <label className='relative inline-flex items-center cursor-pointer'>
                  <input
                    type='checkbox'
                    checked={settings.notifyNewOrder}
                    onChange={(e) => handleChange('notifyNewOrder', e.target.checked)}
                    className='sr-only peer'
                  />
                  <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                    peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                    dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                    after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                    after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                    after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
                </label>
              </div>
              <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
                <span className='text-sm text-slate-700 dark:text-slate-300'>Sắp hết hàng</span>
                <label className='relative inline-flex items-center cursor-pointer'>
                  <input
                    type='checkbox'
                    checked={settings.notifyLowStock}
                    onChange={(e) => handleChange('notifyLowStock', e.target.checked)}
                    className='sr-only peer'
                  />
                  <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                    peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                    dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                    after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                    after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                    after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
                </label>
              </div>
              <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
                <span className='text-sm text-slate-700 dark:text-slate-300'>Khách hàng mới</span>
                <label className='relative inline-flex items-center cursor-pointer'>
                  <input
                    type='checkbox'
                    checked={settings.notifyNewCustomer}
                    onChange={(e) => handleChange('notifyNewCustomer', e.target.checked)}
                    className='sr-only peer'
                  />
                  <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                    peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                    dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                    after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                    after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                    after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
                </label>
              </div>
              <div className='flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700 rounded-lg'>
                <span className='text-sm text-slate-700 dark:text-slate-300'>Thanh toán</span>
                <label className='relative inline-flex items-center cursor-pointer'>
                  <input
                    type='checkbox'
                    checked={settings.notifyPayment}
                    onChange={(e) => handleChange('notifyPayment', e.target.checked)}
                    className='sr-only peer'
                  />
                  <div className='w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 
                    peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer 
                    dark:bg-slate-600 peer-checked:after:translate-x-full peer-checked:after:border-white 
                    after:content-[""] after:absolute after:top-[2px] after:left-[2px] after:bg-white 
                    after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 
                    after:transition-all dark:border-slate-600 peer-checked:bg-blue-600'></div>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Email Marketing */}
        <div className='bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 lg:col-span-2'>
          <h2 className='text-xl font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2'>
            <Mail className='w-5 h-5 text-indigo-600' />
            Email Marketing
          </h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                SMTP Host
              </label>
              <input
                type='text'
                value={settings.smtpHost}
                onChange={(e) => handleChange('smtpHost', e.target.value)}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                SMTP Port
              </label>
              <input
                type='number'
                value={settings.smtpPort}
                onChange={(e) => handleChange('smtpPort', parseInt(e.target.value))}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                SMTP User
              </label>
              <input
                type='email'
                value={settings.smtpUser}
                onChange={(e) => handleChange('smtpUser', e.target.value)}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
            <div>
              <label className='block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2'>
                SMTP Password
              </label>
              <input
                type='password'
                value={settings.smtpPassword}
                onChange={(e) => handleChange('smtpPassword', e.target.value)}
                className='w-full px-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 
                  dark:border-slate-600 rounded-lg text-slate-800 dark:text-white focus:outline-none 
                  focus:ring-2 focus:ring-blue-500'
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings

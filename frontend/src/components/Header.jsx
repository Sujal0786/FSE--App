import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FiMenu, FiBell, FiSearch, FiSun, FiMoon } from 'react-icons/fi'
import { toggleSidebar, toggleTheme } from '../store/slices/uiSlice'

const Header = () => {
  const dispatch = useDispatch()
  const { sidebarOpen, theme } = useSelector(state => state.ui)
  const { user } = useSelector(state => state.auth)

  return (
    <header className="bg-primary-50 border-b border-primary-200 px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => dispatch(toggleSidebar())}
            className="p-2 hover:bg-primary-200 rounded-lg transition-colors"
          >
            <FiMenu className="w-5 h-5 text-primary-700" />
          </button>
          
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-primary-500" />
            <input
              type="text"
              placeholder="Search messages..."
              className="input-primary pl-10 w-64"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Theme Toggle */}
          <button
            onClick={() => dispatch(toggleTheme())}
            className="p-2 hover:bg-primary-200 rounded-lg transition-colors"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
          >
            {theme === 'dark' ? (
              <FiSun className="w-5 h-5 text-primary-700" />
            ) : (
              <FiMoon className="w-5 h-5 text-primary-700" />
            )}
          </button>
          
          <button className="p-2 hover:bg-primary-200 rounded-lg transition-colors relative">
            <FiBell className="w-5 h-5 text-primary-700" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent-50 rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary-300 rounded-full flex items-center justify-center">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-full h-full rounded-full object-cover"
                />
              ) : (
                <span className="text-primary-700 font-medium text-sm">
                  {user?.username?.charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-primary-900">{user?.username}</p>
              <p className="text-xs text-primary-600 capitalize">{user?.status}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

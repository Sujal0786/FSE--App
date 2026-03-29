import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import ChatList from '../components/ChatList'
import ChatWindow from '../components/ChatWindow'
import GroupChatWindow from '../components/GroupChatWindow'
import { getChatList } from '../store/slices/chatSlice'
import { getUserGroups } from '../store/slices/groupSlice'
import { getOnlineUsers } from '../store/slices/userSlice'
import { clearCurrentChat } from '../store/slices/chatSlice'
import { clearCurrentGroup } from '../store/slices/groupSlice'

const ChatDashboard = () => {
  const dispatch = useDispatch()
  const { 
    currentChat, 
    currentGroup,
    chatList, 
    groups,
    isLoading 
  } = useSelector(state => ({
    currentChat: state.chat.currentChat,
    currentGroup: state.group.currentGroup,
    chatList: state.chat.chatList,
    groups: state.group.groups,
    isLoading: state.chat.isLoading || state.group.isLoading
  }))

  useEffect(() => {
    // Load initial data
    dispatch(getChatList())
    dispatch(getUserGroups())
    dispatch(getOnlineUsers())

    // Cleanup on unmount
    return () => {
      dispatch(clearCurrentChat())
      dispatch(clearCurrentGroup())
    }
  }, [dispatch])

  return (
    <div className="flex h-full bg-primary-50">
      {/* Chat List Sidebar */}
      <div className="w-80 border-r border-primary-200 flex flex-col">
        <ChatList />
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col">
        {currentChat ? (
          <ChatWindow />
        ) : currentGroup ? (
          <GroupChatWindow />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 flex items-center justify-center"
          >
            <div className="text-center">
              <div className="mb-4">
                <div className="w-24 h-24 bg-primary-200 rounded-full flex items-center justify-center mx-auto">
                  <svg
                    className="w-12 h-12 text-primary-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
              </div>
              <h2 className="text-2xl font-semibold text-primary-900 mb-2">
                Welcome to Chat
              </h2>
              <p className="text-primary-600 max-w-md">
                Select a conversation from the sidebar to start chatting, or create a new group to connect with multiple people.
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default ChatDashboard

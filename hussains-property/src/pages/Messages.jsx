import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, Send, User, MoreVertical, Image as ImageIcon } from 'lucide-react';

const Messages = () => {
  const { user } = useAuth();
  const [activeChat, setActiveChat] = useState(1);
  const [newMessage, setNewMessage] = useState('');

  if (!user) {
    return <Navigate to="/login" />;
  }

  // Mock data for conversations
  const conversations = [
    {
      id: 1,
      name: 'Sarah Agent',
      property: 'Luxury Villa in Beverly Hills',
      lastMessage: 'I can schedule a viewing for you this Saturday.',
      time: '10:30 AM',
      unread: 2,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop'
    },
    {
      id: 2,
      name: 'John Owner',
      property: 'Modern Downtown Apartment',
      lastMessage: 'Yes, the HOA fees are $450/month.',
      time: 'Yesterday',
      unread: 0,
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Emma Real Estate',
      property: 'Cozy Suburban Home',
      lastMessage: 'Is the price negotiable?',
      time: 'Tuesday',
      unread: 0,
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=150&auto=format&fit=crop'
    }
  ];

  const activeConversation = conversations.find(c => c.id === activeChat);

  // Mock messages for active chat
  const chatMessages = [
    { id: 1, sender: 'them', text: 'Hello! I saw you favored my property.', time: '10:00 AM' },
    { id: 2, sender: 'me', text: 'Hi! Yes, I really love the location.', time: '10:05 AM' },
    { id: 3, sender: 'me', text: 'When would be a good time to come see it?', time: '10:06 AM' },
    { id: 4, sender: 'them', text: 'I can schedule a viewing for you this Saturday.', time: '10:30 AM' }
  ];

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    // Simulate sending
    setNewMessage('');
    alert('Message sent (UI update ignored for mock)');
  };

  return (
    <div className="bg-brand-light h-[calc(100vh-80px)] md:py-8 overflow-hidden">
      <div className="container mx-auto px-0 md:px-4 h-full max-w-6xl">
        <div className="bg-white md:rounded-xl shadow-lg border border-slate-100 h-full flex overflow-hidden">
          
          {/* Sidebar / Conversions List */}
          <div className="w-full md:w-1/3 border-r border-slate-200 flex flex-col h-full bg-slate-50">
            <div className="p-4 border-b border-slate-200 bg-white">
              <h1 className="text-xl font-bold text-slate-800 mb-4">Messages</h1>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search messages..." 
                  className="w-full pl-9 pr-4 py-2 bg-slate-100 border-transparent rounded-lg focus:bg-white focus:border-brand-blue focus:ring-1 focus:ring-brand-blue text-sm transition-colors"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto">
              {conversations.map(chat => (
                <div 
                  key={chat.id} 
                  className={`p-4 border-b border-slate-100 cursor-pointer hover:bg-slate-100 transition-colors ${activeChat === chat.id ? 'bg-blue-50/50 border-l-4 border-l-brand-blue' : 'border-l-4 border-l-transparent'}`}
                  onClick={() => setActiveChat(chat.id)}
                >
                  <div className="flex gap-3">
                    <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover border border-slate-200" />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-slate-800 truncate">{chat.name}</h3>
                        <span className="text-xs text-slate-400 whitespace-nowrap ml-2">{chat.time}</span>
                      </div>
                      <p className="text-xs font-medium text-brand-blue truncate mb-1">{chat.property}</p>
                      <p className={`text-sm truncate ${chat.unread ? 'font-bold text-slate-800' : 'text-slate-500'}`}>
                        {chat.lastMessage}
                      </p>
                    </div>
                    {chat.unread > 0 && (
                      <div className="w-5 h-5 bg-brand-gold text-brand-blue text-xs font-bold rounded-full flex items-center justify-center shrink-0">
                        {chat.unread}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Chat Window */}
          <div className="hidden md:flex flex-col w-2/3 h-full bg-white">
            {/* Chat Header */}
            <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white">
              <div className="flex items-center gap-3">
                <img src={activeConversation.avatar} alt={activeConversation.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                <div>
                  <h2 className="font-bold text-slate-800">{activeConversation.name}</h2>
                  <p className="text-xs text-brand-blue font-medium">{activeConversation.property}</p>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-600 transition p-2">
                <MoreVertical size={20} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50">
              <div className="text-center mb-6">
                <span className="text-xs font-medium text-slate-400 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                  Today
                </span>
              </div>
              
              {chatMessages.map(msg => (
                <div key={msg.id} className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] rounded-2xl px-5 py-3 shadow-sm ${
                    msg.sender === 'me' 
                      ? 'bg-brand-blue text-white rounded-tr-sm' 
                      : 'bg-white border border-slate-100 text-slate-700 rounded-tl-sm'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <span className={`text-[10px] mt-1 block ${msg.sender === 'me' ? 'text-blue-200 text-right' : 'text-slate-400'}`}>
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-slate-200 bg-white">
              <form onSubmit={handleSendMessage} className="flex gap-2 items-end">
                <button type="button" className="p-3 text-slate-400 hover:text-brand-blue transition rounded-full hover:bg-blue-50">
                  <ImageIcon size={20} />
                </button>
                <div className="flex-1 bg-slate-100 rounded-2xl border border-slate-200 overflow-hidden text-sm">
                  <textarea 
                    placeholder="Type a message..." 
                    className="w-full bg-transparent p-3 max-h-32 focus:outline-none resize-none"
                    rows="1"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage(e);
                      }
                    }}
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  disabled={!newMessage.trim()}
                  className="p-3 bg-brand-gold text-brand-blue rounded-full hover:bg-yellow-400 transition shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Messages;

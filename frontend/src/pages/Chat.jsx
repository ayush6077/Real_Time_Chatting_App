import { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { SocketContext } from '../context/SocketContext';
import { LogOut, Send, MessageSquare } from 'lucide-react';

const Chat = () => {
  const { user, logout, api } = useContext(AuthContext);
  const { socket, onlineUsers } = useContext(SocketContext);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get(`/users?currentUserId=${user.id}`);
        setUsers(res.data);
      } catch (err) {
        console.error('Error fetching users:', err);
      }
    };
    fetchUsers();
  }, [user.id]);

  useEffect(() => {
    if (selectedUser) {
      const fetchMessages = async () => {
        try {
          const res = await api.get(`/messages/${user.id}/${selectedUser._id}`);
          setMessages(res.data);
        } catch (err) {
          console.error('Error fetching messages:', err);
        }
      };
      fetchMessages();
    }
  }, [selectedUser, user.id]);

  useEffect(() => {
    if (socket) {
      const handleReceiveMsg = (data) => {
        if (
          selectedUser &&
          (data.sender === selectedUser._id || data.receiver === selectedUser._id)
        ) {
          setMessages((prev) => [...prev, data]);
        }
      };
      socket.on('receive_message', handleReceiveMsg);
      return () => {
        socket.off('receive_message', handleReceiveMsg);
      };
    }
  }, [socket, selectedUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedUser) return;

    const messageData = {
      sender: user.id,
      receiver: selectedUser._id,
      text: newMessage,
    };

    try {
      // Save locally to display immediately/optimistically or let backend handle it? Let backend save it to be safe.
      const res = await api.post('/messages', messageData);
      
      // Emit via socket
      socket.emit('send_message', res.data);
      
      // Update local UI
      setMessages((prev) => [...prev, res.data]);
      setNewMessage('');
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  return (
    <div className="app-container glass-panel">
      {/* Sidebar Area */}
      <div className="sidebar">
        <div className="sidebar-brand">⚡ SwiftTalk</div>
        <div className="sidebar-header">
          <h2>Active Chats</h2>
          <button onClick={logout} title="Logout">
            <LogOut size={18} />
          </button>
        </div>
        
        <div className="user-list">
          {users.map((u) => (
            <div 
              key={u._id} 
              className={`user-item ${selectedUser?._id === u._id ? 'active' : ''}`}
              onClick={() => setSelectedUser(u)}
            >
              <div className="user-avatar">
                {u.profilePic ? (
                  <img src={`http://127.0.0.1:5000${u.profilePic}`} alt={u.username} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit'}} />
                ) : (
                  u.username.charAt(0).toUpperCase()
                )}
                <div className={`status-dot ${onlineUsers.has(u._id) ? 'status-online' : 'status-offline'}`}></div>
              </div>
              <div className="user-info">
                <div className="user-name">{u.username}</div>
              </div>
            </div>
          ))}
          {users.length === 0 && (
            <div style={{color: 'var(--text-secondary)', textAlign: 'center', marginTop: '20px'}}>
              No other users yet.
            </div>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="chat-area">
        {!selectedUser ? (
          <div className="empty-chat">
            <div className="empty-icon">
              <MessageSquare size={40} />
            </div>
            <h2>Swift, secure messaging.</h2>
            <p style={{ marginTop: '10px', color: 'var(--text-secondary)' }}>Select a user to start a conversation.</p>
          </div>
        ) : (
          <>
            <div className="chat-header">
              <div className="user-avatar" style={{marginRight: '12px', width: '36px', height: '36px', fontSize: '1rem', flexShrink: 0}}>
                {selectedUser.profilePic ? (
                  <img src={`http://127.0.0.1:5000${selectedUser.profilePic}`} alt={selectedUser.username} style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit'}} />
                ) : (
                  selectedUser.username.charAt(0).toUpperCase()
                )}
              </div>
              <div className="user-info">
                <span className="user-name" style={{fontSize: '1.2rem'}}>{selectedUser.username}</span>
              </div>
            </div>

            <div className="chat-messages">
              {messages.map((m, index) => {
                const isSent = m.sender === user.id;
                const senderProfilePic = isSent ? user.profilePic : selectedUser.profilePic;
                return (
                  <div key={m._id || index} style={{ display: 'flex', flexDirection: isSent ? 'row-reverse' : 'row', alignItems: 'flex-end', gap: '8px', alignSelf: isSent ? 'flex-end' : 'flex-start', maxWidth: '80%' }}>
                    <div className="user-avatar" style={{ width: '28px', height: '28px', fontSize: '0.8rem', margin: '0', flexShrink: 0, boxShadow: 'none' }}>
                      {senderProfilePic ? (
                        <img src={`http://127.0.0.1:5000${senderProfilePic}`} alt="avatar" style={{width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'inherit'}} />
                      ) : (
                        (isSent ? user.username : selectedUser.username).charAt(0).toUpperCase()
                      )}
                    </div>
                    <div className={`message-bubble ${isSent ? 'message-sent' : 'message-received'}`} style={{ maxWidth: '100%', alignSelf: 'auto' }}>
                      <div>{m.text}</div>
                      <span className="message-time">
                        {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
              <form className="chat-form" onSubmit={handleSendMessage}>
                <input 
                  type="text" 
                  value={newMessage} 
                  onChange={(e) => setNewMessage(e.target.value)} 
                  placeholder="Type a message..." 
                />
                <button type="submit" disabled={!newMessage.trim()}>
                  <Send size={20} style={{ marginLeft: '-2px', marginTop: '2px' }} />
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Chat;

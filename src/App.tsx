import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MainChat } from './components/MainChat';

export default function App() {
  const [chatKey, setChatKey] = useState(0);

  const handleNewChat = () => {
    // Resetting chat key to unmount and remount MainChat, clearing its state
    setChatKey(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <Sidebar onNewChat={handleNewChat} />
      <MainChat key={chatKey} />
    </div>
  );
}

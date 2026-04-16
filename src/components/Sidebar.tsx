import { MessageSquarePlus, MessageSquare, Settings } from 'lucide-react';

interface SidebarProps {
    onNewChat: () => void;
}

export function Sidebar({ onNewChat }: SidebarProps) {
    // Mock history
    const history = [
        "How to reset password",
        "VPN connection issues",
        "Requesting new software",
        "Blue screen of death troubleshooting",
        "Setting up email on mobile",
        "Printer is offline",
    ];

    return (
        <div className="sidebar">
            <button className="new-chat-btn" onClick={onNewChat}>
                <MessageSquarePlus size={20} />
                New Chat
            </button>

            <div className="history-list text-sm">
                <div style={{ padding: '0.5rem 0.75rem', color: 'var(--text-secondary)', fontSize: '0.75rem', fontWeight: 600 }}>
                    Recent
                </div>
                {history.map((title, i) => (
                    <a key={i} href="#" className="history-item" onClick={(e) => e.preventDefault()}>
                        <MessageSquare size={16} className="text-muted" />
                        {title}
                    </a>
                ))}
            </div>

            <div className="sidebar-footer">
                <div className="user-profile">
                    <div className="avatar">JD</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontWeight: 500, fontSize: '0.875rem' }}>John Doe</div>
                        <div className="text-muted text-xs">Premium User</div>
                    </div>
                    <button className="icon-btn" title="Settings">
                        <Settings size={18} />
                    </button>
                </div>
            </div>
        </div>
    );
}

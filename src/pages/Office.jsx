import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../i18n';
import BoardRoom from '../components/BoardRoom';
import { MANAGERS } from '../lib/board';

// Separate administration page for Easy Medical Services.
// Owner: Dr Qusay. Rooms: board, managers, routines, memory,
// minutes, apps, more — arranged inside BoardRoom tabs.
export default function Office() {
  const { L } = useLang();
  const [tab, setTab] = useState('board');
  return (
    <div className="space-y-4 p-4">
      <header className="card p-5" style={{ background: 'linear-gradient(135deg,#0f766e,#134e4a)', color: '#fff' }}>
        <p className="text-xs font-bold opacity-80">{L('Administration', 'صفحة الإدارة')}</p>
        <h1 className="mt-1 text-2xl font-extrabold">🏢 Easy Medical Services</h1>
        <p className="mt-1 text-sm opacity-90">
          {L('Owner and general manager: Dr Qusay', 'المالك والمدير العام: د. قصي')}
          {' · '}{L('Operations: Musa', 'مدير العمليات: موسى')}
        </p>
        <div className="mt-3 flex flex-wrap gap-1">
          {MANAGERS.map(m => (
            <span key={m.id} className="rounded-full bg-white/15 px-2 py-1 text-xs font-bold">{m.emoji} {m.ar}</span>
          ))}
        </div>
      </header>

      <nav className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
        {[
          ['board', '🏛️', L('Board room', 'غرفة المجلس')],
          ['chat', '👥', L('Managers', 'مكاتب المديرين')],
          ['routines', '🔁', L('Routines', 'الروتين')],
          ['memory', '🧠', L('Memory', 'الذاكرة')],
          ['minutes', '📝', L('Minutes', 'المحاضر')],
          ['more', '⚖️', L('Decisions', 'القرارات')],
        ].map(([id, icon, label]) => (
          <button key={id} onClick={() => setTab(id)}
            className="card p-3" style={tab === id ? { outline: '2px solid #0f766e' } : undefined}>
            <div className="text-xl">{icon}</div>
            <div className="mt-1">{label}</div>
          </button>
        ))}
      </nav>

      <div className="grid grid-cols-2 gap-2">
        <Link to="/office/chat" className="btn-primary text-center">💬 {L('Board chat', 'محادثة المجلس')}</Link>
        <Link to="/office/meet" className="btn-primary text-center">📹 {L('Board meeting', 'اجتماع المجلس')}</Link>
        <Link to="/office/managers" className="btn-ghost text-center">👥 {L('Manage managers', 'إدارة المديرين')}</Link>
        <Link to="/office/board" className="btn-primary text-center">👑 {L('Board of directors', 'اجتماع مجلس الإدارة')}</Link>
      </div>
      <BoardRoom alwaysOpen tab={tab} onTabChange={setTab} />

      <Link to="/" className="btn-ghost block text-center">{L('Back to The Disciplined', 'رجوع إلى The Disciplined')}</Link>
    </div>
  );
}

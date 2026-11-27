export function ConditionalRendering() {
  const isLoggedIn = true;
  const isOnline = false;
  const unreadMessages = 4;

  return (
    <div className="card">
      <h3>🔔 Status Dashboard (Conditional Rendering)</h3>

      <p>
        Account Status: {isLoggedIn ? <strong>Logged In</strong> : <em>Guest User</em>}
      </p>

      {unreadMessages > 0 && (
        <p className="badge">
          You have {unreadMessages} unread notification{unreadMessages > 1 ? 's' : ''}!
        </p>
      )}

      <p>
        Connection: <span className={isOnline ? 'online' : 'offline'}>
          {isOnline ? '● Online' : '○ Offline'}
        </span>
      </p>
    </div>
  );
}

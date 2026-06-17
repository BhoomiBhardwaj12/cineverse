import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { Terminal, Database, Cpu, Layers, Bell, Trash2, Clock, ChevronRight, Activity, Server } from 'lucide-react';

export default function VisualizerPanel() {
  const {
    architectureLogs,
    redisLocks,
    rabbitMQQueue,
    processedNotifications,
    bookings,
    currentUser,
    movies,
    activeNotification,
    setActiveNotification
  } = useContext(AppContext);

  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('logs'); // logs, dbs, architecture, queue
  const [dbTab, setDbTab] = useState('redis'); // redis, postgres, mongodb
  const [expandedLog, setExpandedLog] = useState(null);
  const [hasNewLog, setHasNewLog] = useState(false);

  // Blink indicator on new logs
  useEffect(() => {
    if (architectureLogs.length > 0) {
      setHasNewLog(true);
      const t = setTimeout(() => setHasNewLog(false), 1000);
      return () => clearTimeout(t);
    }
  }, [architectureLogs]);

  // Handle active notification toast auto-dismiss
  useEffect(() => {
    if (activeNotification) {
      const t = setTimeout(() => {
        setActiveNotification(null);
      }, 6000);
      return () => clearTimeout(t);
    }
  }, [activeNotification, setActiveNotification]);

  const getServiceColor = (service) => {
    switch (service) {
      case 'GATEWAY': return '#bb86fc';
      case 'DISCOVERY': return '#03dac6';
      case 'AUTH_SERVICE': return '#3700b3';
      case 'MOVIE_CATALOG_SERVICE': return '#2e8bc0';
      case 'SHOW_SERVICE': return '#a1e06d';
      case 'BOOKING_SERVICE': return '#ff9800';
      case 'PAYMENT_SERVICE': return '#4caf50';
      case 'NOTIFICATION_SERVICE': return '#f84464';
      case 'REDIS': return '#d32f2f';
      case 'POSTGRES': return '#0288d1';
      case 'MONGODB': return '#388e3c';
      case 'RABBITMQ': return '#e65100';
      default: return '#cfd8dc';
    }
  };

  const getLocksCount = () => Object.keys(redisLocks).length;

  return (
    <>
      {/* Toast Notification (Simulating Client Push App) */}
      {activeNotification && (
        <div className="notification-toast fade-in">
          <div className="toast-header">
            <Bell size={16} className="toast-bell" />
            <span className="toast-title">Notification Service: {activeNotification.type}</span>
            <button className="toast-close" onClick={() => setActiveNotification(null)}>&times;</button>
          </div>
          <div className="toast-body">
            <p className="toast-recipient">To: {activeNotification.recipient}</p>
            <p className="toast-msg">"{activeNotification.message}"</p>
          </div>
          <div className="toast-footer">
            <Clock size={12} />
            <span>Simulated SMS/Email Gateway Dispatch</span>
          </div>
        </div>
      )}

      {/* Floating System Visualizer Button */}
      <button 
        className={`floating-visualizer-btn ${hasNewLog ? 'pulse-glow' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <Activity size={20} />
        <span>Dev Console</span>
        {getLocksCount() > 0 && <span className="locks-badge">{getLocksCount()}</span>}
      </button>

      {/* Sidebar Visualizer Drawer */}
      <div className={`visualizer-drawer ${isOpen ? 'open' : ''}`}>
        <div className="visualizer-header">
          <div className="visualizer-header-title">
            <Server size={18} className="icon-pulse" />
            <h2>System Design Visualizer</h2>
          </div>
          <button className="close-drawer-btn" onClick={() => setIsOpen(false)}>&times;</button>
        </div>

        {/* Console Menu Tabs */}
        <div className="visualizer-tabs">
          <button 
            className={`vis-tab ${activeTab === 'logs' ? 'active' : ''}`}
            onClick={() => setActiveTab('logs')}
          >
            <Terminal size={14} />
            <span>API Logs</span>
          </button>
          <button 
            className={`vis-tab ${activeTab === 'dbs' ? 'active' : ''}`}
            onClick={() => setActiveTab('dbs')}
          >
            <Database size={14} />
            <span>Data Stores</span>
          </button>
          <button 
            className={`vis-tab ${activeTab === 'queue' ? 'active' : ''}`}
            onClick={() => setActiveTab('queue')}
          >
            <Cpu size={14} />
            <span>RabbitMQ ({rabbitMQQueue.length})</span>
          </button>
          <button 
            className={`vis-tab ${activeTab === 'architecture' ? 'active' : ''}`}
            onClick={() => setActiveTab('architecture')}
          >
            <Layers size={14} />
            <span>Flow Map</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="visualizer-content">
          
          {/* TAB 1: LIVE API LOGS */}
          {activeTab === 'logs' && (
            <div className="logs-tab-content">
              <div className="tab-info">
                Logs generated in real-time as you interact with the UI. Click a log to inspect JSON payload.
              </div>
              <div className="logs-stream">
                {architectureLogs.length === 0 ? (
                  <div className="no-logs">No transaction logs available. Interact with the website to populate.</div>
                ) : (
                  architectureLogs.map((log) => (
                    <div 
                      key={log.id} 
                      className={`log-item ${expandedLog === log.id ? 'expanded' : ''}`}
                      onClick={() => setExpandedLog(expandedLog === log.id ? null : log.id)}
                    >
                      <div className="log-summary">
                        <span className="log-time">{log.timestamp}</span>
                        <span 
                          className="log-service-badge" 
                          style={{ backgroundColor: `${getServiceColor(log.service)}33`, color: getServiceColor(log.service), border: `1px solid ${getServiceColor(log.service)}66` }}
                        >
                          {log.service}
                        </span>
                        <span className="log-message">{log.message}</span>
                        <ChevronRight size={14} className="log-chevron" />
                      </div>
                      {expandedLog === log.id && (
                        <pre className="log-details">
                          <code>{log.details}</code>
                        </pre>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 2: DATA STORES */}
          {activeTab === 'dbs' && (
            <div className="dbs-tab-content">
              <div className="db-selectors">
                <button 
                  className={`db-select-btn redis ${dbTab === 'redis' ? 'active' : ''}`}
                  onClick={() => setDbTab('redis')}
                >
                  Redis (Seat Lock Cache)
                </button>
                <button 
                  className={`db-select-btn postgres ${dbTab === 'postgres' ? 'active' : ''}`}
                  onClick={() => setDbTab('postgres')}
                >
                  PostgreSQL (Relational)
                </button>
                <button 
                  className={`db-select-btn mongodb ${dbTab === 'mongodb' ? 'active' : ''}`}
                  onClick={() => setDbTab('mongodb')}
                >
                  MongoDB (Document Store)
                </button>
              </div>

              {/* REDIS LOGIC VIEW */}
              {dbTab === 'redis' && (
                <div className="db-viewer animate-fade">
                  <div className="db-info-header">
                    <h4>InMemory Key-Value Store (Seat locking with TTL)</h4>
                    <p>Prevents double booking. Locked seats automatically expire after 300 seconds.</p>
                  </div>
                  {getLocksCount() === 0 ? (
                    <div className="empty-db">Redis cache is currently empty. No active seat locks. Select seats to see keys.</div>
                  ) : (
                    <table className="db-table">
                      <thead>
                        <tr>
                          <th>Redis Key</th>
                          <th>Value</th>
                          <th>TTL (Remaining)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(redisLocks).map(([key, expiry]) => {
                          const secondsLeft = Math.max(0, Math.round((expiry - Date.now()) / 1000));
                          return (
                            <tr key={key} className={secondsLeft < 30 ? 'expiring-soon' : ''}>
                              <td className="redis-key">lock::{key}</td>
                              <td className="redis-val">RESERVED</td>
                              <td className="redis-ttl">{secondsLeft}s</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* POSTGRES VIEW */}
              {dbTab === 'postgres' && (
                <div className="db-viewer animate-fade">
                  <div className="db-info-header">
                    <h4>PostgreSQL Relational DB</h4>
                    <p>Stores highly critical transactional data like user accounts and confirmed bookings.</p>
                  </div>
                  
                  <h5 className="table-title">Table: bookings</h5>
                  {bookings.length === 0 ? (
                    <div className="empty-db">No entries in `bookings` table. Complete a ticket booking to write records.</div>
                  ) : (
                    <table className="db-table minified">
                      <thead>
                        <tr>
                          <th>booking_id</th>
                          <th>user_id</th>
                          <th>show_id</th>
                          <th>seats</th>
                          <th>total_price</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((b) => (
                          <tr key={b.id}>
                            <td>{b.id}</td>
                            <td>{b.userEmail}</td>
                            <td>{b.showId}</td>
                            <td>{b.seats.join(',')}</td>
                            <td>₹{b.amount}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  <h5 className="table-title mt-4">Table: users</h5>
                  {currentUser ? (
                    <table className="db-table minified">
                      <thead>
                        <tr>
                          <th>email (PK)</th>
                          <th>full_name</th>
                          <th>jwt_token_hash</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>{currentUser.email}</td>
                          <td>{currentUser.name}</td>
                          <td className="code-text">{currentUser.token.substring(0, 15)}...</td>
                        </tr>
                      </tbody>
                    </table>
                  ) : (
                    <div className="empty-db">No registered users in session. Sign in from Navbar.</div>
                  )}
                </div>
              )}

              {/* MONGODB VIEW */}
              {dbTab === 'mongodb' && (
                <div className="db-viewer animate-fade">
                  <div className="db-info-header">
                    <h4>MongoDB Document Store</h4>
                    <p>Ideal for rich, semi-structured catalog data like movies details, cast collections, and reviews.</p>
                  </div>
                  <h5 className="table-title">Collection: movies</h5>
                  <div className="mongo-json-view">
                    {movies.map((m) => (
                      <div key={m.id} className="mongo-doc">
                        <span className="mongo-doc-id">"_id": "{m.id}"</span>
                        <pre>
                          {JSON.stringify({
                            title: m.title,
                            genre: m.genre.split(' / '),
                            rating: parseFloat(m.rating),
                            languages: m.language.split(', '),
                            formats: m.format.split(', '),
                            cast_count: m.cast.length
                          }, null, 2)}
                        </pre>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: RABBITMQ QUEUE */}
          {activeTab === 'queue' && (
            <div className="queue-tab-content">
              <div className="tab-info">
                <strong>Asynchronous Notification Worker:</strong>
                <p>When a booking succeeds, an event is published to RabbitMQ. The Notification Service consumes it asynchronously to send emails/SMS.</p>
              </div>

              <div className="queue-visualization">
                <div className="queue-box">
                  <h4>RabbitMQ Queue: <code>booking.notifications</code></h4>
                  <div className="queue-items-flow">
                    {rabbitMQQueue.length === 0 ? (
                      <div className="queue-empty-label">Queue is empty (Idle)</div>
                    ) : (
                      rabbitMQQueue.map((msg, idx) => (
                        <div key={msg.id} className="queue-card fade-in">
                          <div className="queue-card-index">#{idx + 1}</div>
                          <div className="queue-card-meta">
                            <span className="routing-key">{msg.routingKey}</span>
                            <span className="msg-type">{msg.type}</span>
                          </div>
                          <div className="queue-card-body">"{msg.body.text.substring(0, 50)}..."</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="arrow-down-flow">
                  <ChevronRight size={20} className="arrow-icon-rotate" />
                  <span>Notification Service Consumer (Poll Delay: 3s)</span>
                </div>

                <div className="sent-notifications-box">
                  <h4>Dispatched Notifications (Outbox)</h4>
                  {processedNotifications.length === 0 ? (
                    <div className="empty-db">No notifications dispatched in this session yet.</div>
                  ) : (
                    <div className="notification-list">
                      {processedNotifications.map((notif) => (
                        <div key={notif.id} className="notif-outbox-item">
                          <div className="notif-outbox-header">
                            <span className="notif-outbox-type">{notif.type}</span>
                            <span className="notif-outbox-time">{notif.timestamp}</span>
                          </div>
                          <p className="notif-outbox-to">To: {notif.recipient}</p>
                          <p className="notif-outbox-msg">"{notif.message}"</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: ARCHITECTURE FLOW MAP */}
          {activeTab === 'architecture' && (
            <div className="architecture-tab-content">
              <div className="tab-info">
                Visualizing data flows matching your provided Architecture diagram.
              </div>
              
              <div className="ascii-architecture">
                <div className="arch-node client">
                  <h4>CLIENTS</h4>
                  <p>Web Browser React App</p>
                </div>
                
                <div className="arch-line">
                  <span>HTTPS (Request)</span>
                  <div className="arrow">⬇</div>
                </div>

                <div className="arch-node gateway">
                  <h4>API GATEWAY (Spring Cloud Gateway)</h4>
                  <p>Route Mgmt | JWT Auth | Rate Limiting</p>
                </div>

                <div className="arch-split">
                  <div className="split-branch">
                    <div className="arrow-left-down">↙</div>
                    <div className="arch-node service">
                      <h4>CATALOG SERVICE</h4>
                      <p>MongoDB (Movies)</p>
                    </div>
                  </div>
                  
                  <div className="split-branch">
                    <div className="arrow-down">⬇</div>
                    <div className="arch-node service highlight">
                      <h4>BOOKING SERVICE</h4>
                      <p>PostgreSQL | Redis Lock</p>
                    </div>
                  </div>

                  <div className="split-branch">
                    <div className="arrow-right-down">↘</div>
                    <div className="arch-node service">
                      <h4>PAYMENT SERVICE</h4>
                      <p>Stripe/UPI | PostgreSQL</p>
                    </div>
                  </div>
                </div>

                <div className="arch-connection-line">
                  <span>Async Broker</span>
                  <div className="arrow">⬇</div>
                </div>

                <div className="arch-node rabbitmq">
                  <h4>RABBITMQ MESSAGE BROKER</h4>
                  <p>Queue: booking.notifications</p>
                </div>

                <div className="arch-connection-line">
                  <span>Consumer Event</span>
                  <div className="arrow">⬇</div>
                </div>

                <div className="arch-node notification">
                  <h4>NOTIFICATION SERVICE</h4>
                  <p>Dispatches Push / SMS / Email</p>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}

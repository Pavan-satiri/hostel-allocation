import React from 'react';

export default function Home() {
  const endpoints = [
    { method: 'GET', path: '/api/health', desc: 'System health check' },
    { method: 'POST', path: '/api/auth/login', desc: 'JWT Authentication (student, warden, admin)' },
    { method: 'GET', path: '/api/auth/me', desc: 'Current user profile' },
    { method: 'GET', path: '/api/hostels', desc: 'Hostels inventory & room breakdowns' },
    { method: 'GET', path: '/api/rooms', desc: 'Room list & live bed availability' },
    { method: 'GET', path: '/api/students', desc: 'Student registry' },
    { method: 'GET / POST', path: '/api/applications', desc: 'Capture applications & student preferences' },
    { method: 'POST', path: '/api/allocations/generate-draft', desc: 'Automated allocation engine with constraints' },
    { method: 'POST', path: '/api/allocations/publish', desc: 'Warden review & publication' },
    { method: 'GET / POST', path: '/api/roommates/matches', desc: 'Roommate compatibility matching' },
    { method: 'GET / POST', path: '/api/leaves', desc: 'Student leave slip management' },
    { method: 'GET / POST', path: '/api/complaints', desc: 'Maintenance complaint management' },
    { method: 'GET', path: '/api/announcements', desc: 'Hostel circulars & announcements' },
    { method: 'GET', path: '/api/audit', desc: 'Auditable decision logs' }
  ];

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', maxWidth: '900px', margin: '40px auto', padding: '0 20px', color: '#0f172a' }}>
      <header style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '24px', marginBottom: '32px' }}>
        <div style={{ display: 'inline-block', background: '#0d9488', color: '#fff', padding: '4px 12px', borderRadius: '16px', fontSize: '13px', fontWeight: 'bold', marginBottom: '8px' }}>
          Next.js 14 API Backend
        </div>
        <h1 style={{ fontSize: '28px', margin: '8px 0', color: '#0b1d3a' }}>Hostel Inventory & Allocation REST API</h1>
        <p style={{ color: '#64748b', margin: 0 }}>
          Fully digitized backend built with Next.js API Routes, JWT security, and file-backed database.
        </p>
      </header>

      <section style={{ marginBottom: '32px', background: '#f8fafc', padding: '20px', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
        <h2 style={{ fontSize: '18px', marginTop: 0, color: '#0f766e' }}>System Status: 🟢 Online (Port 5000)</h2>
        <p style={{ fontSize: '14px', color: '#334155', margin: '4px 0 16px 0' }}>
          Connect your frontend to <code style={{ background: '#e2e8f0', padding: '2px 6px', borderRadius: '4px' }}>http://localhost:5000/api</code>
        </p>
        <div style={{ display: 'flex', gap: '12px' }}>
          <a
            href="/api/health"
            target="_blank"
            rel="noreferrer"
            style={{ display: 'inline-block', background: '#0d9488', color: '#fff', textDecoration: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '14px', fontWeight: 'bold' }}
          >
            Check /api/health
          </a>
          <a
            href="/api/hostels"
            target="_blank"
            rel="noreferrer"
            style={{ display: 'inline-block', background: '#334155', color: '#fff', textDecoration: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '14px', fontWeight: 'bold' }}
          >
            Browse /api/hostels
          </a>
        </div>
      </section>

      <section>
        <h2 style={{ fontSize: '20px', marginBottom: '16px', color: '#0b1d3a' }}>Available REST API Routes</h2>
        <div style={{ display: 'grid', gap: '10px' }}>
          {endpoints.map((ep, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', background: '#fff', border: '1px solid #e2e8f0', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '11px', fontWeight: 'bold', padding: '3px 8px', borderRadius: '4px', background: ep.method.includes('POST') ? '#fef3c7' : '#e0f2fe', color: ep.method.includes('POST') ? '#92400e' : '#0369a1' }}>
                  {ep.method}
                </span>
                <code style={{ fontSize: '14px', color: '#0f172a', fontWeight: '600' }}>{ep.path}</code>
              </div>
              <span style={{ fontSize: '13px', color: '#64748b' }}>{ep.desc}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

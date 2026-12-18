import React from 'react';
import { Shield, Terminal, Wifi, Moon, Sparkles, Layers } from 'lucide-react';

export default function ProjectMockup({ type, title, large = false }) {
  return (
    <div className={`proj-mockup proj-mockup-${type} ${large ? 'proj-mockup-lg' : ''}`}>
      <div className="pm-window-bar">
        <div className="pm-dots">
          <span className="pm-dot red" />
          <span className="pm-dot yellow" />
          <span className="pm-dot green" />
        </div>
        <span className="pm-window-url">ras.dev/{type}</span>
      </div>

      {type === 'portfolio' && (
        <div className="pm-screen pm-screen-portfolio">
          <div className="pm-pill-nav" />
          <div className="pm-hero-split">
            <div className="pm-hero-copy">
              <span className="pm-badge-chip">3D + LIQUID GLASS</span>
              <h4>RAS Portfolio</h4>
              <p>Interactive Three.js Lanyard & Creative Gallery</p>
              <div className="pm-mini-btns">
                <span className="pm-btn-blue" />
                <span className="pm-btn-dark" />
              </div>
            </div>
            <div className="pm-id-card-mini">
              <div className="pm-lanyard-line" />
              <div className="pm-card-box">
                <Sparkles size={16} />
                <span>RAS</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {type === 'ramadhan' && (
        <div className="pm-screen pm-screen-ramadhan">
          <div className="pm-dash-head">
            <Moon size={18} className="pm-accent-amber" />
            <span>Ramadhan Activity Portal</span>
          </div>
          <div className="pm-stat-strip">
            <div className="pm-mini-tile">
              <small>Imsak</small>
              <strong>04:48</strong>
            </div>
            <div className="pm-mini-tile">
              <small>Maghrib</small>
              <strong>18:36</strong>
            </div>
            <div className="pm-mini-tile active">
              <small>Progress</small>
              <strong>92%</strong>
            </div>
          </div>
          <div className="pm-bars">
            <span style={{ width: '88%' }} />
            <span style={{ width: '74%' }} />
          </div>
        </div>
      )}

      {type === 'network' && (
        <div className="pm-screen pm-screen-network">
          <div className="pm-dash-head">
            <Wifi size={18} className="pm-accent-cyan" />
            <span>OSPF Multi-Area · Campus VLAN</span>
          </div>
          <div className="pm-topology">
            <div className="pm-node core">CORE-R1</div>
            <div className="pm-links-row">
              <div className="pm-node">VLAN 10 · IT</div>
              <div className="pm-node">VLAN 20 · LAB</div>
              <div className="pm-node">ACL FW</div>
            </div>
          </div>
        </div>
      )}

      {type === 'ctf' && (
        <div className="pm-screen pm-screen-ctf">
          <div className="pm-dash-head">
            <Shield size={18} className="pm-accent-purple" />
            <span>MINI CTF // CYBER ARENA</span>
          </div>
          <div className="pm-ctf-grid">
            <div className="pm-ctf-box">
              <Terminal size={14} />
              <span>Web Exploit</span>
              <em>250 pts</em>
            </div>
            <div className="pm-ctf-box">
              <Layers size={14} />
              <span>Crypto</span>
              <em>300 pts</em>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useRef } from 'react';
import {
  Send,
  Instagram,
  Github,
  Linkedin,
  ArrowUpRight,
  ImagePlus,
  Copy,
  Check,
  MessageSquareText,
  Mail,
  Trash2,
} from 'lucide-react';
import { PROFILE, INITIAL_COMMENTS } from '../data/portfolioData';

const STORAGE_KEY = 'biografi_ras_guestbook_v1';

function formatRelativeTime(timestamp) {
  const diffSec = Math.max(1, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return 'Baru saja';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} menit lalu`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} jam lalu`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay} hari lalu`;
}

function SocialBrandIcon({ id }) {
  if (id === 'instagram') return <Instagram size={20} />;
  if (id === 'github') return <Github size={20} />;
  return <Linkedin size={20} />;
}

export default function ContactSection() {
  // Contact Form State
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [contactStatus, setContactStatus] = useState('idle'); // idle | sending | sent | error
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Guestbook / Public Comments State
  const [comments, setComments] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_COMMENTS;
  });

  const [commentName, setCommentName] = useState('');
  const [commentMsg, setCommentMsg] = useState('');
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFileName, setAvatarFileName] = useState('');
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef(null);

  const handleCopyEmail = () => {
    navigator.clipboard
      .writeText(PROFILE.email)
      .then(() => {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2200);
      })
      .catch(() => {});
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactData.name.trim() || !contactData.email.trim() || !contactData.message.trim()) {
      return;
    }
    setContactStatus('sending');
    try {
      const res = await fetch(
        `https://formsubmit.co/ajax/${PROFILE.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: contactData.name,
            email: contactData.email,
            subject: `Pesan Portofolio dari ${contactData.name}`,
            message: contactData.message,
          }),
        }
      );
      if (res.ok) {
        setContactStatus('sent');
        setContactData({ name: '', email: '', message: '' });
        setTimeout(() => setContactStatus('idle'), 3500);
      } else {
        throw new Error('Request failed');
      }
    } catch {
      setContactStatus('error');
      setTimeout(() => setContactStatus('idle'), 3200);
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    setUploadError('');
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Ukuran file melebihi batas maksimal 5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      // Resize avatar neatly so localStorage stays lightweight & fast
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 128;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        setAvatarPreview(canvas.toDataURL('image/jpeg', 0.85));
        setAvatarFileName(file.name);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (!commentName.trim() || !commentMsg.trim()) return;

    const newEntry = {
      id: `c-${Date.now()}`,
      name: commentName.trim(),
      message: commentMsg.trim(),
      createdAt: Date.now(),
      avatar: avatarPreview || null,
      isCreator: false,
    };

    const updated = [newEntry, ...comments];
    setComments(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore quota error
    }

    setCommentName('');
    setCommentMsg('');
    setAvatarPreview(null);
    setAvatarFileName('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDeleteComment = (id) => {
    const updated = comments.filter((c) => c.id !== id);
    setComments(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="contact-header">
          <h2 className="portfolio-display-title">Contact</h2>
          <p className="portfolio-subtitle">
            Terbuka untuk kolaborasi proyek, freelance web & desain kreatif, atau
            sekadar menyapa di kolom komentar.
          </p>
        </div>

        {/* Asymmetric 2-Column Split matching reference video (~38% Left / ~62% Right) */}
        <div className="contact-asymmetric-grid">
          {/* LEFT COLUMN: Contact Form + FIND ME Social Cards */}
          <div className="contact-left-stack">
            <div className="glass-panel-card">
              <div className="card-head-inline">
                <Mail size={18} className="accent-blue-icon" />
                <h3>Hubungi Saya</h3>
              </div>

              <form onSubmit={handleContactSubmit} className="cyber-form">
                <div className="form-field">
                  <label htmlFor="contact-name">Nama</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Nama Anda"
                    value={contactData.name}
                    onChange={(e) =>
                      setContactData({ ...contactData, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="email@anda.com"
                    value={contactData.email}
                    onChange={(e) =>
                      setContactData({ ...contactData, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-msg">Pesan</label>
                  <textarea
                    id="contact-msg"
                    rows={4}
                    placeholder="Pesan Anda"
                    value={contactData.message}
                    onChange={(e) =>
                      setContactData({ ...contactData, message: e.target.value })
                    }
                    required
                  />
                </div>

                <button
                  type="submit"
                  className={`btn-submit-blue ${
                    contactStatus === 'sent' ? 'success' : ''
                  }`}
                  disabled={contactStatus === 'sending'}
                >
                  <Send size={15} />
                  <span>
                    {contactStatus === 'sending'
                      ? 'Mengirim...'
                      : contactStatus === 'sent'
                      ? 'Pesan Terkirim!'
                      : contactStatus === 'error'
                      ? 'Gagal, coba lagi'
                      : 'Kirim Pesan'}
                  </span>
                </button>
              </form>
            </div>

            {/* FIND ME Social Stack Card */}
            <div className="glass-panel-card find-me-panel">
              <span className="find-me-card-title">FIND ME</span>

              <div className="social-stack-list">
                {PROFILE.socials.map((soc) => (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noreferrer"
                    className="social-row-card"
                  >
                    <span
                      className="social-brand-badge"
                      style={{ background: soc.accent }}
                    >
                      <SocialBrandIcon id={soc.id} />
                    </span>
                    <div className="social-row-meta">
                      <strong>{soc.name}</strong>
                      <span>{soc.handle}</span>
                    </div>
                    <ArrowUpRight size={17} className="social-ext-arrow" />
                  </a>
                ))}

                <button
                  type="button"
                  className="social-row-card copy-email-row"
                  onClick={handleCopyEmail}
                >
                  <span
                    className="social-brand-badge"
                    style={{
                      background: 'linear-gradient(135deg, #2563eb, #38bdf8)',
                    }}
                  >
                    <Mail size={19} />
                  </span>
                  <div className="social-row-meta">
                    <strong>Email</strong>
                    <span>{PROFILE.email}</span>
                  </div>
                  {copiedEmail ? (
                    <Check size={17} className="copied-check" />
                  ) : (
                    <Copy size={16} className="social-ext-arrow" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive Public Guestbook / Comments Card */}
          <div className="glass-panel-card guestbook-card">
            <div className="card-head-inline">
              <MessageSquareText size={19} className="accent-blue-icon" />
              <h3>Komentar ({comments.length})</h3>
            </div>

            <form onSubmit={handleCommentSubmit} className="cyber-form">
              <div className="form-field">
                <label htmlFor="gb-name">Nama</label>
                <input
                  id="gb-name"
                  type="text"
                  placeholder="Masukkan nama Anda"
                  value={commentName}
                  onChange={(e) => setCommentName(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="gb-msg">Pesan</label>
                <textarea
                  id="gb-msg"
                  rows={3}
                  placeholder="Tulis komentar atau kesan Anda di sini..."
                  value={commentMsg}
                  onChange={(e) => setCommentMsg(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label>Foto Profil (opsional)</label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden-file-input"
                  id="gb-avatar-upload"
                />
                <label htmlFor="gb-avatar-upload" className="avatar-picker-btn">
                  {avatarPreview ? (
                    <img
                      src={avatarPreview}
                      alt="Preview"
                      className="avatar-mini-preview"
                    />
                  ) : (
                    <ImagePlus size={17} />
                  )}
                  <span>
                    {avatarFileName ? avatarFileName : 'Pilih Foto Profil'}
                  </span>
                </label>
                <small className="file-limit-hint">
                  {uploadError || 'Ukuran file maksimal 5 MB'}
                </small>
              </div>

              <button type="submit" className="btn-submit-blue">
                <Send size={15} />
                <span>Kirim Komentar</span>
              </button>
            </form>

            {/* Live Scrollable Comment Feed */}
            <div className="comments-feed">
              {comments.map((item) => {
                const initials = item.name
                  .split(' ')
                  .map((w) => w[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <article
                    key={item.id}
                    className={`comment-bubble-card ${
                      item.isCreator ? 'pinned-creator' : ''
                    }`}
                  >
                    <div className="comment-avatar">
                      {item.avatar ? (
                        <img src={item.avatar} alt={item.name} />
                      ) : (
                        <span>{initials}</span>
                      )}
                    </div>

                    <div className="comment-content">
                      <div className="comment-top-line">
                        <div className="comment-author-wrap">
                          <strong>{item.name}</strong>
                          {item.isCreator && (
                            <span className="creator-chip">Author</span>
                          )}
                        </div>
                        <div className="comment-right-meta">
                          <time>{formatRelativeTime(item.createdAt)}</time>
                          {!item.isCreator && (
                            <button
                              type="button"
                              className="comment-del-btn"
                              onClick={() => handleDeleteComment(item.id)}
                              aria-label="Hapus komentar"
                              title="Hapus komentar"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      </div>
                      <p>{item.message}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { NOTE_COLORS } from '../constants';
import '../styles/modal.css';

function NoteModal({ note, onSave, onClose }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('neutral');
  const [label, setLabel] = useState('');
  
  const contentRef = useRef(null);

  useEffect(() => {
    if (note) {
      setTitle(note.title || '');
      setContent(note.content || '');
      setColor(note.color || 'neutral');
      setLabel(note.label || '');
    }
    // Focus content on load
    if (contentRef.current) {
      contentRef.current.focus();
    }
  }, [note]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        handleSave();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [title, content, color, label]); // include deps needed for save

  const handleSave = () => {
    if (!content.trim() && !title.trim()) {
      onClose(); // Don't save empty notes
      return;
    }
    onSave({ title, content, color, label });
  };

  return (
    <div className="modal-overlay" onMouseDown={onClose}>
      <div 
        className="modal-content" 
        onMouseDown={e => e.stopPropagation()} 
      >
        <div className="modal-body" style={{ 
          backgroundColor: NOTE_COLORS[color].bg,
          borderColor: NOTE_COLORS[color].border
        }}>
          <input 
            type="text" 
            className="modal-title-input" 
            placeholder="Note title…" 
            value={title}
            onChange={e => setTitle(e.target.value)}
            style={{ color: NOTE_COLORS[color].text }}
          />
          <textarea 
            ref={contentRef}
            className="modal-content-textarea" 
            placeholder="Take a note…" 
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={5}
            style={{ color: NOTE_COLORS[color].text }}
          />
          
          <hr className="modal-divider" style={{ backgroundColor: NOTE_COLORS[color].border }} />

          <div className="color-picker">
            {Object.entries(NOTE_COLORS).map(([key, config]) => (
              <button
                key={key}
                className={`color-swatch ${color === key ? 'selected' : ''}`}
                style={{ backgroundColor: config.text }}
                onClick={() => setColor(key)}
                title={config.label}
                aria-label={`Select ${config.label} color`}
              />
            ))}
          </div>

          <input 
            type="text" 
            className="modal-label-input" 
            placeholder="Add label (e.g. Work, Health)" 
            value={label}
            onChange={e => setLabel(e.target.value)}
          />

          <div className="modal-actions">
            <button className="modal-btn cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button className="modal-btn save-btn" onClick={handleSave}>
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NoteModal;

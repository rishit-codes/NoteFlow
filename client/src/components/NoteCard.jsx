import React from 'react';
import { NOTE_COLORS } from '../constants';
import '../styles/notecard.css';

function NoteCard({ note, index, onEdit, onDelete, onPin, onArchive }) {
  const colorKey = note.color && NOTE_COLORS[note.color] ? note.color : 'neutral';
  const colorConfig = NOTE_COLORS[colorKey];

  const inlineStyles = {
    backgroundColor: colorConfig.bg,
    color: colorConfig.text,
    borderColor: colorConfig.border,
    animationDelay: `${index * 40}ms`
  };

  const handlePinClick = (e) => {
    e.stopPropagation();
    onPin(note);
  };

  const handleArchiveClick = (e) => {
    e.stopPropagation();
    onArchive(note);
  };

  const handleDeleteClick = (e) => {
    e.stopPropagation();
    onDelete(note._id);
  };

  return (
    <div 
      className="note-card" 
      style={inlineStyles}
      onClick={() => onEdit(note)}
    >
      <div className="card-header">
        {note.pinned && <span className="pin-badge">📌</span>}
        <h3 className="card-title" style={{ color: colorConfig.text }}>
          {note.title}
        </h3>
      </div>
      
      <div className="card-body">
        {note.content}
      </div>

      {note.label && (
        <div className="card-label">
          {note.label}
        </div>
      )}

      <div className="card-actions">
        <button 
          className="action-btn pin-btn" 
          title={note.pinned ? "Unpin note" : "Pin note"}
          onClick={handlePinClick}
        >
          {note.pinned ? "Unpin" : "Pin"}
        </button>
        <button 
          className="action-btn archive-btn" 
          title={note.archived ? "Unarchive note" : "Archive note"}
          onClick={handleArchiveClick}
        >
          {note.archived ? "Unarchive" : "Archive"}
        </button>
        <button 
          className="action-btn delete-btn" 
          title="Delete note"
          onClick={handleDeleteClick}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default NoteCard;

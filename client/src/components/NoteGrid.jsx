import React from 'react';
import NoteCard from './NoteCard';

function NoteGrid({ activeTab, notes, onEdit, onDelete, onPin, onArchive }) {
  // Filter based on active category
  let filteredNotes = notes;
  
  if (activeTab === 'pinned') {
    filteredNotes = notes.filter(n => n.pinned && !n.archived);
  } else if (activeTab === 'archived') {
    filteredNotes = notes.filter(n => n.archived);
  } else {
    // 'all' shows non-archived notes (pinned first via API sort)
    filteredNotes = notes.filter(n => !n.archived);
  }

  const pinnedNotes = filteredNotes.filter(n => n.pinned);
  const unpinnedNotes = filteredNotes.filter(n => !n.pinned);

  if (filteredNotes.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-text">
          {activeTab === 'archived' ? 'No archived notes.' : 'No notes yet. Start writing ✦'}
        </p>
      </div>
    );
  }

  return (
    <div className="note-grid-container">
      {pinnedNotes.length > 0 && (
        <section className="note-section">
          <h4 className="section-label">📌 Pinned</h4>
          <div className="note-grid">
            {pinnedNotes.map((note, index) => (
              <NoteCard 
                key={note._id} 
                note={note} 
                index={index}
                onEdit={onEdit} 
                onDelete={onDelete} 
                onPin={onPin} 
                onArchive={onArchive}
              />
            ))}
          </div>
        </section>
      )}

      {pinnedNotes.length > 0 && unpinnedNotes.length > 0 && (
        <hr className="section-divider" />
      )}

      {unpinnedNotes.length > 0 && (
        <section className="note-section">
          {pinnedNotes.length > 0 && <h4 className="section-label">All Notes</h4>}
          <div className="note-grid">
            {unpinnedNotes.map((note, index) => (
              <NoteCard 
                key={note._id} 
                note={note} 
                index={index}
                onEdit={onEdit} 
                onDelete={onDelete} 
                onPin={onPin} 
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default NoteGrid;

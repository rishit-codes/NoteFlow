import React, { useState, useEffect } from 'react';
import { useNotes } from './hooks/useNotes';
import Sidebar from './components/Sidebar';
import SearchBar from './components/SearchBar';
import NoteGrid from './components/NoteGrid';
import NoteModal from './components/NoteModal';

function App() {
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'pinned' | 'archived'
  const [searchQuery, setSearchQuery] = useState('');
  const [filterColor, setFilterColor] = useState('');
  const [modalState, setModalState] = useState(null); // null | 'new' | noteObject

  const {
    notes,
    loading,
    error,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleArchive
  } = useNotes();

  useEffect(() => {
    fetchNotes(searchQuery, filterColor);
  }, [fetchNotes, searchQuery, filterColor]);

  const handleCreateNew = () => {
    setModalState('new');
  };

  const handleEditNote = (note) => {
    setModalState(note);
  };

  const handleCloseModal = () => {
    setModalState(null);
  };

  const handleSaveModal = async (noteData) => {
    try {
      if (modalState === 'new') {
        await createNote(noteData);
      } else {
        await updateNote(modalState._id, noteData);
      }
      handleCloseModal();
    } catch (err) {
      console.error("Save failed:", err);
      // The error is already set in the hook and displayed in the main UI, 
      // but let's at least allow the user to try again or close manually.
      // We don't close the modal so they don't lose their work.
    }
  };

  return (
    <div className="layout">
      <Sidebar 
        activeTab={activeTab}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          setFilterColor(''); // Clear color filter when switching main categories
        }}
        currentFilter={filterColor} 
        onSelectColor={setFilterColor} 
      />
      <main className="main-content">
        <header className="topbar">
          <SearchBar onSearch={setSearchQuery} />
          <button className="new-note-btn" onClick={handleCreateNew}>
            ✦ New Note
          </button>
        </header>
        <section className="content-area">
          {error && <div className="error-toast">{error}</div>}
          {loading && !notes.length ? (
            <div className="loading-spinner">Loading...</div>
          ) : (
            <NoteGrid 
              activeTab={activeTab}
              notes={notes} 
              onEdit={handleEditNote} 
              onDelete={deleteNote} 
              onPin={togglePin} 
              onArchive={toggleArchive}
            />
          )}
        </section>
      </main>

      {modalState && (
        <NoteModal 
          note={modalState === 'new' ? null : modalState} 
          onSave={handleSaveModal} 
          onClose={handleCloseModal} 
        />
      )}
    </div>
  );
}

export default App;

import { useState, useCallback, useEffect } from 'react';

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchNotes = useCallback(async (query = '', colorFilter = '') => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (query) params.append('q', query);
      if (colorFilter) params.append('color', colorFilter);
      
      const res = await fetch(`/api/notes?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch notes');
      const data = await res.json();
      setNotes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createNote = async (data) => {
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to create note');
      await fetchNotes(); // Re-fetch all to maintain sort order natively
      return await res.json();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateNote = async (id, data) => {
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to update note');
      await fetchNotes();
      return await res.json();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteNote = async (id) => {
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete note');
      await fetchNotes();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const togglePin = async (note) => {
    await updateNote(note._id, { pinned: !note.pinned });
  };

  const toggleArchive = async (note) => {
    await updateNote(note._id, { archived: !note.archived, pinned: false }); // Unpin when archiving
  };

  return {
    notes,
    loading,
    error,
    fetchNotes,
    createNote,
    updateNote,
    deleteNote,
    togglePin,
    toggleArchive
  };
}

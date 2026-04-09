import { useState } from 'react';
import { Button } from './Button';
import { Plus, Trash2, StickyNote } from 'lucide-react';
import { formatDateRange } from '../../utils/dateHelpers';
import { motion, AnimatePresence } from 'motion/react';

export const NotesSection = ({ notes, onAddNote, onDeleteNote, currentRange, themeColor = '#3b82f6' }) => {
  const [newNote, setNewNote] = useState('');

  const handleAdd = () => {
    if (!newNote.trim()) return;
    onAddNote(newNote, currentRange);
    setNewNote('');
  };

  return (
    <div className="flex flex-col h-full bg-zinc-50/50 rounded-xl border border-zinc-100 p-6">
      <div className="flex items-center gap-2 mb-6">
        <StickyNote className="w-5 h-5 text-zinc-400" />
        <h3 className="text-sm font-semibold uppercase tracking-widest text-zinc-500">Memos</h3>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-6 pr-2 custom-scrollbar">
        <AnimatePresence initial={false}>
          {notes.length === 0 ? (
            <div className="text-center py-12 text-zinc-400 italic text-sm">
              No notes for this month.
            </div>
          ) : (
            notes.map((note) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group bg-white p-4 rounded-lg border border-zinc-200 shadow-sm hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start gap-2">
                  <div className="flex-1">
                    {note.date && (
                      <span className="text-[10px] font-bold uppercase tracking-tighter mb-1 block" style={{ color: themeColor }}>
                        {note.date}
                      </span>
                    )}
                    <p className="text-sm text-zinc-700 leading-relaxed">{note.content}</p>
                  </div>
                  <button
                    onClick={() => onDeleteNote(note.id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-zinc-400 hover:text-red-500 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <div className="space-y-3">
        {currentRange.start && (
          <div className="text-[10px] font-medium text-zinc-400 uppercase tracking-wider px-1">
            Adding note for: <span style={{ color: themeColor }}>{formatDateRange(currentRange.start, currentRange.end)}</span>
          </div>
        )}
        <div className="relative">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Write a memo..."
            className="w-full bg-white border border-zinc-200 rounded-lg p-3 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-zinc-200 resize-none h-24 transition-all"
          />
          <Button
            onClick={handleAdd}
            size="icon"
            className="absolute bottom-3 right-3 rounded-full w-8 h-8 text-white"
            style={{ backgroundColor: themeColor }}
            disabled={!newNote.trim()}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

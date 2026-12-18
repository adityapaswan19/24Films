import React, { useEffect, useState } from 'react';
import api from '../api/client';
import PosterCard from '../components/PosterCard';

export default function ListsPage({ customPosters = {} }) {
  const [lists, setLists] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const loadLists = () => api.get('/lists').then((res) => setLists(res.data));

  useEffect(() => {
    loadLists();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    await api.post('/lists', { title, description });
    setTitle('');
    setDescription('');
    loadLists();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <form
        onSubmit={handleCreate}
        className="bg-[#1F252B] p-5 rounded-lg border border-white/10 space-y-3"
      >
        <h2 className="text-xs font-bold uppercase tracking-wider text-white">
          Create a New Film List
        </h2>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="List title (e.g., Top 10 Neo-Noir Thrillers)"
          className="w-full bg-[#2C3440] text-white text-sm rounded px-3 py-2"
        />
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Short description..."
          className="w-full bg-[#2C3440] text-white text-sm rounded px-3 py-2"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded bg-[#00E054] text-[#14181C] font-bold text-xs uppercase"
        >
          Create List
        </button>
      </form>

      <div className="space-y-6">
        {lists.map((list) => (
          <div key={list.id} className="bg-[#1F252B] p-5 rounded-lg border border-white/5">
            <h3 className="text-lg font-bold text-white">{list.title}</h3>
            {list.description && <p className="text-xs text-[#9AB] mt-1">{list.description}</p>}
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mt-4">
              {list.items?.map((item) => (
                <PosterCard key={item.id} movie={item} customPosters={customPosters} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

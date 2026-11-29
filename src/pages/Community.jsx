import { useState } from 'react';
import { POSTS } from '../lib/seed.js';

export default function Community() {
  const [posts, setPosts] = useState(POSTS);
  const [text, setText] = useState('');
  const publish = () => {
    if (!text.trim()) return;
    setPosts([{ id: `p-${Date.now()}`, author: 'أنت', time: 'الآن', text, likes: 0, comments: 0 }, ...posts]);
    setText('');
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-black">المجتمع</h1>
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="شارك مع المجتمع..."
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2"
          rows={3}
        />
        <button onClick={publish} className="mt-2 rounded-xl bg-amber-400 px-5 py-2 font-bold text-slate-950">
          نشر
        </button>
      </div>
      {posts.map((post) => (
        <article key={post.id} className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
          <p className="font-bold">{post.author} <span className="text-xs font-normal text-slate-400">{post.time}</span></p>
          <p className="mt-2">{post.text}</p>
          <p className="mt-3 text-xs text-slate-400">
            {post.likes} إعجاب · {post.comments} تعليق
          </p>
        </article>
      ))}
    </div>
  );
}

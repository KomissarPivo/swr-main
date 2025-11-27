'use client';
import { useState, useEffect } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(res => res.json());

export default function SearchPosts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const { data, error, isLoading } = useSWR(
    debouncedSearch ? `https://jsonplaceholder.typicode.com/posts?q=${debouncedSearch}` : null,
    fetcher
  );

  return (
    <div>
      <h2>Поиск постов</h2>
      <input
        type="text"
        placeholder="Поиск..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
      {isLoading && <div>Поиск...</div>}
      {error && <div>Ошибка: {error.message}</div>}
      {data && (
        <div>
          {data.slice(0, 3).map(post => (
            <div key={post.id}>
              <h3>{post.title}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
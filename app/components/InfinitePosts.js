'use client';
import { useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(res => res.json());

export default function InfinitePosts() {
  const [page, setPage] = useState(1);
  const [allPosts, setAllPosts] = useState([]);
  
  const { data, error, isLoading } = useSWR(
    `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=5`,
    fetcher,
    {
      onSuccess: (newData) => {
        setAllPosts(prev => [...prev, ...newData]);
      }
    }
  );

  const loadMore = () => {
    setPage(prev => prev + 1);
  };

  if (error) return <div>Ошибка: {error.message}</div>;

  return (
    <div>
      <h2>Бесконечная лента</h2>
      {allPosts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
        </div>
      ))}
      <button onClick={loadMore} disabled={isLoading}>
        {isLoading ? 'Загрузка...' : 'Загрузить еще'}
      </button>
    </div>
  );
}
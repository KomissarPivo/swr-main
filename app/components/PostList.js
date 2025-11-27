'use client';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(res => res.json());

export default function PostList() {
  const { data, error, isLoading, mutate } = useSWR(
    'https://jsonplaceholder.typicode.com/posts?_limit=5',
    fetcher
  );

  const refreshPosts = () => {
    mutate();
  };

  const deletePost = async (postId) => {
    const optimisticData = data.filter(post => post.id !== postId);
    
    mutate(optimisticData, false);
    
    try {
      await fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`, {
        method: 'DELETE',
      });
      mutate();
    } catch (err) {
      mutate();
    }
  };

  if (isLoading) return <div>Загрузка постов...</div>;
  if (error) return <div>Ошибка: {error.message}</div>;

  return (
    <div>
      <h2>Список постов</h2>
      <button onClick={refreshPosts}>Обновить</button>
      {data?.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
          <button onClick={() => deletePost(post.id)}>Удалить</button>
        </div>
      ))}
    </div>
  );
}
'use client';
import { useState } from 'react';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then(res => res.json());

export default function UserProfile({ id }) {
  const [selectedUserId, setSelectedUserId] = useState(id);
  
  const { data: users, error: usersError } = useSWR(
    'https://jsonplaceholder.typicode.com/users',
    fetcher,
    { revalidateOnFocus: false }
  );

  const { data: userDetails, isLoading, error: userError } = useSWR(
    selectedUserId ? `https://jsonplaceholder.typicode.com/users/${selectedUserId}` : null,
    fetcher,
    { refreshInterval: 0 }
  );

  if (usersError) return <div>Ошибка загрузки пользователей</div>;
  if (userError) return <div>Ошибка загрузки пользователя</div>;
  if (isLoading) return <div>Загрузка пользователя...</div>;
  
  return (
    <div>
      <h2>Профиль пользователя</h2>
      
      <div>
        <h3>Выберите пользователя:</h3>
        {users?.map(user => (
          <button 
            key={user.id} 
            onClick={() => setSelectedUserId(user.id)}
            style={{ margin: '5px' }}
          >
            {user.name}
          </button>
        ))}
      </div>
      
      {userDetails && (
        <div>
          <p>Имя: {userDetails.name}</p>
          <p>Email: {userDetails.email}</p>
          <p>Телефон: {userDetails.phone}</p>
        </div>
      )}
    </div>
  );
}
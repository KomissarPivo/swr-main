'use client';
import { SWRConfig } from 'swr';
import UserProfile from './components/UserProfile';
import PostList from './components/PostList';
import InfinitePosts from './components/InfinitePosts';
import SearchPosts from './components/SearchPosts';

const fetcher = (url) => fetch(url).then(res => res.json());

export default function Home() {
  return (
    <SWRConfig value={{
      fetcher,
      revalidateOnFocus: false,
    }}>
      <div>
        <UserProfile id="1" />
        <PostList />
        <InfinitePosts />
        <SearchPosts />
      </div>
    </SWRConfig>
  );
}
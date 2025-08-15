// import { client } from '../lib/sanity';

import { createClient } from '@sanity/client';

export const client = createClient({
  projectId: 't1vqs3ec', // Replace with your Sanity project ID
  dataset: 'production',        // Replace with your dataset
  useCdn: true,                 // `false` if you want fresh data
  apiVersion: '2023-01-01',     // Use a UTC date string
});

type Post = {
  _id: string;
  title: string;
  content: string;
};

export async function getStaticProps() {
  const posts = await client.fetch(`*[_type == "post"]{_id, title, content}`);
  return {
    props: { posts },
    revalidate: 60, // Optional ISR
  };
}

export default function Home({ posts }: { posts: Post[] }) {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>Blog Posts</h1>
      {posts.map(post => (
        <div key={post._id}>
          <h2>{post.title}</h2>
          <p>{post.content}</p>
        </div>
      ))}
    </main>
  );
}

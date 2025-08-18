import fs from 'fs';
import path from 'path';
import Link from 'next/link';
import styles from "@/styles/Mytexts.module.css";

export default function Posts({ posts }) {
  return (
    <div className={styles.body}>
        <Link href="/" className={styles.home}>Anasayfa</Link>
      <h1>Yazılarım</h1>
      <ul>
        {posts.map((post) => (
          <li key={post}>
            

            <Link href={`/mytexts/${post.replace('.md', '')}`}>{post.replace('.md', '')}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function getStaticProps() {
  const postsDirectory = path.join(process.cwd(), 'posts');
  const files = fs.readdirSync(postsDirectory);
  const posts = files.filter((file) => file.endsWith('.md'));

  return {
    props: { posts },
  };
}
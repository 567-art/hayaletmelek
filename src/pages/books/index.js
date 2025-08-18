// pages/books/index.js
import fs from "fs";
import path from "path";
import styles from "@/styles/Books.module.css"

export async function getStaticProps() {
  const pdfsDir = path.join(process.cwd(), "public/pdfs");
  const files = fs.readdirSync(pdfsDir).filter(f => f.endsWith(".pdf"));

  return {
    props: {
      pdfs: files,
    },
  };
}

export default function BooksIndex({ pdfs }) {
  return (
    <div className={styles.body}>
      <h1>PDF Kitaplar</h1>
      <ul>
        {pdfs.map((file) => (
          <li key={file}>
            <a href={`/pdfs/${file}`} target="_blank" rel="noopener noreferrer">
              {file}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
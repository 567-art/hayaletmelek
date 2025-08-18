import fs from "fs";
import path from "path";
import { remark } from "remark";
import html from "remark-html";
import styles from "@/styles/Mytexts.module.css"
import Link from "next/link";

export async function getStaticProps({ params }) {
  const filePath = path.join(process.cwd(), "posts", `${params.slug}.md`);
  const fileContents = fs.readFileSync(filePath, "utf8");

  const processedContent = await remark().use(html).process(fileContents);
  const contentHtml = processedContent.toString();

  return {
    props: {
      contentHtml,
      slug: params.slug,
    },
  };
}

export async function getStaticPaths() {
  const postsDir = path.join(process.cwd(), "posts");
  const filenames = fs.readdirSync(postsDir);

  const paths = filenames.map((name) => ({
    params: { slug: name.replace(/\.md$/, "") },
  }));

  return {
    paths,
    fallback: false,
  };
}

export default function Post({ contentHtml, slug }) {
  return (
    <>
      <div className={styles.slug}>
        <h1>{slug}</h1>
        <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </div>
    </>
  );
}
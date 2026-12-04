import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./FolderPreview.module.css";

type FolderPreviewProps = {
  category: string;
  href: string;
  images: string[];
  name: string;
};

export function FolderPreview({
  category,
  href,
  images,
  name,
}: FolderPreviewProps) {
  const pages = images.slice(1, 4);

  return (
    <a
      href={href}
      className={styles.preview}
      aria-label={`Open the ${name} case study`}
    >
      <span className={styles.caption}>
        <span className={styles.category}>{category} / CASE STUDY</span>
        <span className={styles.hint}>
          Explore project <span aria-hidden="true">↗</span>
        </span>
      </span>
      <span className={styles.folder} aria-hidden="true">
        <span className={styles.back} />
        {pages.map((image, index) => (
          <span
            key={image}
            className={styles.page}
            style={{ "--page-index": index } as CSSProperties}
          >
            <Image
              src={image}
              alt=""
              fill
              loading="lazy"
              sizes="(min-width: 768px) 20vw, 36vw"
              className={styles.pageImage}
            />
          </span>
        ))}
        <span className={styles.front}>
          <span className={styles.folderName}>{name}</span>
          <span className={styles.folderAction}>OPEN CASE STUDY</span>
        </span>
        <span className={styles.flap} />
      </span>
      <span className={styles.shadow} aria-hidden="true" />
    </a>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { LinkData } from "./LinkCloud.types";
import styles from "./linkcloud.module.css";

type FloatingLinkProps = LinkData & {
  isCopy: boolean;
};

/** Keeps repeated links clickable while excluding copies from keyboard navigation. */
export const FloatingLink = ({ query, href, isCopy }: FloatingLinkProps) => (
  <Link
    className={styles.link}
    href={href}
    draggable={false}
    {...(isCopy && { tabIndex: -1 })}
  >
    <Image
      src="/icon.svg"
      alt=""
      width={20}
      height={20}
      draggable={false}
      className={styles.logo}
    />

    <span>{query}</span>
  </Link>
);

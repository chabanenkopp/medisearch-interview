"use client";

import { FloatingLink } from "./FloatingLink";
import { MAX_VISIBLE_LINKS } from "./LinkCloud.const";
import type { LinkData } from "./LinkCloud.types";
import { useLinkScroll } from "./hooks/useLinkScroll/useLinkScroll";
import styles from "./linkcloud.module.css";

type LinkCloudProps = {
  links: LinkData[];
};

/** Repeats the questions one group beyond the viewport so the track can wrap without a gap. */
export const LinkCloud = ({ links }: LinkCloudProps) => {
  const { trackRef, groupRef, handlers } = useLinkScroll(links.length > 0);

  if (!links.length) {
    return null;
  }

  const groupCount = Math.ceil(MAX_VISIBLE_LINKS / links.length) + 1;

  return (
    <section className={styles.linkCloud} aria-label="Try it out">
      <span>Try it out</span>

      <div className={styles.viewport}>
        <div className={styles.track} ref={trackRef} {...handlers}>
          {/** Measure only the original group and hide copies from screen readers. */}
          {Array.from({ length: groupCount }, (_, index) => {
            const isCopy = index > 0;

            return (
              <div
                key={index}
                className={styles.group}
                aria-hidden={isCopy}
                {...(!isCopy && { ref: groupRef })}
              >
                {/** Keep the same question order in every group. */}
                {links.map(({ query, href }, linkIndex) => (
                  <FloatingLink
                    key={linkIndex}
                    query={query}
                    href={href}
                    isCopy={isCopy}
                  />
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

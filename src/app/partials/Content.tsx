"use client";

import Flex from "@/app/containers/Flex";
import styles from "./Content.module.css";
import Logo from "@/app/components/logo";
import SearchBar from "@/app/components/SearchBar";
import { LinkCloud } from "@/app/components/LinkCloud/LinkCloud";
import { QUESTION_LINKS } from "@/app/constants/questions";
import clsx from "clsx";
import { useUserAgent } from "@/app/utilsClient";

interface HomePageTextInterface {
  className?: string;
  style?: React.CSSProperties;
}

function HomePageText({ className, style }: HomePageTextInterface) {
  return (
    <div className={className} style={style}>
      <div
        dangerouslySetInnerHTML={{
          __html:
            'Direct <span style="color: var(--button-color-one); font-weight: 500;">science-based </span>answers to medical&nbsp;questions',
        }}
      />
    </div>
  );
}

export default function Content() {
  const client = useUserAgent();

  return (
    <div
      className={clsx(
        styles.content,
        client.isStandalone && styles.noPaddingTop
      )}
    >
      <Flex
        direction="column"
        justify="center"
        align="center"
        className={styles.logoWrapper}
      >
        <Logo />
        
        <HomePageText className={styles.homePageText} />
      </Flex>

      <SearchBar
        // Do not remove this, we use these inside of the search bar.
        style={{
          paddingLeft: "10px",
          paddingRight: "10px",
          maxWidth: "600px",
        }}
        className={styles.searchBar}
        handleSubmit={() => {}}
        placeholderText={"Ask a health or bioscience question"}
        shouldReanchor={true}
      />

      <LinkCloud links={QUESTION_LINKS} />
    </div>
  );
}

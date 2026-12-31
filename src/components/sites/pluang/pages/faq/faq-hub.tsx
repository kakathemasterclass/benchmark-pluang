"use client";

import { useState } from "react";
import { FaqHeading } from "./faq-heading";
import { FaqTopics } from "./faq-topics";

export function FaqHub() {
  const [query, setQuery] = useState("");

  return (
    <>
      <FaqHeading query={query} onSearch={setQuery} />
      <FaqTopics query={query} />
    </>
  );
}

"use client";

import { useState } from "react";

type MyListToggleProps = {
  titleId: string;
  initialInList: boolean;
};

export function MyListToggle({ titleId, initialInList }: MyListToggleProps) {
  const [inList, setInList] = useState(initialInList);
  const [pending, setPending] = useState(false);

  async function toggle() {
    setPending(true);
    const response = await fetch("/api/my-list", {
      method: inList ? "DELETE" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titleId }),
    });

    if (response.ok) {
      setInList(!inList);
    }

    setPending(false);
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={toggle}
      className="btn btn-ghost"
      data-testid={`my-list-toggle-${titleId}`}
    >
      {pending ? "..." : inList ? "In My List" : "+ My List"}
    </button>
  );
}

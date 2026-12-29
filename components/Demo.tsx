"use client";
import { useReducer } from "react";
import Experience from "./Experience";
import { initial, reduce } from "@/lib/state";
export default function Demo({
  chapter,
  notes,
}: {
  chapter: number;
  notes: string[];
}) {
  const [state, update] = useReducer(reduce, { ...initial, chapter });
  return <Experience mode="demo" state={state} update={update} notes={notes} />;
}

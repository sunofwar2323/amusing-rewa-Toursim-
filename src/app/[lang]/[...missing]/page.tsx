import { notFound } from "next/navigation";

/** Unknown addresses get the "not found" page in the visitor's language. */
export default function Missing() { notFound(); }

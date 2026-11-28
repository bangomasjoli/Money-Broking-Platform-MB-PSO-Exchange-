import { redirect } from "next/navigation";

/** `/v2` has no content of its own; it opens the first workspace so the URL never lands on an empty shell. */
export default function V2IndexPage() {
  redirect("/v2/client");
}

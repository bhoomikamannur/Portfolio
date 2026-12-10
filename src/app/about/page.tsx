import { redirect } from "next/navigation";

/** About now lives on the home page. Old /about links land there. */
export default function AboutRedirect() {
  redirect("/#about");
}

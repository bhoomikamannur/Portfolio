import type { MDXComponents } from "mdx/types";
import * as blocks from "@/components/case-study/blocks";
import { FlowColumns } from "@/components/diagrams/FlowColumns";
import { ReferralFlow } from "@/components/diagrams/ReferralFlow";
import { Shot } from "@/components/ui/Shot";
import { CompareShots } from "@/components/ui/CompareShots";

/** Components available in every .mdx file without importing. */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components, ...blocks, FlowColumns, ReferralFlow, Shot, CompareShots };
}

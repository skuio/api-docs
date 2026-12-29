import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

/** A figure about openapi.yaml, measured at build time. Never type one by hand. */
export default function ApiSpecStat({ of }: { of: "operations" | "megabytes" }) {
  const { siteConfig } = useDocusaurusContext();
  const field = of === "operations" ? "apiOperationCount" : "apiSpecMegabytes";
  const value = siteConfig.customFields?.[field] as number;
  // A <span>, not a fragment: React separates bare text nodes with <!-- -->,
  // which would end up in the page's .md twin.
  return <span>{value.toLocaleString("en-US")}</span>;
}

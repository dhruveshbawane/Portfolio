import { Document, metadataFor, viewport } from "../../components/Document.tsx";
import { CONTENT } from "../../content/index.ts";

export const metadata = metadataFor(CONTENT.en);
export { viewport };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document content={CONTENT.en}>{children}</Document>;
}

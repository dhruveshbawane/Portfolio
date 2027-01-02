import { Portfolio } from "../../../components/Portfolio.tsx";
import { CONTENT } from "../../../content/index.ts";

export default function Page() {
  return <Portfolio content={CONTENT.de} />;
}

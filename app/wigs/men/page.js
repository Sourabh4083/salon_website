import WigRangePage, { wigMetadata } from "@/components/WigRangePage";
import { wigRange } from "@/lib/wigs";

const range = wigRange("men");

export const metadata = wigMetadata(range);

export default function Page() {
  return <WigRangePage range={range} />;
}

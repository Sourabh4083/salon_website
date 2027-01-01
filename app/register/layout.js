import { redirectIfSignedIn } from "@/lib/guestOnly";

export const metadata = { title: "Create account", robots: { index: false } };

export default async function RegisterLayout({ children }) {
  await redirectIfSignedIn();
  return children;
}

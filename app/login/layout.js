import { redirectIfSignedIn } from "@/lib/guestOnly";

export const metadata = { title: "Sign in", robots: { index: false } };

export default async function LoginLayout({ children }) {
  await redirectIfSignedIn();
  return children;
}

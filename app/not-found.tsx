import Link from "next/link";
import { Container, Label } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pt-32">
      <Container>
        <Label>Page not found</Label>
        <h1 className="t-h1 mt-8 max-w-3xl">This page has not been built yet.</h1>
        <Link href="/" className="mt-10 inline-block text-sm font-semibold underline decoration-gold underline-offset-4">
          Return home
        </Link>
      </Container>
    </section>
  );
}

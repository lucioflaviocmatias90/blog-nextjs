import Link from "next/link";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="pb-16 text-center">
      <p className="py-8">
        <span>Copyright &copy; {currentYear} - </span>
        <Link href="/">The Blog</Link>
      </p>
    </footer>
  );
}

import Link from 'next/link';

export function SiteLogo() {
  return (
    <Link href="/" className="flex items-center gap-2" prefetch={false}>
      <span className="font-headline text-xl font-semibold">
        <span className="text-[#F94D25]">trade</span><span className="text-[#00C2D1]">square</span>
      </span>
    </Link>
  );
}

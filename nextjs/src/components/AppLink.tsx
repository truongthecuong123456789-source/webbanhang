import NextLink from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; className?: string; children: ReactNode };

// link chuyen trang cua Next.js (khong tai lai ca trang)
export default function AppLink({ href, className, children }: Props) {
  return (
    <NextLink href={href} className={className}>
      {children}
    </NextLink>
  );
}

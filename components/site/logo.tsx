import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({ inverted = false, className }: { inverted?: boolean; className?: string }) {
  return (
    <Link
      href="/"
      className={cn('flex min-h-12 items-center rounded-md', className)}
      aria-label="The Haul Guys Junk Removal home"
    >
      <Image
        src="/images/logo.png"
        alt="The Haul Guys Junk Removal logo"
        width={408}
        height={424}
        priority={!inverted}
        className={cn('w-auto', inverted ? 'h-24' : 'h-16')}
      />
    </Link>
  )
}

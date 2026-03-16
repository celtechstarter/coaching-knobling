"use client"

import dynamic from "next/dynamic"

const NavigationDynamic = dynamic(
  () => import("@/components/navigation").then((mod) => ({ default: mod.Navigation })),
  { ssr: false }
)

export function NavigationWrapper({ subpage }: { subpage?: boolean }) {
  return <NavigationDynamic subpage={subpage} />
}

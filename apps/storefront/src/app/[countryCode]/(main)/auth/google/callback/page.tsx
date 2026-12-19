"use client"

import { useEffect } from "react"
import { useSearchParams, useRouter, useParams } from "next/navigation"
import { setGoogleAuthToken } from "@/lib/data/customer"

export default function GoogleCallbackPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { countryCode } = useParams()

  useEffect(() => {
    const token = searchParams.get("access_token") || searchParams.get("token")

    if (token) {
      setGoogleAuthToken(token).then(() => {
        router.replace(`/${countryCode}/account`)
      })
    } else {
      router.replace(`/${countryCode}/account`)
    }
  }, [searchParams, router, countryCode])

  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <p className="text-neutral-500">Signing you in...</p>
    </div>
  )
}

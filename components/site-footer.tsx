import Link from "next/link"
import { Facebook, Instagram } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} Gigi Hair Braids. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
            <Link href="/policies" className="text-sm font-medium underline-offset-4 hover:underline">
              Policies
            </Link>
            <Link href="/contact" className="text-sm font-medium underline-offset-4 hover:underline">
              Contact
            </Link>
             <Link href="https://instagram.com" target="_blank" rel="noreferrer">
              <div className="p-2 hover:bg-muted rounded-md transition-colors">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </div>
            </Link>
             <Link href="https://facebook.com" target="_blank" rel="noreferrer">
              <div className="p-2 hover:bg-muted rounded-md transition-colors">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </div>
            </Link>
        </div>
      </div>
    </footer>
  )
}

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Search, User, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="gradient-brand text-white sticky top-0 z-50 shadow-lg">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold">
              MavensFLY
            </div>
            <div className="hidden md:block text-xs font-light">
              Travel & Tours
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/services" className="hover:text-white/80 transition-colors font-medium">
              Services
            </Link>
            <Link href="/flights" className="hover:text-white/80 transition-colors font-medium">
              Flights
            </Link>
            <Link href="/umrah-hajj" className="hover:text-white/80 transition-colors font-medium">
              Umrah & Hajj
            </Link>
            <Link href="/hotels" className="hover:text-white/80 transition-colors font-medium">
              Hotels
            </Link>
            <Link href="/about" className="hover:text-white/80 transition-colors font-medium">
              About
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
              <Search className="h-5 w-5" />
            </Button>
            
            <Link href="/auth/login">
              <Button variant="ghost" className="hidden md:flex text-white hover:bg-white/10">
                <User className="h-4 w-4 mr-2" />
                Sign In
              </Button>
            </Link>

            <Link href="/auth/register">
              <Button className="hidden md:flex bg-white text-brand-primary hover:bg-white/90">
                Get Started
              </Button>
            </Link>

            <Button variant="ghost" size="icon" className="lg:hidden text-white hover:bg-white/10">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
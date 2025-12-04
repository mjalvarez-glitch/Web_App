import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-cover bg-center bg-no-repeat bg-[url('/web-pic.jpg')]">
      
      {/* Header */}
      <header className="w-full h-16 flex items-center justify-between bg-white/15 px-5 pt-4 py-4"> 
        
        {/* Logo Name */}
        <div className="flex items-center gap-3">
          <Image
            src="/Zapify.png"
            alt="Logo"
            width={190}
            height={150}
            className="object-contain"
          />
        </div>
        
        {/* Nav Buttons */}
        <div className="flex gap-3">
          
          <Link href="/login">
          <Button
            variant="ghost"
            className="px-4 py-2 rounded text-white text-lg border border-3 border-[#1694F5] hover:bg-[#1694F5]/100 hover:text-white">
              Login
          </Button>
          </Link>

          <Link href="/register">
          <Button
            variant="ghost"
            className="px-4 py-2 rounded text-white text-lg bg-[#1694F5] hover:bg-[#1694F5]/90 hover:bg-white/100 hover:text-[#1694F5]">
              Register
          </Button>
          </Link>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-grow items-center justify-center p-6 md:p-10 space-x-10">
        
        {/* Left Section */}
        <div className="relative flex items-center justify-center w-1/2 min-h-[400px]">

          <Image
          src="/earbuds.png"
          alt="earbuds"
          width={300}
          height={300}
          className="
          absolute z-20 top-35 right-1 transform -rotate-6
          drop-shadow-[0_0_10px_white]
          drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]
          drop-shadow-[0_0_35px_rgba(255,255,255,0.4)]"/>

          <Image
          src="/smartphones.png"
          alt="smartphones"
          width={500}
          height={500}
          className="
          absolute bottom-30
          drop-shadow-[0_0_10px_white]
          drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]
          drop-shadow-[0_0_35px_rgba(255,255,255,0.4)]"/>

          <Image
          src="/headphone.png"
          alt="headphone"
          width={320}
          height={320}
          className="
          absolute top-35 z-10 left-50
          drop-shadow-[0_0_10px_white]
          drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]
          drop-shadow-[0_0_35px_rgba(255,255,255,0.4)]"/>

          <Image
          src="/smartwatch.png"
          alt="smartwatch"
          width={300}
          height={300}
          className="
          absolute top-35 left-1 transform -rotate-6
          drop-shadow-[0_0_10px_white]
          drop-shadow-[0_0_20px_rgba(255,255,255,0.6)]
          drop-shadow-[0_0_35px_rgba(255,255,255,0.4)]"/>
        </div>
        
        {/* Right Section */}
        <div className="flex flex-col items-start justify-center text-left text-white space-y-4 w-1/2 p-10 bg-gray-600/60 rounded-xl shadow-2xl">
          <h1 className="text-5xl font-bold text-center text-[#1694F5]">DISCOVER TOMORROW'S GADGET</h1>
          <p className="text-xl leading-relaxed">
                Explore innovative devices engineered for performance, style, and seamless integration into the modern digital world. Get ready to experience the future of technology now.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-2 text-center text-white border-t border-white">
          &copy; {new Date().getFullYear()} Zapify. All Rights Reserved.
      </footer>
    </div>
  );
}

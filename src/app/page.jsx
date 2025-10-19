
import { Button } from "@/components/ui/button";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from "@/components/ui/menubar"
import Link from "next/link";
export default function Home() {
  return (
    <div className="bg-[#0000]">
      <div className="container mx-8 ">
        <div className="w-full text-center justify-center flex items-center">
          {/* navbar */}
          <Menubar className='text-[#020712] h-18'>
            <MenubarMenu>

              <Link href="/">
                <img className="w-14" src="/images/Colorlogo.png" alt="" />
              </Link>

            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>
                <Link href="/">
                  Home
                </Link>
              </MenubarTrigger>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>
                <Link href="/services">
                  Services
                </Link>
              </MenubarTrigger>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>
                <Link href="/about">
                  About
                </Link>
              </MenubarTrigger>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>
                <Link href="/contact">
                  Contact
                </Link>
              </MenubarTrigger>
            </MenubarMenu>
          </Menubar>
        </div>
        {/* banner */}
        <div className="w-7/12 space-y-2">
          <h1 className="text-5xl">Empowering Innovation with Cutting-Edge Data Solutions</h1>
          <p>Transforming businesses through AI, analytics, and cloud technologies.Partner with Next Generation Digital Architects to unlock the full potential of your data and drive sustainable growth.</p>
          <Button variant="outline">Get Started</Button>
        </div>
        {/* Servicess */}
        <div>
          <h1 className="text-center text-3xl font-bold space-y-2">Our Services</h1>
          <div className="flex items-center justify-spacebetween">
            <div className="space-y-2">
              <h1 className="text-2xl">Analytical Insights</h1>
              <p>Unlock hidden patterns in your data to drive informed decision-making and uncover new revenue streams.</p>
              <p>Harness advanced analytics to optimize operations, reduce costs, and gain a competitive edge through data-driven strategies.</p>
              <p>Transform raw data into actionable intelligence that propels business growth and innovation.</p>
            </div>
            <div>
              <img src="/frame4.png" className="w-96" alt="image" />

            </div>
          </div>
          <div className="mt-12">
            <div className="flex items-center justify-spacebetween">
              <div>
                <img src="/ai.png" className="w-96" alt="image" />

              </div>
              <div className="space-y-2">
                <h1 className="text-2xl">Analytical Insights</h1>
                <p>Unlock hidden patterns in your data to drive informed decision-making and uncover new revenue streams.</p>
                <p>Harness advanced analytics to optimize operations, reduce costs, and gain a competitive edge through data-driven strategies.</p>
                <p>Transform raw data into actionable intelligence that propels business growth and innovation.</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

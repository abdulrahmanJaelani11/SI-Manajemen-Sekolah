"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Icon } from "@iconify/react";
import Profile from "./Profile";
import Notifications from "./Notifications";
import SidebarLayout from "../sidebar/Sidebar";
import FullLogo from "../shared/logo/FullLogo";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import Search from "./Search";

const Header = () => {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [mobileMenu, setMobileMenu] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isDark = mounted ? (resolvedTheme || theme) === "dark" : false;

  const toggleMode = () => {
    setTheme(isDark ? "light" : "dark");
  };

  return (
    <>
      <header
        className={`sticky top-0 z-20 transition-colors duration-200 ${
          isSticky
            ? "bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-md fixed w-full border-b border-slate-200 dark:border-slate-800"
            : "bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800"
        }`}
      >
        <nav
          className={`rounded-none py-4 sm:ps-6 max-w-full! sm:pe-10 bg-transparent flex justify-between items-center px-6`}
        >
          {/* Mobile Toggle Icon */}
          <div
            onClick={() => {
              setIsOpen(true);
            }}
            className="px-[15px] hover:text-primary dark:hover:text-primary text-foreground dark:text-muted-foreground relative after:absolute after:w-10 after:h-10 after:rounded-full hover:after:bg-lightprimary  after:bg-transparent rounded-full xl:hidden flex justify-center items-center cursor-pointer"
          >
            <Icon icon="tabler:menu-2" height={20} width={20} />
          </div>

          <div className="block xl:hidden max-w-[180px] sm:max-w-[260px]">
            <FullLogo variant="default" />
          </div>

          <div className="flex xl:hidden items-center">
            <div
              className="hover:text-primary px-2 md:px-15 group focus:ring-0 rounded-full flex justify-center items-center cursor-pointer relative"
              onClick={toggleMode}
              title={isDark ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap"}
            >
              <span className="flex items-center justify-center relative after:absolute after:w-10 after:h-10 after:rounded-full after:-top-1/2 group-hover:after:bg-lightprimary">
                {isDark ? (
                  <Icon
                    icon="solar:sun-bold-duotone"
                    width="20"
                    className="text-amber-400 group-hover:text-amber-300"
                  />
                ) : (
                  <Icon
                    icon="tabler:moon"
                    width="20"
                    className="text-slate-700 dark:text-slate-300 group-hover:text-primary"
                  />
                )}
              </span>
            </div>

            <div className="xl:block">
              <div className="flex gap-0 items-center relative">
                {/* Chat */}
                <Notifications />
              </div>
            </div>

            {/* Profile Dropdown */}
            <Profile />
          </div>

          <div className="hidden xl:flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              {/* Search Icon */}              
              <div className="relative">
                <Search />
              </div>
            </div>
            <div className="flex w-full justify-end items-end">
              <div className="flex gap-0 items-center ">
                {/* ✅ Dark/Light Toggle */}
                <div
                  className="hover:text-primary px-15 group focus:ring-0 rounded-full flex justify-center items-center cursor-pointer text-gray relative"
                  onClick={toggleMode}
                  title={isDark ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap"}
                >
                  <span className="flex items-center justify-center relative after:absolute after:w-10 after:h-10 after:rounded-full after:-top-1/2 group-hover:after:bg-lightprimary">
                    {isDark ? (
                      <Icon
                        icon="solar:sun-bold-duotone"
                        width="20"
                        className="text-amber-400 group-hover:text-amber-300"
                      />
                    ) : (
                      <Icon
                        icon="tabler:moon"
                        width="20"
                        className="text-slate-700 dark:text-slate-300 group-hover:text-primary"
                      />
                    )}
                  </span>
                </div>

                <div className="xl:block ">
                  <div className="flex gap-0 items-center relative">
                    {/* Chat */}
                    <Notifications />
                  </div>
                </div>

                {/* Profile Dropdown */}
                <Profile />
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent side="left" className="w-64 p-0">
          <VisuallyHidden>
            <SheetTitle>sidebar</SheetTitle>
          </VisuallyHidden>
          <SidebarLayout onClose={() => setIsOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
};

export default Header;

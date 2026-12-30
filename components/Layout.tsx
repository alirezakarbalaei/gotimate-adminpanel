"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Navbar from "./Navbar";
import Header from "./Header";
import Footer from "./Footer";
import MobileNav from "./MobileNav";
import Cookies from "js-cookie";
import { setAuth } from "@/redux/features/authSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";

const PUBLIC_ROUTES = [
  "/login",
  "/signup",
  "/emailverification",
  "/recoverypassword",
  "/2fa",
  "/notification",
  "/404",
  "/comingsoon",
  "/errorreport",
];

const GUEST_ONLY_ROUTES = [
  "/login",
  "/signup",
  "/recoverypassword",
  "/2fa",
  "/emailverification",
];

const Layout = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const authenticated = useAppSelector((state) => state.authToken.token);
  const [checked, setChecked] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const hasToken = Boolean(Cookies.get("access_token"));
    dispatch(setAuth(hasToken));
    setChecked(true);
  }, [dispatch]);

  useEffect(() => {
    if (!checked) return;
    const isGuestOnly = GUEST_ONLY_ROUTES.includes(pathname);
    const isPublic = PUBLIC_ROUTES.includes(pathname);

    if (authenticated) {
      if (isGuestOnly || pathname === "/") {
        router.replace("/dashboard");
      }
    } else if (pathname === "/" || !isPublic) {
      router.replace("/login");
    }
  }, [checked, authenticated, pathname, router]);

  if (!checked) return null;

  if (authenticated) {
    if (GUEST_ONLY_ROUTES.includes(pathname) || pathname === "/") return null;

    return (
      <main className="relative dashboard-container">
        <Header />
        <Navbar />
        <section className="dashboard-content container px-[20px] pb-[65px] md:pb-0">
          {children}
          <Footer />
        </section>
        <MobileNav />
      </main>
    );
  }

  if (pathname === "/" || !PUBLIC_ROUTES.includes(pathname)) return null;

  return <>{children}</>;
};

export default Layout;

import { initialData } from "@/initialData";
import Link from "next/link";

const Footer = () => {
  const { socialNetworks } = initialData;
  return (
    <footer className="relative bottom-0 text-sm py-4 hidden md:flex justify-between items-center border-t border-top-[#CDCCCC] text-dimgot max-h-[100px] ">
      <div className="flex gap-1">
        <Link  href={socialNetworks.facebook.href}>
          {socialNetworks.facebook.icon}
        </Link>
        <Link  href={socialNetworks.twitter.href}>
          {socialNetworks.twitter.icon}
        </Link>
        <Link  href={socialNetworks.linkdin.href}>
          {socialNetworks.linkdin.icon}
        </Link>
      </div>
      <p>© 2023 Gotimate Platform. All Rights Reserved.</p>
      <section className="flex gap-6 text-dimgot " >
        <Link href='/' >Home</Link>
        <Link href='/' >About Us</Link>
        <Link href='/' >Contact</Link>
      </section>
    </footer>
  );
};

export default Footer;

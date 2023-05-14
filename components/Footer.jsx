import { initialData } from "@/initialData";
import Link from "next/link";

const Footer = () => {
  const { socialNetworks } = initialData;
  return (
    <footer className="flex justify-between items-center border-t border-top-[#CDCCCC] text-dimgot py-5 ">
      <div className="flex gap-3">
        <Link href={socialNetworks.facebook.href}>
          {socialNetworks.facebook.icon}
        </Link>
        <Link href={socialNetworks.twitter.href}>
          {socialNetworks.twitter.icon}
        </Link>
        <Link href={socialNetworks.linkdin.href}>
          {socialNetworks.linkdin.icon}
        </Link>
      </div>
      <p>© 2023 Gotimate Platform. All Rights Reserved.</p>
      <section className="flex gap-7 text-dimgot " >
        <Link href='/' >Home</Link>
        <Link href='/' >About Us</Link>
        <Link href='/' >Contact</Link>
      </section>
    </footer>
  );
};

export default Footer;

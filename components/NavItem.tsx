"use client";

import { useState, type ReactNode } from "react";
import { MdKeyboardArrowUp, MdKeyboardArrowDown } from "react-icons/md";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface SubMenu {
  name: string;
  route: string;
}

interface NavItemProps {
  menuName: string;
  icon: ReactNode;
  subMenus: SubMenu[] | false;
  mainRoute: string | false;
}

const NavItem = ({ menuName, icon, subMenus, mainRoute }: NavItemProps) => {
  const [subOpen, setSubOpen] = useState(false);

  const clickHandler = () => {
    setSubOpen(!subOpen);
  };

  return (
    <section className="relative px-3 flex-col justify-between items-center py-3">
      {mainRoute ? (
        <Link
          href={mainRoute}
          onClick={clickHandler}
          className="flex justify-between items-center"
        >
          <div className="flex active:text-gotimate justify-center items-center gap-2 ">
            {icon}
            {menuName}
          </div>
          {subMenus !== false ? (
            subOpen ? (
              <MdKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )
          ) : (
            ""
          )}
        </Link>
      ) : (
        <div
          onClick={clickHandler}
          className="flex justify-between items-center cursor-pointer"
        >
          <div className="flex active:text-gotimate justify-center items-center gap-2 ">
            {icon}
            {menuName}
          </div>
          {subMenus !== false ? (
            subOpen ? (
              <MdKeyboardArrowUp />
            ) : (
              <MdKeyboardArrowDown />
            )
          ) : (
            ""
          )}
        </div>
      )}

      {subMenus !== false && (
        <AnimatePresence>
          {subOpen && (
            <motion.section
              key="content"
              initial="collapsed"
              animate="open"
              exit="collapsed"
              variants={{
                open: { opacity: 1, height: "auto" },
                collapsed: { opacity: 0, height: 0 },
              }}
              transition={{ duration: 0.1 }}
              className={`flex flex-col pl-8 leading-10 my-2  rounded-[15px]  ${
                subOpen && " bg-[#fafafa]"
              }`}
            >
              {subMenus.map((subMenu, i) => (
                  <Link
                    key={i}
                    className="text-[12px]"
                    href={subMenu.route}
                  >
                    {subMenu.name}
                  </Link>
              ))}
            </motion.section>
          )}
        </AnimatePresence>
      )}
    </section>
  );
};

export default NavItem;

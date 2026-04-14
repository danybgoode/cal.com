"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";

import classNames from "@calcom/ui/classNames";

import styles from "./SuperNav.module.css";

export const SuperNav = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      const dropdown = document.getElementById("supernav-mobile-dropdown");
      const toggle = document.querySelector(`.${styles.mobileMenuToggle}`);
      if (
        isOpen &&
        dropdown &&
        toggle &&
        !dropdown.contains(event.target as Node) &&
        !toggle.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, [isOpen]);

  const activeApp: "calendar" | "dashboard" | "social" | "support" = "calendar"; // Hardcoded as per instructions

  return (
    <>
      <nav id="supernav" className={styles.supernav}>
        {/* Left Side */}
        <Link href="https://dashboard.despachobonsai.com" className={styles.brand}>
          Bonsai
        </Link>

        {/* Center Pills */}
        <div className={styles.centerPills}>
          <Link
            href="https://dashboard.despachobonsai.com"
            className={classNames(styles.pill, activeApp === "dashboard" && styles.active)}>
            Dashboard
          </Link>
          <Link
            href="https://social.despachobonsai.com"
            className={classNames(styles.pill, activeApp === "social" && styles.active)}>
            Social
          </Link>
          <Link
            href="https://chat.despachobonsai.com"
            className={classNames(styles.pill, activeApp === "support" && styles.active)}>
            Chat
          </Link>
          <Link
            href="https://calendar.despachobonsai.com"
            className={classNames(styles.pill, activeApp === "calendar" && styles.active)}>
            Calendar
          </Link>
        </div>

        {/* Right Side */}
        <div className={styles.rightSide}>
          <Link href="https://dashboard.despachobonsai.com" className={styles.backLink}>
            &larr; Dashboard
          </Link>
          <button
            className={classNames(styles.mobileMenuToggle, isOpen && styles.active)}
            aria-label="Toggle Navigation"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(!isOpen);
            }}>
            &#8801;
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      <div
        id="supernav-mobile-dropdown"
        className={classNames(styles.mobileDropdown, isOpen && styles.open)}
        onClick={(e) => e.stopPropagation()}>
        <Link
          href="https://dashboard.despachobonsai.com"
          className={classNames(activeApp === "dashboard" && styles.active)}>
          Dashboard
        </Link>
        <Link
          href="https://social.despachobonsai.com"
          className={classNames(activeApp === "social" && styles.active)}>
          Social
        </Link>
        <Link
          href="https://chat.despachobonsai.com"
          className={classNames(activeApp === "support" && styles.active)}>
          Chat
        </Link>
        <Link
          href="https://calendar.despachobonsai.com"
          className={classNames(activeApp === "calendar" && styles.active)}>
          Calendar
        </Link>
      </div>
    </>
  );
};

export default SuperNav;

"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { supportPhoneHref } from "@/lib/roadside-content";

type MobileNavItem = {
  label: string;
  href?: string;
  children?: MobileNavItem[];
};

type MobileNavProps = {
  items: MobileNavItem[];
  logo?: ReactNode;
  menuLabel?: string;
};

function MobileNavList({ items, onNavigate }: { items: MobileNavItem[]; onNavigate: () => void }) {
  return (
    <ul className="mobile-nav__list">
      {items.map((item, index) => {
        const itemKey = `${item.label}-${index}`;

        return (
          <li className="mobile-nav__item" key={itemKey}>
            <div className="mobile-nav__row">
              {item.href ? (
                <a className="mobile-nav__link" href={item.href} onClick={onNavigate}>
                  {item.label}
                </a>
              ) : (
                <span className="mobile-nav__link">{item.label}</span>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default function MobileNav({ items, logo, menuLabel = "Menu" }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      <div className="mobile-nav__bar">
        {logo ? <div className="mobile-nav__logo">{logo}</div> : null}
        <div className="mobile-nav__actions">
          <a className="mobile-nav__call" href={supportPhoneHref} aria-label="Call GripAid now">
            <i className="fa-solid fa-phone" aria-hidden="true" />
          </a>
          <button
            aria-controls="mobile-nav-panel"
            aria-expanded={isOpen}
            className="mobile-nav__toggle"
            type="button"
            onClick={() => setIsOpen((current) => !current)}
          >
            <span className="mobile-nav__toggle-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{isOpen ? "Close" : menuLabel}</span>
          </button>
        </div>
      </div>
      {isOpen ? (
        <div className="mobile-nav__panel" id="mobile-nav-panel">
          <MobileNavList items={items} onNavigate={() => setIsOpen(false)} />
        </div>
      ) : null}
    </nav>
  );
}

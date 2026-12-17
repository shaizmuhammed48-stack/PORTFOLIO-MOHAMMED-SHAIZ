"use client";

import { useState } from "react";
import { site } from "@/data/content";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="wrap nav">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <span className="nm">
            <b>
              {site.firstName} <i>{site.lastName}</i>
            </b>
            <small>{site.title}</small>
          </span>
        </a>
        <nav id="menu" className={open ? "open" : ""} aria-label="Primary">
          <ul>
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          className="burger"
          id="burger"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {"\u2630"}
        </button>
      </div>
    </header>
  );
}

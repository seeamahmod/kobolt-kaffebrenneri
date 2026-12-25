import { Fragment } from "react";
import { Link } from "react-router-dom";
import { footerColumns, footerCopy, legalLinks } from "../data/site";
import { Facebook, Instagram, Youtube } from "./icons";
import { Logo } from "./Logo";

const social = [
  { name: "Instagram", Icon: Instagram },
  { name: "Facebook", Icon: Facebook },
  { name: "YouTube", Icon: Youtube },
];

export const Footer = () => (
  <footer data-section="13" className="bg-ink pt-18 pb-10 text-white lg:pt-24">
    <div className="wrap flex flex-col gap-14 lg:gap-18">
      <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-[1fr_224px_224px_224px] lg:gap-x-12">
        <div className="col-span-full flex max-w-96 flex-col gap-5 lg:col-span-1">
          <Logo dark />
          <p className="leading-[1.6] text-ash">{footerCopy.about}</p>
          <ul className="flex gap-3">
            {social.map(({ name, Icon }) => (
              <li key={name}>
                <Link to="/contact#social" aria-label={`Kobolt on ${name}: see the contact page`} className="grid size-11 place-items-center rounded-full border border-ink-line transition-colors hover:border-periwinkle hover:text-periwinkle">
                  <Icon />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3.5">
            <p className="eyebrow text-periwinkle">{column.title}</p>
            <ul className="flex flex-col gap-3.5">
              {column.links.map((link) => (
                <li key={link.label} className="flex">
                  <Link to={link.to} className="min-h-6 leading-6 hover:text-periwinkle">{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="flex flex-col gap-3 border-t border-ink-line pt-7 text-[14px] leading-[1.4] text-ash">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between md:gap-8">
          <p>{footerCopy.legal}</p>
          <p>
            {legalLinks.map((link, i) => (
              <Fragment key={link.to}>
                {i > 0 && " · "}
                <Link to={link.to} className="inline-block max-md:min-h-6 max-md:leading-6 hover:text-white">{link.label}</Link>
              </Fragment>
            ))}
          </p>
        </div>
        <p>{footerCopy.concept}</p>
      </div>
    </div>
  </footer>
);

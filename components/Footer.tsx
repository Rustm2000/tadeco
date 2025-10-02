import React from "react";
import Container from "./Container";
import FooterTop from "./FooterTop";
import Logo from "./Logo";
import SocialMedia from "./SocialMedia";
import { SubText, SubTitle } from "./text";
import { categoriesData, quickLinksData } from "./constants/data";
import Link from "next/link";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <footer className="bg-shop_dark_green text-white border-t border-shop_bronze/20">
      <Container>
        <FooterTop />
        <div className="py-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Logo & Social */}
          <div className="space-y-2">
            <Logo className="text-white" />
            <SubText className="text-white/70 text-xs">
              Chez TadecoHome, chaque détail compte pour rendre votre maison unique et chaleureuse
            </SubText>
            <SocialMedia
              className="text-white/70"
              iconClassName="border-white/30 hover:border-shop_bronze hover:text-shop_bronze transition-all"
              tooltipClassName="bg-shop_dark_green text-white"
            />
          </div>

          {/* Quick Links */}
          <div>
            <SubTitle className="text-shop_bronze text-sm">Quick Links</SubTitle>
            <ul className="space-y-1 mt-2 text-xs">
              {quickLinksData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={item?.href}
                    className="hover:text-shop_bronze transition-colors font-medium"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <SubTitle className="text-shop_bronze text-sm">Categories</SubTitle>
            <ul className="space-y-1 mt-2 text-xs">
              {categoriesData?.map((item) => (
                <li key={item?.title}>
                  <Link
                    href={`/category/${item?.href}`}
                    className="hover:text-shop_bronze transition-colors font-medium"
                  >
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-2">
            <SubTitle className="text-shop_bronze text-sm">Newsletter</SubTitle>
            <SubText className="text-white/70 text-xs">
              Inscrivez-vous pour recevoir les meilleures promotions à ne pas manquer
            </SubText>
            <form className="space-y-2">
              <Input
                placeholder="Entrez votre email"
                type="email"
                required
                className="bg-white/10 text-white placeholder-white/60 border-white/30 focus:border-shop_bronze focus:ring-shop_bronze text-xs py-1"
              />
              <Button className="w-full bg-shop_bronze text-shop_dark_green hover:bg-yellow-600 hover:text-white text-sm py-1.5 transition-all">
                Inscrivez-vous
              </Button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="py-3 border-t border-shop_bronze/20 text-center text-xs text-white/70">
          <div className="flex flex-col md:flex-row items-center justify-center gap-1">
            <span>© {new Date().getFullYear()}</span>
            <Logo className="text-white text-xs" />
            <span>All rights reserved</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

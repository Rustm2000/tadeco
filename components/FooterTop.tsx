import React from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

interface ContactItemData {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

const data: ContactItemData[] = [
  {
    title: "Venez nous voir",
    subtitle: "Kasserine, Tunisia",
    icon: <MapPin className="h-6 w-6 text-white" />,
  },
  {
    title: "Contactez-nous",
    subtitle: "+216 77825635",
    icon: <Phone className="h-6 w-6 text-white" />,
  },
  {
    title: "Envoyez-nous un e-mail",
    subtitle: "Homelabstore7@gmail.com",
    icon: <Mail className="h-6 w-6 text-white" />,
  },
  {
    title: "Horaire du travail",
    subtitle: "Lundi-vendredi de 7h00 à 18h00",
    icon: <Clock className="h-6 w-6 text-white" />,
  },
];

const FooterTop = () => {
  return (
    <div className="py-5 border-b border-shop_bronze/20 pb-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 group bg-shop_dark_green/90 hover:bg-shop_bronze/20 py-4 px-4 rounded-lg transition-all"
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-shop_bronze text-shop_dark_green group-hover:bg-shop_dark_green group-hover:text-shop_bronze transition-colors">
              {item.icon}
            </div>
            <div>
              <h3 className="font-semibold text-white group-hover:text-shop_bronze transition-colors">
                {item.title}
              </h3>
              <p className="text-white/80 text-sm mt-1 group-hover:text-white transition-colors">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FooterTop;

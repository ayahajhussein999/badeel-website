import { NavLink } from "react-router-dom";
 import badeelIcon from "../../assets/images/Logo.png";
function FooterHeading({ children }) {
    return (
      <div className="flex items-center gap-1">
        <h3 className="text-lg font-medium leading-[34px] text-primary">
          {children}
        </h3>
        <span className="h-0.5 w-4 bg-accent" />
      </div>
    );
  }
function Footer() {
  const quickLinks = [
    { label: "الرئيسية", to: "/", end: true },
    { label: "مكتبة القطع", to: "/products" },
    { label: "آلية التصنيع", to: "/manufacturing" },
    { label: "طلباتي", to: "/my-orders" },
  ];

  const services = [
    { label: "قطع الغيار الجاهزة", to: "/products" },
    { label: "التصنيع المخصص", to: "/manufacturing" },
  ];

  const linkClass =
    "text-sm font-normal leading-[26px]  text-muted transition-colors hover:text-primary";

  

  return (
    <footer className="w-full border-t border-border bg-bg pt-16 pb-8">
      <div className="container mx-[auto] ">
        {/* Main Footer */}
        <div className="grid h-[215px] grid-cols-4 gap-8 border-b border-border">

          {/* Brand */}
          <div className="flex flex-col items-start text-right">
          <div className="shrink-0">
           <img src={badeelIcon} alt="BADEEL" />
         </div>
            <div className="mb-4 h-[20px] w-[60px]" />

            <p className="max-w-[315px] text-sm font-medium leading-[26px] text-muted">
              منصة متخصصة في توفير قطع الغيار الجاهزة والهندسة العكسية وتصنيع
              القطع المخصصة بالطباعة ثلاثية الأبعاد الصناعية.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-start gap-4">
            <FooterHeading>روابط سريعة</FooterHeading>

            <ul className="flex flex-col items-start gap-2">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={linkClass}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="flex flex-col items-start gap-4">
            <FooterHeading>خدماتنا</FooterHeading>

            <ul className="flex flex-col items-start gap-2">
              {services.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={linkClass}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-start gap-4">
            <FooterHeading>التواصل</FooterHeading>

            <ul className="flex flex-col items-start gap-2">
              <li>
                <a href="mailto:info@badeel.sa" className={linkClass}>
                  info@badeel.sa
                </a>
              </li>

              <li>
                <a href="tel:+966114829000" className={linkClass}>
                  +966 11 482 9000
                </a>
              </li>

              <li className="text-sm leading-[26px] text-muted">
             سوريا , حلب
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex h-[50px] items-center justify-between pt-6">
          <NavLink
            to="/privacy-policy"
            className="text-sm font-medium leading-[26px] text-primary"
          >
            سياسة الخصوصية
          </NavLink>

          <p className="text-sm font-medium leading-[26px] text-primary">
            © 2026 BADEEL بديل جميع الحقوق محفوظة
          </p>
        </div>
      </div>
      
    </footer>
  );
}

export default Footer;
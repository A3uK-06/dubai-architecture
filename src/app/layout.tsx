import type { Metadata, Viewport } from "next";
import { Manrope, Montserrat } from "next/font/google";
import "./compiled-tailwind.css";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SchemaOrg from "@/components/SchemaOrg";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import Tracker from "@/components/Tracker";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import CookieConsent from "@/components/CookieConsent";
import { getSeoAlternates } from "@/lib/seoAlternates";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0F172A" },
    { media: "(prefers-color-scheme: dark)", color: "#0F172A" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://dubai-architecture.info"),
  title: {
    default: "Dubai Architecture | Skyscrapers & Luxury Real Estate Encyclopedia",
    template: "%s | Dubai Architecture (Since 2007)",
  },
  description:
    "The historical architectural encyclopedia of Dubai skyscrapers since 2007. Engineering masterpieces, iconic towers, and premium real estate investment opportunities.",
  keywords: [
    "Dubai Architecture",
    "Dubai Skyscrapers",
    "Burj Khalifa",
    "Emirates Towers",
    "Dubai Real Estate Investment",
    "Dubai Luxury Towers",
    "UAE Golden Visa Real Estate",
    "Skyscrapers Catalog",
  ],
  alternates: getSeoAlternates("/"),
  openGraph: {
    title: "Dubai Architecture | Historical Skyscrapers Encyclopedia",
    description:
      "Documenting Dubai's iconic skyline since 2007. Architectural engineering meets luxury investment opportunities.",
    url: "https://dubai-architecture.info/",
    siteName: "Dubai Architecture",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://dubai-architecture.info/images/hero-dubai-skyline.jpg",
        width: 1200,
        height: 630,
        alt: "Dubai Architecture Skyline Encyclopedia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dubai Architecture | Skyscrapers Encyclopedia",
    description: "Documenting Dubai's skyline since 2007.",
    images: ["https://dubai-architecture.info/images/hero-dubai-skyline.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      ...(process.env.NEXT_PUBLIC_BING_VERIFICATION
        ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_VERIFICATION }
        : {}),
    },
  },
};

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`h-full antialiased ${manrope.variable} ${montserrat.variable}`}
    >
      <head>
        {/* Synchronous i18n anti-flash guard: hide English SSR HTML until client language hydrates */}
        <style>{`html.i18n-hydrating body{opacity:0!important;}`}</style>
        <script
          id="i18n-anti-flash"
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  var seg = (window.location.pathname || '/').split('/').filter(Boolean)[0];
                  var supported = ['ru','ar','zh','de','fr','it','tr','hi','ur'];
                  if (seg && supported.indexOf(seg) !== -1) {
                    var r = document.documentElement;
                    r.lang = seg;
                    r.dir = (seg === 'ar' || seg === 'ur') ? 'rtl' : 'ltr';
                    r.classList.add('i18n-hydrating');
                    setTimeout(function(){ r.classList.remove('i18n-hydrating'); }, 600);
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        {/* Google Tag Manager (Ghost-Mode Aware Synchronous Guard) */}
        <script
          id="google-tag-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  var q = window.location.search || '';
                  var isFlag = /[?&](ignore_me|admin|ghost|ignore_stats)=true/i.test(q);
                  var isUnflag = /[?&](ignore_me=false|track_me=true)/i.test(q);
                  var ls = !isUnflag && (
                    localStorage.getItem('da_ignore_analytics') === 'true' ||
                    localStorage.getItem('ignore_analytics') === 'true' ||
                    localStorage.getItem('twin_ignore_analytics') === 'true'
                  );
                  var ck = !isUnflag && /(?:^|;\\s*)(da_ignore_analytics|ignore_analytics)=true/i.test(document.cookie || '');
                  if (isFlag) {
                    localStorage.setItem('da_ignore_analytics', 'true');
                    localStorage.setItem('ignore_analytics', 'true');
                    document.cookie = 'da_ignore_analytics=true; path=/; max-age=315360000; SameSite=Lax';
                    document.cookie = 'ignore_analytics=true; path=/; max-age=315360000; SameSite=Lax';
                  } else if (isUnflag) {
                    localStorage.removeItem('da_ignore_analytics');
                    localStorage.removeItem('ignore_analytics');
                    document.cookie = 'da_ignore_analytics=; path=/; max-age=0; SameSite=Lax';
                    document.cookie = 'ignore_analytics=; path=/; max-age=0; SameSite=Lax';
                  }
                  if (isFlag || ls || ck) {
                    window['ga-disable-G-S9Q49RFJE1'] = true;
                    window['ga-disable-GTM-P5QVMKMB'] = true;
                    return;
                  }
                } catch(e) {}
                window.dataLayer = window.dataLayer || [];
                window.gtag = function(){window.dataLayer.push(arguments);};
                var consentState = 'denied';
                try {
                  var lsConsent = localStorage.getItem('da_cookie_consent');
                  var ckConsent = /(?:^|;\\s*)da_cookie_consent=(accepted|declined)(?:;|$)/.exec(document.cookie || '');
                  var val = lsConsent || (ckConsent ? ckConsent[1] : null);
                  if (val === 'accepted') consentState = 'granted';
                } catch(e) {}
                window.gtag('consent', 'default', {
                  analytics_storage: consentState,
                  ad_storage: consentState,
                  ad_user_data: consentState,
                  ad_personalization: consentState,
                  wait_for_update: 500
                });
                window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});
                var s = document.createElement('script');
                s.async = true;
                s.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-P5QVMKMB';
                document.head.appendChild(s);
              })();
            `,
          }}
        />
        <script
          id="suppress-pwa-install"
          dangerouslySetInnerHTML={{
            __html: `window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();});`,
          }}
        />
        <meta name="theme-color" content="#0F172A" />
        <meta name="msapplication-TileColor" content="#0F172A" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/icon-48.png" type="image/png" sizes="48x48" />
        <link rel="icon" href="/icon-96.png" type="image/png" sizes="96x96" />
        <link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#0F172A] selection:bg-[#8C6A48]/20 selection:text-[#0F172A] font-sans antialiased">
        <Providers>
          <GoogleAnalytics />
          <Tracker />
          <SchemaOrg type="website" />
          <Header />
          {children}
          <Footer />
          <FloatingWhatsApp />
          <CookieConsent />
        </Providers>
      </body>
    </html>
  );
}

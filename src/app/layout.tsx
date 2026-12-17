import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { AuthProvider } from "@/context/AuthContext";
import ToastContainer from "@/components/ui/ToastContainer";

export const metadata: Metadata = {
  icons: {"icon":"/swisscertdiamond.png"},

  title: "swisscertdiamond",
  description:
    "Swiss Cert Diamond – Certified Lab Grown Diamonds. 100% real diamonds with IGI & GIA certificates. Up to 80% cheaper than mined diamonds. Sustainable, ethical, Swiss Made fine jewelry.",
  keywords:
    "lab grown diamonds, certified diamonds, Swiss made jewelry, IGI certificate, GIA certificate, engagement rings, lab diamonds",
  openGraph: {
    title: "Swiss Cert Diamond – Certified Lab Grown Diamond Jewelry",
    description:
      "100% real certified lab grown diamonds. Up to 80% cheaper than mined diamonds. Sustainable & ethical Swiss Made fine jewelry.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div data-domain-logo="true" style={{padding:"8px clamp(12px, 4vw, 56px)",borderBottom:"1px solid #d9dde3",background:"#fbfcfd",color:"#161d25"}}><a href="/" aria-label="swisscertdiamond.com home" style={{display:"inline-flex",alignItems:"center",gap:8,color:"inherit",fontWeight:700,textDecoration:"none"}}><img src="/swisscertdiamond.png" alt="" width="32" height="32" style={{objectFit:"contain"}} />swisscertdiamond.com</a></div>
        
        <AuthProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <ToastContainer />
          {/* WhatsApp Floating Button */}
          <a
            href="https://wa.me/12345678"
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
            aria-label="Contact us on WhatsApp"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 32 32"
              width="30"
              height="30"
              fill="white"
            >
              <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.736 5.47 2.027 7.773L0 32l8.464-2.02A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.27 13.27 0 01-6.77-1.851l-.485-.287-5.024 1.198 1.218-4.882-.316-.502A13.28 13.28 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.274-9.926c-.398-.2-2.355-1.162-2.72-1.295-.364-.133-.63-.2-.895.2-.265.4-1.028 1.295-1.26 1.56-.233.265-.465.298-.863.1-.398-.2-1.68-.62-3.2-1.977-1.183-1.056-1.982-2.36-2.214-2.758-.233-.398-.025-.613.175-.81.18-.178.398-.465.597-.697.2-.233.266-.398.399-.664.133-.266.066-.498-.033-.697-.1-.2-.896-2.16-1.228-2.957-.324-.776-.652-.67-.896-.683l-.763-.013c-.265 0-.696.1-.1061.498-.364.398-1.394 1.363-1.394 3.323 0 1.96 1.427 3.853 1.627 4.12.2.265 2.809 4.287 6.806 6.012.951.41 1.692.655 2.27.84.954.303 1.822.26 2.509.158.765-.114 2.355-.963 2.687-1.892.332-.93.332-1.727.233-1.893-.1-.165-.364-.265-.763-.465z" />
            </svg>
          </a>
        </AuthProvider>
      <aside data-deployment-contacts="" aria-label="Demo phone and admin sign-in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.5rem 1.5rem", padding: "0.75rem 1rem", borderTop: "1px solid #d8e0e7", background: "#f5f7f9", color: "#1e293b", fontSize: "0.875rem", lineHeight: 1.6 }}>
        <span><strong>Mock phone</strong> 12345678</span>
        <span><strong>Admin sign-in email</strong> admin@swisscertdiamond.com</span>
      </aside>
      </body>
    </html>
  );
}

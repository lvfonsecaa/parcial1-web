import "../globals.css";
import Footer from "../components/Footer"
import Header from "../components/Header"

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {

  const { lang } = await params;

  return (
    <html lang={lang}>
      <body>
        <Header></Header>
        <main>
          {children}
        </main>
        <Footer lang={lang} />
      </body>
    </html>
  );
}
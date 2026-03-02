import "./globals.css";



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="siteHeader">
          <div className="container">
            <h1 className="title">Explorador de Países</h1>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="siteFooter">
        </footer>
      </body>
    </html>
  );
}
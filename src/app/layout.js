import './globals.css'

export const metadata = {
  title: 'Portofolio Nabil',
  description: 'Portofolio pribadi dibuat dengan Next.js + Tailwind CSS',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-gray-100 text-gray-900">{children}</body>
    </html>
  )
}

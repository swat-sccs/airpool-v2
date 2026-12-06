import SCCSHeader from '@/components/SCCSHeader'
import './globals.css'
import { Raleway } from 'next/font/google'
import SCCSFooter from '@/components/SCCSFooter'
import { NextAuthProvider } from './NextAuthProvider';

const raleway = Raleway({
  subsets: ['latin'],
  weight: '400', // TODO: Switch to variable font sizing b/c I just copied this from RSDv2
  variable: '--font-base',
})

export const metadata = {
  title: 'AirPool by SCCS',
  description: 'Find or start a shared ride to the airport with other Swarthmore students.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={raleway.variable}>
      <body className="leading bg-page-bg">
        <NextAuthProvider>
          <main>
            <SCCSHeader/>
            {children}
          </main>
          <SCCSFooter />
        </NextAuthProvider>
      </body>
    </html>
  )
}
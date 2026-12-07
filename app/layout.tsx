import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Script from 'next/script'
import { MetaPixelPageView } from '@/components/MetaPixel'
import { DevelopmentAgentation } from '@/components/DevelopmentAgentation'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })
const metaPixelId = '2327388188041922'

export const metadata: Metadata = {
  metadataBase: new URL("https://www.garciaprofessionalstucco.com"),
  title: 'Garcia Professional Stucco - Okeechobee & South Florida Stucco Services',
  description: 'Expert stucco installation, repair, and restoration services in Okeechobee, Lake Placid, Sebring, and throughout South Florida. Fully insured with 25+ years of experience. Free estimates!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Script id="meta-pixel" strategy="beforeInteractive">{`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${metaPixelId}');
          fbq('track', 'PageView');
        `}</Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img alt="" height={1} width={1} style={{ display: 'none' }}
            src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
          />
        </noscript>
        <MetaPixelPageView />
        {children}
        {process.env.NODE_ENV === 'development' && <DevelopmentAgentation />}
      </body>
    </html>
  )
}

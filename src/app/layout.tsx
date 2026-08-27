import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Millennium BIM - Pemba Network', description: 'Internal network monitoring prototype' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }

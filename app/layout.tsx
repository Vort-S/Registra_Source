import './globals.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:{default:'Registra | University Course Registration',template:'%s | Registra'},description:'A simpler, secure way to manage university courses and academic registration.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

import Link from 'next/link';
export default function NotFound(){return <main style={{textAlign:'center',padding:'16vh 24px'}}><h1 style={{fontSize:60}}>404</h1><h2>Page not found</h2><p>The page you requested doesn’t exist.</p><Link className="btn primary" href="/">Return home</Link></main>}

'use client';
export default function Error({reset}:{error:Error & {digest?:string},reset:()=>void}){return <main style={{textAlign:'center',padding:'16vh 24px'}}><h1>Something went wrong</h1><p>We couldn’t load this page. Please try again.</p><button className="btn primary" onClick={()=>reset()}>Try again</button></main>}

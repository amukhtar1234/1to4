import Link from 'next/link';
export default function NotFound() {
  return <section className="sec"><div className="wrap"><h1 className="h1">Page not found</h1><div className="row"><Link className="btn btn-p" href="/">Back to home</Link></div></div></section>;
}

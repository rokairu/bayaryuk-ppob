import { Link } from 'react-router-dom';
export function Brand() {
  return <Link className="brand" to="/" aria-label="BayarYuk beranda"><span className="brand-mark">B</span><span>Bayar<em>Yuk</em></span></Link>;
}

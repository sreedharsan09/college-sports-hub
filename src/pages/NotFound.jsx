import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

export default function NotFound() {
  return (
    <div className="page-shell">
      <PageHeader eyebrow="404" title="Page Not Found" description="That route is outside the current sports hub map." />
      <Link to="/" className="btn-primary">Return Home</Link>
    </div>
  );
}

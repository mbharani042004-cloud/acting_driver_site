import logoImg from '../assets/logo.png';
import './Logo.css';

export default function Logo({ variant = 'navbar', className = '' }) {
  return (
    <div className={`brand-logo brand-logo--${variant} ${className}`}>
      <img src={logoImg} alt="Ottuner" className="brand-logo__emblem" />
    </div>
  );
}


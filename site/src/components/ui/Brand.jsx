import { Code2 } from 'lucide-react';
import { images } from '../../data/images';
import { formation } from '../../data/formation';

export default function Brand({ label = formation.name, size = 18, className = '' }) {
  return (
    <span className={`flex items-center gap-2 font-display font-bold ${className}`}>
      {images.logo.src ? (
        <img src={images.logo.src} alt={images.logo.alt} className="h-9 w-9 rounded-xl" />
      ) : (
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric/20 text-cyan">
          <Code2 size={size} />
        </span>
      )}
      <span>{label}</span>
    </span>
  );
}

import { useEffect, useState } from 'react';
import { getAvatarTone, getInitials, sanitizeAvatarUrl } from '../lib/contactUtils.js';

const SIZE_CLASSES = {
  sm: 'h-10 w-10 text-xs',
  md: 'h-14 w-14 text-base',
  lg: 'h-24 w-24 text-2xl',
  xl: 'h-28 w-28 text-3xl',
};

/**
 * Displays a circular profile photo when a valid avatar_url is provided,
 * and gracefully falls back to a studio-tinted monogram avatar on missing
 * or failed image loads.
 */
export default function Avatar({ name, avatarUrl, size = 'lg', className = '' }) {
  const [failedUrl, setFailedUrl] = useState('');
  const safeUrl = sanitizeAvatarUrl(avatarUrl);
  const showImage = Boolean(safeUrl) && failedUrl !== safeUrl;

  useEffect(() => {
    setFailedUrl('');
  }, [safeUrl]);

  const tone = getAvatarTone(name);
  const sizeClass = SIZE_CLASSES[size] || SIZE_CLASSES.lg;

  if (showImage) {
    return (
      <img
        src={safeUrl}
        alt={`Profile photo of ${name || 'contact'}`}
        referrerPolicy="no-referrer"
        onError={() => setFailedUrl(safeUrl)}
        className={`${sizeClass} shrink-0 rounded-full object-cover ring-4 ring-slate-100 shadow-xs bg-slate-100 ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Avatar for ${name || 'contact'}`}
      className={`${sizeClass} shrink-0 rounded-full bg-gradient-to-br ${tone.bg} ${tone.text} ring-4 ${tone.ring} shadow-xs flex items-center justify-center font-semibold tracking-tight select-none ${className}`}
    >
      {getInitials(name)}
    </div>
  );
}

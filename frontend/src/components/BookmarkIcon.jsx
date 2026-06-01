import React from 'react';

/**
 * Bookmark icon — outline when not saved, filled when saved.
 * @param {boolean} filled  - whether the recipe is saved
 * @param {number}  size    - icon size in px (default 20)
 */
export default function BookmarkIcon({ filled = false, size = 20 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? '#3a7d52' : 'none'}
      stroke="#3a7d52"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ display: 'block', flexShrink: 0, transition: 'fill 0.2s' }}
      aria-hidden="true"
    >
      <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
    </svg>
  );
}

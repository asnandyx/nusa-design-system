import { Children, cloneElement, forwardRef, isValidElement, useState } from 'react';
import type { HTMLAttributes, ReactElement, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import '../../styles/base.css';
import './Avatar.css';

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const ACCENTS = ['blue', 'violet', 'pink', 'orange', 'green', 'teal'] as const;

/** Stable colour per name, so the same person always gets the same colour. */
function accentFor(name: string): (typeof ACCENTS)[number] {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.codePointAt(0)!) >>> 0;
  return ACCENTS[hash % ACCENTS.length]!;
}

function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = words[0]?.[0] ?? '';
  const last = words.length > 1 ? (words.at(-1)?.[0] ?? '') : '';
  return (first + last).toUpperCase();
}

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Full name. Used for the accessible name, the initials and the fallback colour. */
  name: string;
  /** Image URL. Falls back to initials while loading or if it fails. */
  src?: string;
  /** `xs` 24 · `sm` 32 · `md` 40 · `lg` 56 · `xl` 72 px. */
  size?: AvatarSize;
  /** Circles for people, squares for teams, projects and products. */
  shape?: 'circle' | 'square';
}

/** Represents a person or entity with a photo or their initials. */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { name, src, size = 'md', shape = 'circle', className, ...rest },
  ref,
) {
  const [failedSrc, setFailedSrc] = useState<string | undefined>(undefined);
  const showImage = src !== undefined && failedSrc !== src;

  return (
    <span
      ref={ref}
      role="img"
      aria-label={name}
      className={cx(
        'nusa-avatar',
        `nusa-avatar--${size}`,
        `nusa-avatar--${shape}`,
        `nusa-avatar--${accentFor(name)}`,
        className,
      )}
      {...rest}
    >
      {showImage ? (
        <img className="nusa-avatar__image" src={src} alt="" onError={() => setFailedSrc(src)} />
      ) : (
        <span aria-hidden="true">{initialsOf(name)}</span>
      )}
    </span>
  );
});

export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Show at most this many avatars; the rest collapse into a "+N" counter. */
  max?: number;
  /** Size applied to every avatar in the group. */
  size?: AvatarSize;
  /** `Avatar` elements. */
  children: ReactNode;
}

/** A stack of overlapping avatars for a set of people. */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { max = 4, size = 'md', className, children, ...rest },
  ref,
) {
  const avatars = Children.toArray(children).filter(isValidElement) as ReactElement<AvatarProps>[];
  const visible = avatars.slice(0, max);
  const hidden = avatars.slice(max);

  return (
    <div ref={ref} role="group" className={cx('nusa-avatar-group', className)} {...rest}>
      {visible.map((avatar) => cloneElement(avatar, { size }))}
      {hidden.length > 0 ? (
        <span
          role="img"
          aria-label={`${hidden.length} more: ${hidden.map((a) => a.props.name).join(', ')}`}
          className={cx(
            'nusa-avatar',
            `nusa-avatar--${size}`,
            'nusa-avatar--circle',
            'nusa-avatar--more',
          )}
        >
          <span aria-hidden="true">+{hidden.length}</span>
        </span>
      ) : null}
    </div>
  );
});

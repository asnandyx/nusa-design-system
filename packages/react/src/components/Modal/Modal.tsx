import { forwardRef, useEffect, useId, useImperativeHandle, useRef } from 'react';
import type { DialogHTMLAttributes, MouseEvent, ReactNode, SyntheticEvent } from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import '../../styles/base.css';
import './Modal.css';

export interface ModalProps extends Omit<
  DialogHTMLAttributes<HTMLDialogElement>,
  'title' | 'open' | 'onClose'
> {
  /** Whether the modal is shown. */
  open: boolean;
  /** Called when the user asks to close it: Escape, the close button or the backdrop. */
  onClose: () => void;
  /** Heading of the modal. Names the dialog for assistive technology. */
  title: ReactNode;
  /** Supporting sentence under the title. */
  description?: ReactNode;
  /** Actions, right-aligned. On phones they stack full-width with the primary action on top. */
  footer?: ReactNode;
  /** Maximum width: `sm` 400 · `md` 560 · `lg` 800 px. Always fits the viewport. */
  size?: 'sm' | 'md' | 'lg';
  /** Close when the backdrop is clicked. Turn off for forms that must not be lost by accident. */
  closeOnBackdrop?: boolean;
  /** Accessible name of the close button. */
  closeLabel?: string;
}

/**
 * A dialog that interrupts the page for a focused task or decision.
 *
 * Built on the native `<dialog>`: the browser traps focus, makes the page behind inert, closes
 * on Escape and restores focus on close. On phones it docks to the bottom edge as a sheet.
 */
export const Modal = forwardRef<HTMLDialogElement, ModalProps>(function Modal(
  {
    open,
    onClose,
    title,
    description,
    footer,
    size = 'md',
    closeOnBackdrop = true,
    closeLabel = 'Close',
    className,
    children,
    ...rest
  },
  forwardedRef,
) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useImperativeHandle(forwardedRef, () => dialogRef.current as HTMLDialogElement, []);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    // The click handler only detects clicks on the backdrop. Its keyboard equivalent is Escape,
    // handled by onCancel below.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
    <dialog
      ref={dialogRef}
      className={cx('nusa-modal', `nusa-modal--${size}`, className)}
      aria-labelledby={titleId}
      aria-describedby={description != null ? descriptionId : undefined}
      // Escape: let React state stay the single source of truth.
      onCancel={(event: SyntheticEvent<HTMLDialogElement>) => {
        event.preventDefault();
        onClose();
      }}
      // The surface covers the whole dialog box, so a click that lands on the <dialog> itself
      // can only have come from the backdrop.
      onClick={(event: MouseEvent<HTMLDialogElement>) => {
        if (closeOnBackdrop && event.target === event.currentTarget) onClose();
      }}
      {...rest}
    >
      <div className="nusa-modal__surface">
        <header className="nusa-modal__header">
          <h2 id={titleId} className="nusa-modal__title">
            {title}
          </h2>
          <IconButton
            className="nusa-modal__close"
            icon={<Icon name="close" />}
            label={closeLabel}
            onClick={onClose}
          />
        </header>
        <div className="nusa-modal__body">
          {description != null ? (
            <p id={descriptionId} className="nusa-modal__description">
              {description}
            </p>
          ) : null}
          {children}
        </div>
        {footer != null ? <footer className="nusa-modal__footer">{footer}</footer> : null}
      </div>
    </dialog>
  );
});

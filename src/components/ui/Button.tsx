import type { ButtonHTMLAttributes } from 'react';

type TButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

/** Base UI button. Defaults to `type="button"`; extra classes are appended to `.btn`. */
export function Button({ className, type = 'button', ...props }: TButtonProps) {
  return <button className={className ? `btn ${className}` : 'btn'} type={type} {...props} />;
}

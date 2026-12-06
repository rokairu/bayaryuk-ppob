interface Props { message: string; }
export function Toast({ message }: Props) { return <div className={message ? 'toast visible' : 'toast'} role="status" aria-live="polite">{message}</div>; }

export function Arrow({ direction = 'out' }) {
  return (
    <svg
      className={'arrow ' + direction}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  );
}

export function Eye() {
  return (
    <svg
      className="eye"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="3.8"
      strokeLinecap="round"
    >
      <path d="M7 18Q24 36 41 18M13 24L8 30M20 27L18 34M28 27L30 34M35 24L40 30" />
    </svg>
  );
}

export function Device({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      {name === 'Windows' ? (
        <path d="M2 2h9.2v9.2H2zm10.8 0H22v9.2h-9.2zM2 12.8h9.2V22H2zm10.8 0H22V22h-9.2z" />
      ) : (
        <>
          <path
            d="M1 18a11 11 0 0 1 22 0Z M8.3 13a1.15 1.15 0 1 0-2.3 0 1.15 1.15 0 1 0 2.3 0 M18 13a1.15 1.15 0 1 0-2.3 0 1.15 1.15 0 1 0 2.3 0"
            fillRule="evenodd"
          />
          <path
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinecap="round"
            d="m6.7 9-2.3-4m13 4 2.3-4"
          />
        </>
      )}
    </svg>
  );
}

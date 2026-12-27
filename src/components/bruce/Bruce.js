import React from "react";

export default function Bruce({className}) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 220"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M91 128c20 20 36 48 45 78-20-15-38-31-58-58z" fill="#1674c8" />
      <path d="M101 124c27 18 47 40 61 67-23-10-46-22-72-47z" fill="#f3c542" />
      <path
        d="M77 72c-24 3-40 23-38 48 2 28 21 48 48 51 25 3 47-14 50-39 4-28-15-54-40-59-7-2-13-2-20-1z"
        fill="#1474c8"
      />
      <path
        d="M72 83c-19-17-21-43-7-61C78 4 105 5 121 21c18 17 19 42 4 59-13 15-36 19-53 3z"
        fill="#1474c8"
      />
      <path
        d="M95 25c19-8 36 4 36 21 0 15-12 25-28 25-9-12-12-29-8-46z"
        fill="#fff3df"
      />
      <path
        d="M117 39c20-8 34-1 30 11-4 14-18 24-31 25 6-10 8-23 1-36z"
        fill="#252532"
      />
      <path
        d="M106 34c7 2 11 7 11 13-4-4-8-5-13-5m-2 13c8 0 14 4 17 10-7-4-12-4-18-2"
        fill="none"
        stroke="#252532"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="110" cy="31" r="4.5" fill="#f3c542" />
      <circle cx="111" cy="31" r="2" fill="#171821" />
      <path
        d="M81 91c-17 8-24 26-16 44 9 18 31 28 49 20 18-8 25-29 15-45-9-16-31-26-48-19z"
        fill="#f3c542"
      />
      <g className="bruce-wing">
        <path
          d="M74 91c-22 4-34 24-27 43 7 19 29 29 47 18 17-10 19-33 5-49-6-8-15-13-25-12z"
          fill="#07539c"
        />
        <path
          d="M55 116c13 2 24 9 32 19m-35-6c12 2 21 8 29 17m-13-49c10 5 18 12 23 22"
          fill="none"
          stroke="#48a8e8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M66 145c12 5 25 3 35-5"
          fill="none"
          stroke="#f3c542"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>
      <path
        d="M79 159c-6 3-10 7-12 12m12-12 5 8m7-7c-5 3-8 6-10 10m10-10 5 6"
        fill="none"
        stroke="#383443"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const paths = {
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 21v-2a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v2',
  down: 'm6 9 6 6 6-6',
  up: 'm6 15 6-6 6 6',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 11v5m0-9v.25',
  plus: 'M5 12h14M12 5v14',
  minus: 'M5 12h14',
  close: 'm6 6 12 12M6 18 18 6',
  time: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM12 6v6l4 2',
  timer: 'M20.5 14a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM10 2h4m-2 0v3m6 3 2-2m-8 8 3-4',
  glass: 'M6 3h12l1 7a7 7 0 0 1-14 0l1-7ZM5.5 9c5-3 8 3 13 0M12 17v4m-4 0h8',
  shield: 'M12 2 3.5 5.5v6c0 5 4 8.5 8.5 10.5 4.5-2 8.5-5.5 8.5-10.5v-6L12 2Zm-3.5 9.5 2.5 2.6 4.8-5',
  reset: 'M3 11a9 9 0 1 1 2 7M3 4v7h7',
  edit: 'm16 4 4 4M4 16 17 3a2.8 2.8 0 0 1 4 4L8 20l-5 1Z',
  log: 'M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3M9 3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3H9ZM8 11h8m-8 5h5',
}

export default function Icon({ name, size = 20 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
    <path d={paths[name]} />
  </svg>
}

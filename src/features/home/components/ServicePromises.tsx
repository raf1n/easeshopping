const PROMISES = [
  { title: 'One delivery price', text: 'The same for every order' },
  { title: 'Easy returns', text: 'Within 30 days' },
  { title: 'Safe payment', text: 'Card, bKash or cash on delivery' },
  { title: 'Checked sellers', text: 'Every shop is approved by us' },
];

export function ServicePromises() {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-4">
      {PROMISES.map(({ title, text }) => (
        <li key={title}>
          <span className="block font-semibold">{title}</span>
          <span className="text-muted">{text}</span>
        </li>
      ))}
    </ul>
  );
}

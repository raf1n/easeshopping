import { FiPackage, FiRotateCcw, FiShield, FiTruck } from 'react-icons/fi';

const PROMISES = [
  { Icon: FiTruck, title: 'One delivery price', text: 'The same for every order' },
  { Icon: FiRotateCcw, title: 'Easy returns', text: 'Within 30 days' },
  { Icon: FiShield, title: 'Safe payment', text: 'Card, bKash or cash on delivery' },
  { Icon: FiPackage, title: 'Checked sellers', text: 'Every shop is approved by us' },
];

export function ServicePromises() {
  return (
    <ul className="grid grid-cols-2 gap-6 bg-white p-6 lg:grid-cols-4 lg:px-10">
      {PROMISES.map(({ Icon, title, text }) => (
        <li key={title} className="flex items-center gap-4">
          <Icon size={30} aria-hidden className="shrink-0 text-brand" />
          <span>
            <span className="block text-[15px] font-bold">{title}</span>
            <span className="text-sm text-muted">{text}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

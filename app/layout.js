import './globals.css';

export const metadata = {
  title: 'Myung Sun Jang',
  description: 'Artist building observation systems for artistic practice.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

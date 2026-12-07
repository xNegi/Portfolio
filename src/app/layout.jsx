import './globals.css';

export const metadata = {
  title: 'Aryan Negi — Full-Stack Developer',
  description:
    'Portfolio of Aryan Negi, a full-stack developer crafting modern, functional web experiences.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

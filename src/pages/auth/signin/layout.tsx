export default function SigninLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <section className="w-full">{children}</section>;
}

export default function SignupLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <section className="w-full">{children}</section>;
}

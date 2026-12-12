export default function ProductsLayout({
  children,
  modal,
}: LayoutProps<"/products">) {
  return (
    <>
      {children}
      {modal}
    </>
  );
}

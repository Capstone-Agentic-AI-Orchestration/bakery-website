export interface AppProps {
  title?: string;
}

export function App({ title = 'bakery-website-web' }: AppProps) {
  return (
    <main>
      <h1>{title}</h1>
    </main>
  );
}

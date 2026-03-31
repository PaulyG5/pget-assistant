export const metadata = {
  title: 'PGET Executive Assistant',
  description: 'Private AI Executive Assistant for PG Executive Transport',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#0f0e0c' }}>
        {children}
      </body>
    </html>
  )
}

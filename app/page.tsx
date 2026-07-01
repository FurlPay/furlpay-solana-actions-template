export default function Home() {
  return (
    <main style={{ maxWidth: 640, margin: "80px auto", padding: "0 24px", lineHeight: 1.6 }}>
      <h1>⚡ Solana Actions template</h1>
      <p>
        This app serves spec-compliant <strong>Solana Actions</strong> so payment links unfurl
        into signable <strong>Blinks</strong> on X, Discord, and any Blink-aware client.
      </p>
      <ul>
        <li>
          <code>GET /actions.json</code> — client discovery rules
        </li>
        <li>
          <code>GET /api/actions/pay/&lt;orderId&gt;</code> — Blink metadata (icon, label, buttons)
        </li>
        <li>
          <code>POST /api/actions/pay/&lt;orderId&gt;?asset=USDC|SOL</code> — base64 transaction to sign
        </li>
      </ul>
      <p>
        Try it: paste <code>{"<your-domain>"}/api/actions/pay/demo_order</code> into{" "}
        <a href="https://dial.to" style={{ color: "#00E599" }}>
          dial.to
        </a>{" "}
        to render the Blink.
      </p>
    </main>
  );
}

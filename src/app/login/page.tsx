import { hasFamilySession } from "@/lib/auth";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const params = await searchParams;
  const alreadySignedIn = await hasFamilySession();
  const next = params.next?.startsWith("/") ? params.next : "/family/zeak";

  return (
    <section className="login-shell">
      <div className="login-panel">
        <p className="eyebrow">Family access</p>
        <h1>Private pages</h1>
        <p>Enter the family password to view protected projects and photos.</p>
        {alreadySignedIn ? <p className="success-text">You are already signed in.</p> : null}
        {params.error ? <p className="error-text">That password did not work.</p> : null}
        <form action="/api/family/login" method="post" className="login-form">
          <input type="hidden" name="next" value={next} />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
          <button className="button primary" type="submit">
            Unlock
          </button>
        </form>
      </div>
    </section>
  );
}

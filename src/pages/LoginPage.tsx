import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { PageMeta } from '../components/PageMeta';

export function LoginPage() {
  const { authReady, user, isStaff, settings, signInGoogle, signOutUser } = useSite();
  const [error, setError] = useState('');

  if (!authReady) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F7FA] text-sm text-slate-600">
        Checking authentication...
      </div>
    );
  }

  if (user && isStaff) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center px-6 py-16">
      <PageMeta
        title="Staff Login"
        description={`Authorised staff sign-in portal for ${settings.orgName}.`}
      />
      <div className="max-w-md w-full bg-white border border-slate-200 p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#16856B]">ImpactCore Administration</p>
          <h1 className="font-display text-3xl font-medium text-[#102B46]">Staff login</h1>
          {user && !isStaff ? (
            <p className="text-sm text-slate-600 leading-relaxed">
              Signed in as <span className="font-medium text-[#102B46]">{user.email}</span>. Ask an
              administrator to assign an Admin, Editor, or Viewer role to your account ID below:
            </p>
          ) : (
            <p className="text-sm text-slate-600 leading-relaxed">
              Sign in with your authorised Google account to manage content, branding, submissions,
              and user roles for {settings.orgName}.
            </p>
          )}
        </div>

        {user && !isStaff ? (
          <>
            <p className="text-xs font-mono-tabular bg-slate-100 border border-slate-200 p-3 break-all">
              {user.uid}
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="px-4 py-2 text-sm font-medium text-white bg-[#102B46]"
              >
                Sign out
              </button>
              <Link to="/" className="px-4 py-2 text-sm border border-slate-300 text-[#102B46]">
                Public website
              </Link>
            </div>
          </>
        ) : (
          <>
            {error && <p className="text-xs text-red-700">{error}</p>}
            <button
              type="button"
              onClick={async () => {
                setError('');
                try {
                  await signInGoogle();
                } catch {
                  setError('Sign-in was cancelled or blocked. Please try again.');
                }
              }}
              className="w-full py-3 text-sm font-medium text-white"
              style={{ backgroundColor: 'var(--brand-primary)' }}
            >
              Continue with Google
            </button>
            <Link to="/" className="inline-flex items-center gap-2 text-xs text-slate-600 hover:text-[#102B46]">
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to public website
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

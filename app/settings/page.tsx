import { Sidebar } from '@/components/Sidebar';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-slate-950/80 px-4 py-6 text-slate-100 sm:px-6 lg:px-10">
      <div className="mx-auto grid max-w-[1600px] gap-8 xl:grid-cols-[18rem_1fr]">
        <Sidebar />
        <main className="space-y-6">
          <Navbar />
          <section className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Settings</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Workspace preferences</h1>
              </div>
              <Button variant="secondary">Save changes</Button>
            </div>
          </section>

          <div className="grid gap-6 xl:grid-cols-2">
            <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
              <h2 className="text-xl font-semibold text-white">Account</h2>
              <div className="mt-6 space-y-4">
                {[
                  { label: 'Email', value: 'alex.mercer@dailyflow.io' },
                  { label: 'Plan', value: 'Pro' },
                  { label: 'Timezone', value: 'GMT+1' },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl bg-slate-950/80 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className="font-semibold text-white">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
              <h2 className="text-xl font-semibold text-white">Workspace</h2>
              <div className="mt-6 space-y-4">
                {[
                  { label: 'Notifications', value: 'Enabled' },
                  { label: 'Auto-sync', value: 'On' },
                  { label: 'Weekly summary', value: 'Sent every Monday' },
                ].map((item) => (
                  <div key={item.label} className="rounded-3xl bg-slate-950/80 p-5">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm text-slate-400">{item.label}</p>
                      <p className="font-semibold text-white">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card rounded-[2rem] border border-white/10 p-6 shadow-soft">
            <h2 className="text-xl font-semibold text-white">Security</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Data encryption</p>
                    <p className="text-sm text-slate-500">Your workspace is secured with premium encryption standards.</p>
                  </div>
                  <Button variant="secondary" size="sm">Review</Button>
                </div>
              </div>
              <div className="rounded-3xl bg-slate-950/80 p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Two-factor auth</p>
                    <p className="text-sm text-slate-500">Protect access with an extra security layer.</p>
                  </div>
                  <Button variant="default" size="sm">Enable</Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

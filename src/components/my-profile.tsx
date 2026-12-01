type MyProfileProps = { name: string; email: string; contact: string; };
export function MyProfile({ name, email, contact }: MyProfileProps) {
  return (
    <article className="rounded-xl border border-slate-200 p-4 shadow-sm">
      <h3 className="font-semibold">Name: {name}</h3>
      <p className="text-sm text-slate-500">Email: {email}, Contact: {contact}</p>
    </article>
  );
}
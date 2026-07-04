export default function StarField() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-void">
      <div className="absolute inset-0 star-field opacity-70" />
      <div
        className="absolute -top-40 -right-40 w-96 h-96 rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D4A24C 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
        style={{ background: 'radial-gradient(circle, #6B6486 0%, transparent 70%)' }}
      />
    </div>
  );
}

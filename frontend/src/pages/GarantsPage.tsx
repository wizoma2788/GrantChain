export function GrantsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Explore Grants</h1>
        <p className="text-gray-500">
          Discover open grants and apply to contribute to the Stellar ecosystem.
        </p>
      </div>
      {/* TODO: Implement grant listing — see issue #1 */}
      <div className="flex min-h-[400px] items-center justify-center rounded-2xl border-2 border-dashed border-gray-200">
        <p className="text-sm text-gray-400">
          Grant listing coming soon — tracked in issue #1
        </p>
      </div>
    </div>
  );
}
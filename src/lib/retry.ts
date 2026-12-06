/**
 * A loader (a dynamic import, say) that shares one load between its callers and, after a failure, tries again on the
 * next call. React.lazy keeps a failed import for good, so a chunk that failed once (offline, or replaced by a
 * deploy) could only come back with a reload.
 */
export function retrying<T>(load: () => Promise<T>): () => Promise<T> {
  let pending: Promise<T> | null = null;
  return () =>
    (pending ??= load().catch((err: unknown) => {
      pending = null;
      throw err;
    }));
}

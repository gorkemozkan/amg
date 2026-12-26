type SignedUrl = { path: string | null; signedUrl: string | null };

/** Leaves out files that could not be found. */
export function toUrlsByPath(signedUrls: SignedUrl[]): Record<string, string> {
  return Object.fromEntries(
    signedUrls.flatMap(({ path, signedUrl }) =>
      path && signedUrl ? [[path, signedUrl]] : [],
    ),
  );
}

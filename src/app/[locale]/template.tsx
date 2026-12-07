import { PageEnter } from '@src/components/shared/motion';

/** Re-mounts on every navigation, so each page after the first slides up into place. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageEnter>{children}</PageEnter>;
}

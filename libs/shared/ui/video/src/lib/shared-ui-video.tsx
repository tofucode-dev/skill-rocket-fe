import { FC } from 'react';

/* eslint-disable-next-line */
export interface SharedUiVideoProps {
  className?: string;
  src: string;
}

export const SharedUiVideo: FC<SharedUiVideoProps> = ({ className, src }) => {
  return <video className={className} src={src} autoPlay muted loop />;
};

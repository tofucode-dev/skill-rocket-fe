import React, { FC } from 'react';
import { Box, Popper } from '@mui/material';
import { useSpring, animated } from 'react-spring';

/* eslint-disable-next-line */
export interface SharedUiPopperProps {
  open: boolean;
  className?: string;
  anchorEl?: HTMLElement | null;
}

interface FadeProps {
  children?: React.ReactElement;
  in?: boolean;
  onEnter?: () => void;
  onExited?: () => void;
  className?: string;
}

const Fade = React.forwardRef<HTMLDivElement, FadeProps>(function Fade(
  props,
  ref
) {
  const { in: open, children, onEnter, onExited, className, ...other } = props;
  const style = useSpring({
    from: { opacity: 0 },
    to: { opacity: open ? 1 : 0 },
    onStart: () => {
      if (open && onEnter) {
        onEnter();
      }
    },
    onRest: () => {
      if (!open && onExited) {
        onExited();
      }
    }
  });

  return (
    <animated.div ref={ref} style={style} className={className} {...other}>
      {children}
    </animated.div>
  );
});

export const SharedUiPopper: FC<SharedUiPopperProps> = ({
  children,
  open,
  className,
  anchorEl
}) => {
  return (
    <Popper open={open} transition anchorEl={anchorEl}>
      {({ TransitionProps }) => (
        <Fade {...TransitionProps} className={className}>
          <Box sx={{ border: 1, p: 1, bgcolor: 'background.paper' }}>
            {children}
          </Box>
        </Fade>
      )}
    </Popper>
  );
};

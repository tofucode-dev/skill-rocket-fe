import styled from 'styled-components';
import { FC, useRef, useState } from 'react';
import { ICommonProps, IGameSelectOption } from '@skill-rocket-fe/shared/types';
import { animated, useSpring } from 'react-spring';
import { DropdownArrowIcon } from '@skill-rocket-fe/shared/ui/icons';
import { fontWhite } from '@skill-rocket-fe/shared/theme';

/* eslint-disable-next-line */
export interface SharedUiGameSelectProps extends ICommonProps {
  options: IGameSelectOption[];
  value?: string;
  onChange?: (option: IGameSelectOption) => void;
}

const StyledSharedUiGameSelect = styled.div`
  position: relative;
  height: 100%;
`;
const SelectedOption = styled.div`
  display: flex;
  height: 100%;
  width: 300px;
  &:before {
    content: '';
    height: 100%;
    width: 100%;
    position: absolute;
    //box-shadow: 0 -10px 20px 0px #0a0b23 inset, 0px 12px 20px 0px #241f3f inset;
    box-shadow: 0 0 4px 4px ${(props) => props.theme.palette.background.paper}
      inset;
  }
  & img {
    border-radius: 4px;
    box-shadow: 0 0 8px 8px white inset;
    height: inherit;
    width: inherit;
  }

  &:hover {
    cursor: pointer;
  }
`;
const AnimatedOptionsDrawer = styled(animated.div)`
  top: 80px;
  position: absolute;
  width: 300px;
  z-index: 1000;
`;

const Option = styled.div`
  height: 80px;
  width: 300px;
  display: flex;
  &:hover {
    cursor: pointer;
  }
  & img {
    border-radius: 4px;
    height: inherit;
    width: inherit;
  }
`;

const DrawerIcon = styled.div<{ isToggled: boolean }>`
  position: absolute;
  top: 30px;
  right: 30px;
  pointer-events: none;
  transform: ${({ isToggled }) =>
    isToggled ? 'rotate(-180deg) translateY(10px)' : 'none'};
  transition: transform 100ms;
  color: ${fontWhite};
`;

export const SharedUiGameSelect: FC<SharedUiGameSelectProps> = ({
  className,
  value,
  onChange,
  options
}) => {
  const [isToggled, setToggle] = useState(false);
  const drawerRef = useRef(null);

  const animatedDrawerProps = useSpring({
    height: isToggled ? options.length * 80 : 0,
    opacity: isToggled ? 1 : 0,
    display: isToggled ? 'block' : 'none',
    delay: 100
  });

  const openDrawer = () => {
    setToggle(true);
  };

  const closeDrawer = (event: any) => {
    if ((event?.relatedTarget as HTMLElement)?.tagName !== 'IMG') {
      setToggle(false);
    }
  };

  const handleClick = (option: IGameSelectOption) => {
    onChange && onChange(option);
    setToggle(false);
  };

  return (
    <StyledSharedUiGameSelect className={className}>
      <SelectedOption onMouseEnter={openDrawer} onMouseOut={closeDrawer}>
        {options.find((option) => option.value === value)?.image}
      </SelectedOption>
      <DrawerIcon isToggled={isToggled}>
        <DropdownArrowIcon />
      </DrawerIcon>
      <AnimatedOptionsDrawer
        ref={drawerRef}
        style={animatedDrawerProps}
        onMouseLeave={closeDrawer}
      >
        {options.map((option) => (
          <Option key={option.value} onClick={() => handleClick(option)}>
            {option.image}
          </Option>
        ))}
      </AnimatedOptionsDrawer>
    </StyledSharedUiGameSelect>
  );
};

import styled from 'styled-components';
import {
  Step,
  StepContent,
  StepLabel,
  Stepper,
  Typography
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { FC } from 'react';
import Login from './spirit-kindred.jpeg';

/* eslint-disable-next-line */
export interface LandingPageFeatureHowItWorksProps {}

const StyledLandingPageFeatureHowItWorks = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  flex-direction: column;
  width: 100%;
  padding: 1rem 3rem 1rem 3rem;
`;

const Row = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 3rem;
  width: 100%;
`;

const StyledImageContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: 4px;
  overflow: hidden;
`;

const StyledImage = styled.img`
  width: 100%;
  height: 100%;
`;

const StyledStepper = styled(Stepper)`
  width: 100%;
`;

export const LandingPageFeatureHowItWorks: FC<
  LandingPageFeatureHowItWorksProps
> = () => {
  const { t } = useTranslation();

  const steps = [
    {
      label: t('howItWorks.step1'),
      description: t('howItWorks.step1Description')
    },
    {
      label: t('howItWorks.step2'),
      description: t('howItWorks.step2Description')
    },
    {
      label: t('howItWorks.step3'),
      description: t('howItWorks.step3Description')
    }
  ];

  return (
    <StyledLandingPageFeatureHowItWorks>
      <Typography
        sx={{ alignSelf: 'center', marginBottom: '2rem' }}
        variant={'h4'}
      >
        {t('howItWorks.howItWorks')}
      </Typography>
      <Row>
        <StyledImageContainer>
          <StyledImage src={Login} alt='login' />
        </StyledImageContainer>
        <StyledStepper orientation='vertical' connector={null}>
          {steps.map((step) => (
            <Step key={step.label} active>
              <StepLabel StepIconProps={{ sx: { fontSize: '2rem' } }}>
                <Typography
                  fontWeight={800}
                  variant={'h5'}
                  sx={{ paddingLeft: '0.5rem' }}
                >
                  {step.label}
                </Typography>
              </StepLabel>
              <StepContent
                sx={(theme) => ({
                  padding: '0rem 0.5rem 0.5rem 2.2rem',
                  color: theme.palette.text.secondary
                })}
              >
                <Typography
                  variant={'body2'}
                  fontWeight={'bold'}
                  sx={{ lineHeight: '2rem' }}
                >
                  {step.description}
                </Typography>
              </StepContent>
            </Step>
          ))}
        </StyledStepper>
      </Row>
    </StyledLandingPageFeatureHowItWorks>
  );
};

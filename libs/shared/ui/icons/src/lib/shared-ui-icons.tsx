import { FC } from 'react';

export interface DropdownArrowIconProps {
  className?: string;
}

export const DropdownArrowIcon: FC<DropdownArrowIconProps> = ({
  className
}) => {
  return (
    <svg
      className={className}
      width='31'
      height='19'
      viewBox='0 0 31 19'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M3.6425 0L15.5 11.7436L27.3575 0L31 3.61538L15.5 19L0 3.61538L3.6425 0Z'
        fill='currentColor'
      />
    </svg>
  );
};

export const UploadIcon = () => {
  return (
    <svg
      width='10'
      height='12'
      viewBox='0 0 10 12'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M9.375 10.3942H0.625C0.279948 10.3942 0 10.6744 0 11.0197C0 11.3864 0.279948 11.6676 0.625 11.6676H9.375C9.72005 11.6676 10 11.3874 10 11.0421C10 10.6963 9.72135 10.3942 9.375 10.3942ZM2.12161 4.5921L4.375 2.19626V8.54001C4.375 8.88532 4.65495 9.16631 5 9.16631C5.34505 9.16631 5.625 8.88532 5.625 8.54001V2.19626L7.87839 4.59158C8.0026 4.7223 8.16667 4.78741 8.33333 4.78741C8.48713 4.78741 8.64089 4.73121 8.76146 4.6172C9.01292 4.38105 9.025 3.98517 8.78831 3.73361L5.45497 0.189336C5.21898 -0.063112 4.78102 -0.063112 4.54508 0.189336L1.21174 3.73361C0.975 3.98533 0.98724 4.38116 1.23854 4.61814C1.48932 4.85512 1.8849 4.82126 2.12161 4.5921Z'
        fill='currentColor'
      />
    </svg>
  );
};

export const BadgeIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M14.5 12.59L15.4 16.47L12 14.42L8.6 16.47L9.5 12.6L6.5 10.01L10.46 9.67L12 6.02L13.54 9.66L17.5 10L14.5 12.59ZM12 3.19L19 6.3V11C19 15.52 16.02 19.69 12 20.93C7.98 19.69 5 15.52 5 11V6.3L12 3.19ZM12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1Z'
        fill='currentColor'
      />
    </svg>
  );
};

export const FeaturedIcon = () => {
  return (
    <svg
      width='48'
      height='48'
      viewBox='0 0 48 48'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M38.96 24.7C35.82 16.54 24.64 16.1 27.34 4.23998C27.54 3.35998 26.6 2.67998 25.84 3.13998C18.58 7.41998 13.36 16 17.74 27.24C18.1 28.16 17.02 29.02 16.24 28.42C12.62 25.68 12.24 21.74 12.56 18.92C12.68 17.88 11.32 17.38 10.74 18.24C9.38 20.32 8 23.68 8 28.74C8.76 39.94 18.22 43.38 21.62 43.82C26.48 44.44 31.74 43.54 35.52 40.08C39.68 36.22 41.2 30.06 38.96 24.7ZM20.4 34.76C23.28 34.06 24.76 31.98 25.16 30.14C25.82 27.28 23.24 24.48 24.98 19.96C25.64 23.7 31.52 26.04 31.52 30.12C31.68 35.18 26.2 39.52 20.4 34.76Z'
        fill='url(#paint0_linear_205_2)'
      />
      <path
        d='M38.96 24.7C35.82 16.54 24.64 16.1 27.34 4.23998C27.54 3.35998 26.6 2.67998 25.84 3.13998C18.58 7.41998 13.36 16 17.74 27.24C18.1 28.16 17.02 29.02 16.24 28.42C12.62 25.68 12.24 21.74 12.56 18.92C12.68 17.88 11.32 17.38 10.74 18.24C9.38 20.32 8 23.68 8 28.74C8.76 39.94 18.22 43.38 21.62 43.82C26.48 44.44 31.74 43.54 35.52 40.08C39.68 36.22 41.2 30.06 38.96 24.7ZM20.4 34.76C23.28 34.06 24.76 31.98 25.16 30.14C25.82 27.28 23.24 24.48 24.98 19.96C25.64 23.7 31.52 26.04 31.52 30.12C31.68 35.18 26.2 39.52 20.4 34.76Z'
        fill='url(#paint1_linear_205_2)'
        style={{ mixBlendMode: 'multiply' }}
      />
      <defs>
        <linearGradient
          id='paint0_linear_205_2'
          x1='23.9963'
          y1='2.99188'
          x2='23.9963'
          y2='44.0016'
          gradientUnits='userSpaceOnUse'
        >
          <stop offset='0.0364583' stopColor='#FDD835' />
          <stop offset='0.375' stopColor='#DC4487' />
          <stop offset='0.645833' stopColor='#A73DFB' />
          <stop offset='0.822917' stopColor='#A73DFB' />
          <stop offset='0.994792' stopColor='#A73DFB' />
        </linearGradient>
        <linearGradient
          id='paint1_linear_205_2'
          x1='23.9963'
          y1='2.99188'
          x2='23.9963'
          y2='44.0016'
          gradientUnits='userSpaceOnUse'
        >
          <stop offset='0.20637' stopColor='#FDD835' />
          <stop offset='0.455629' stopColor='#EF3D8B' />
          <stop offset='0.802083' stopColor='#B834CE' />
          <stop offset='0.958333' stopColor='#BA6EF7' />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const UserIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM7.07 18.28C7.5 17.38 10.12 16.5 12 16.5C13.88 16.5 16.51 17.38 16.93 18.28C15.57 19.36 13.86 20 12 20C10.14 20 8.43 19.36 7.07 18.28ZM18.36 16.83C16.93 15.09 13.46 14.5 12 14.5C10.54 14.5 7.07 15.09 5.64 16.83C4.62 15.49 4 13.82 4 12C4 7.59 7.59 4 12 4C16.41 4 20 7.59 20 12C20 13.82 19.38 15.49 18.36 16.83V16.83ZM12 6C10.06 6 8.5 7.56 8.5 9.5C8.5 11.44 10.06 13 12 13C13.94 13 15.5 11.44 15.5 9.5C15.5 7.56 13.94 6 12 6ZM12 11C11.17 11 10.5 10.33 10.5 9.5C10.5 8.67 11.17 8 12 8C12.83 8 13.5 8.67 13.5 9.5C13.5 10.33 12.83 11 12 11Z'
        fill='currentColor'
      />
    </svg>
  );
};

export const EditIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04V7.04Z'
        fill='currentColor'
      />
    </svg>
  );
};

export const CancelIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M12 2C6.47 2 2 6.47 2 12C2 17.53 6.47 22 12 22C17.53 22 22 17.53 22 12C22 6.47 17.53 2 12 2ZM17 15.59L15.59 17L12 13.41L8.41 17L7 15.59L10.59 12L7 8.41L8.41 7L12 10.59L15.59 7L17 8.41L13.41 12L17 15.59Z'
        fill='currentColor'
      />
    </svg>
  );
};

export const DeleteIcon = () => {
  return (
    <svg
      width='24'
      height='24'
      viewBox='0 0 24 24'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <path
        d='M6 19C6 20.1 6.9 21 8 21H16C17.1 21 18 20.1 18 19V7H6V19ZM19 4H15.5L14.5 3H9.5L8.5 4H5V6H19V4Z'
        fill='currentColor'
      />
    </svg>
  );
};

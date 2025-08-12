import styled from 'styled-components';
import { FC } from 'react';
import { borderGray, formFieldHeight } from '@skill-rocket-fe/shared/theme';
import { Typography } from '@mui/material';
import { SharedFeatureDropzone } from '@skill-rocket-fe/shared/feature/dropzone';

/* eslint-disable-next-line */
export interface SharedUiProfilePictureFieldProps {
  title: string;
  imageId?: string;
  onImageChange?: (imageId: string) => void;
}

const StyledSharedUiProfilePictureField = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(${`${2 * formFieldHeight}px + 1rem`});
  margin-bottom: 1rem;
`;

const Dropzone = styled(SharedFeatureDropzone)`
  border: 1px solid ${borderGray};
  height: 100%;
  border-radius: 4px;
  overflow: hidden;
`;

const StyledImage = styled.img`
  height: 100%;
  width: 100%;
  object-fit: cover;
`;

export const SharedUiProfilePictureField: FC<
  SharedUiProfilePictureFieldProps
> = ({ title, imageId, onImageChange }) => {
  const handleImageIdChange = (newImageId: string) => {
    onImageChange && onImageChange(newImageId);
  };

  return (
    <StyledSharedUiProfilePictureField>
      {title && (
        <Typography sx={{ marginBottom: '10px' }} variant={'body2'}>
          {title}
        </Typography>
      )}
      <Dropzone
        background={
          imageId ? (
            <StyledImage src={`http://localhost:8080/api/files/${imageId}`} />
          ) : undefined
        }
        onError={(e) => console.error(e)}
        onSuccess={(newImageId) => handleImageIdChange(newImageId)}
      />
    </StyledSharedUiProfilePictureField>
  );
};

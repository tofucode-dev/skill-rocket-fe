import styled from 'styled-components';
import { FC } from 'react';
import { useDropzone } from 'react-dropzone';
import { api } from '@skill-rocket-fe/shared/api';
import { UploadIcon } from '@skill-rocket-fe/shared/ui/icons';
import { borderGray } from '@skill-rocket-fe/shared/theme';
import { useTranslation } from 'react-i18next';

/* eslint-disable-next-line */
export interface SharedFeatureDropzoneProps {
  onError: (errorMessage: string) => void;
  onSuccess: (id: string) => void;
  className?: string;
  background?: JSX.Element;
}

const getColor = (props: any) => {
  if (props.isDragAccept) {
    return props.theme.palette.success.light;
  }
  if (props.isFocused || props.isDragActive) {
    return '#fff8f8';
  }
  return borderGray;
};

const StyledSharedFeatureDropzone = styled.div`
  height: 100%;
  position: relative;
  cursor: pointer;
  border-color: ${(props) => getColor(props)};
  &:hover {
    border-color: #fff8f8;
  }
`;

const StyledUploadIconWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

const StyledInfoSection = styled.div`
  position: absolute;
  display: flex;
  height: 100%;
  width: 100%;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  svg {
    margin-right: 8px;
    width: 18px;
    height: 18px;
  }
`;

const Title = styled.div<{ background?: boolean }>`
  background: ${({ background }) => (background ? '#0000007F' : 'none')};
  font-weight: 500;
  font-size: 14px;
  border-radius: 4px;
  padding: 0.5rem;
  display: flex;
`;

export const SharedFeatureDropzone: FC<SharedFeatureDropzoneProps> = ({
  className,
  onError,
  onSuccess,
  background
}) => {
  const { t } = useTranslation();
  const { getRootProps, getInputProps, isFocused, isDragAccept, isDragActive } =
    useDropzone({
      multiple: false,
      noClick: false,
      noKeyboard: true,
      accept: {
        'image/jpeg': [],
        'image/png': []
      },
      onDrop: async (file) => {
        const formData = new FormData();
        formData.append('file', file[0]);
        if (file[0].size > 26214400) {
          onError && onError('File too big');
        } else {
          api
            .post('/files/upload', formData)
            .then((res) => {
              onSuccess(res.data.fileId);
            })
            .catch((error) => {
              onError(error?.response?.data?.message);
            });
        }
      }
    });

  return (
    <StyledSharedFeatureDropzone
      className={className}
      {...getRootProps({ isFocused, isDragAccept, isDragActive })}
    >
      <input {...getInputProps()} id='fileUpload' />
      <StyledInfoSection>
        <Title background={!!background}>
          <StyledUploadIconWrapper>
            <UploadIcon />
          </StyledUploadIconWrapper>
          {t('shared.uploadFile')}
        </Title>
      </StyledInfoSection>
      {background && background}
    </StyledSharedFeatureDropzone>
  );
};

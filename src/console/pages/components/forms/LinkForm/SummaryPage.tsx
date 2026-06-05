import { useState, useEffect } from 'react';

import { I18nNamespace } from '@config/config';
import { useWatchedSkupperResource } from '@hooks/useSkupperWatchResource';
import { Bullseye, Spinner, Content, ContentVariants, Flex, FlexItem } from '@patternfly/react-core';
import { CheckCircleIcon, ExclamationCircleIcon } from '@patternfly/react-icons';
import { useTranslation } from 'react-i18next';

import { useLinkForm } from './hooks/useLinkForm';

const WizardContentHeight = '400px';

export const SummaryPage = function () {
  const { t } = useTranslation(I18nNamespace);
  const {
    state: { name, fileName },
    setIsLoading: setExternalLoading,
    validated: error,
    setValidated
  } = useLinkForm();

  const [isLoading, setIsLoading] = useState(true);

  const { data: accessTokens, error: accessTokenError } = useWatchedSkupperResource({
    kind: 'AccessToken',
    isList: false,
    name: name || fileName
  });
  const accessToken = accessTokens?.[0]?.rawData;

  const { data: links } = useWatchedSkupperResource({ kind: 'Link', isList: false, name: name || fileName });
  const link = links?.[0]?.rawData;

  const hasStatus = accessToken?.status?.status || link?.status?.status;
  const isConfigured = link?.status?.conditions.find(({ type, status }) => type === 'Configured' && status === 'True');
  const hasError =
    accessToken?.status?.status === 'Error' ||
    (accessToken?.status?.status && link?.status?.status && link?.status?.status === 'Error');
  const errorMessage = link?.status?.status || accessToken?.status?.message;

  useEffect(() => {
    if (accessTokenError) {
      setIsLoading(false);
      setExternalLoading(false);
      setValidated('Generic error');
    }

    if (hasError) {
      setIsLoading(false);
      setExternalLoading(false);
      setValidated(errorMessage);
    }

    if (isConfigured) {
      setValidated(undefined);
      setIsLoading(false);
      setExternalLoading(false);

      return;
    }

    if (!hasStatus) {
      return;
    }
  }, [
    setValidated,
    setIsLoading,
    setExternalLoading,
    accessTokenError,
    isConfigured,
    hasError,
    hasStatus,
    errorMessage
  ]);

  if (isLoading) {
    return (
      <div style={{ height: WizardContentHeight }}>
        <Bullseye>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <Spinner />
            <p>{t('Creating link...Click Dismiss to leave the page')}</p>
          </div>
        </Bullseye>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ height: WizardContentHeight }}>
        <Bullseye>
          <Flex alignItems={{ default: 'alignItemsCenter' }} direction={{ default: 'column' }}>
            <FlexItem>
              <ExclamationCircleIcon size="xl" color="var(--pf-t--global--icon--color--status--danger--default)" />
            </FlexItem>

            <FlexItem>
              <Content style={{ textAlign: 'center' }}>
                <Content component={ContentVariants.h2} style={{ textAlign: 'center' }}>
                  {t('It seems there was an error while creating the link')}
                </Content>
                <Content component="p">{error}</Content>
              </Content>
            </FlexItem>
          </Flex>
        </Bullseye>
      </div>
    );
  }

  return (
    <div style={{ height: WizardContentHeight }}>
      <Bullseye>
        <Flex alignItems={{ default: 'alignItemsCenter' }} direction={{ default: 'column' }}>
          <FlexItem>
            <CheckCircleIcon size="xl" color="var(--pf-t--global--icon--color--status--success--default)" />
          </FlexItem>

          <FlexItem>
            <Content>
              <Content component={ContentVariants.h2} style={{ textAlign: 'center' }}>
                {t('Link created')}
              </Content>
              <Content component="p">{t('Click Done to close the window')}</Content>
            </Content>
          </FlexItem>
        </Flex>
      </Bullseye>
    </div>
  );
};

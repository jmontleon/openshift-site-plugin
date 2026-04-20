import { I18nNamespace } from '@config/config';
import {
  Bullseye,
  EmptyState,
  EmptyStateBody,
  PageSection,
  EmptyStateVariant
} from '@patternfly/react-core';
import { LockIcon } from '@patternfly/react-icons';
import { useTranslation } from 'react-i18next';

const ErrorOldSkupperVersionPage = function () {
  const { t } = useTranslation(I18nNamespace);

  return (
    <PageSection hasBodyWrapper={false}>
      <Bullseye>
        <EmptyState  headingLevel="h4" icon={LockIcon}  titleText={t('Site Plugin Incompatibility')} variant={EmptyStateVariant.xl}>
          <EmptyStateBody>
            {t(
              'It appears that you are using an older version, and as a result, the Site Plugin is not accessible due to incompatibility issues. To resolve this, please upgrade to the latest version to ensure full functionality and compatibility with all site plugins.'
            )}
          </EmptyStateBody>
        </EmptyState>
      </Bullseye>
    </PageSection>
  );
};

export default ErrorOldSkupperVersionPage;

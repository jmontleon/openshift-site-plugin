import { useState } from 'react';

import { I18nNamespace } from '@config/config';
import {
  Bullseye,
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateBody,
  EmptyStateFooter,
  EmptyStateVariant,
  Modal,
  ModalBody,
  ModalHeader,
  ModalVariant
} from '@patternfly/react-core';
import { CubesIcon } from '@patternfly/react-icons';
import { useTranslation } from 'react-i18next';

import SiteForm from './components/forms/SiteForm';

const CreateSitePage = function () {
  const { t } = useTranslation(I18nNamespace);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Bullseye>
        <EmptyState variant={EmptyStateVariant.xl} titleText={t('No site configured')} headingLevel="h4" icon={CubesIcon}>
          <EmptyStateBody>
            {t('This namespace is not configured to be a site. Please create a site to get started.')}
          </EmptyStateBody>
          <EmptyStateFooter>
            <EmptyStateActions>
              <Button onClick={() => setIsOpen(true)}>{t('Create site')}</Button>
            </EmptyStateActions>
          </EmptyStateFooter>
        </EmptyState>
      </Bullseye>

      <Modal
        variant={ModalVariant.medium}
        isOpen={isOpen}
        aria-label="Form create site"
      >
        <ModalHeader title={t('Create site')} />
        <ModalBody>
          <SiteForm onCancel={() => setIsOpen(false)} />
        </ModalBody>
      </Modal>
    </>
  );
};

export default CreateSitePage;

import React from 'react';
import { useTranslation } from 'react-i18next';

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <li>
        <a href={href} className="text-gray-600 hover:text-green-600 transition-colors pb-1 border-b-2 border-transparent hover:border-green-500/50">
            {children}
        </a>
    </li>
);

export const Footer = () => {
    const { t } = useTranslation();

    return (
      <footer className="bg-lime-50/50 pt-20">
        <div className="container mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div className="md:col-span-2 lg:col-span-1">
                <h2 className="text-5xl font-bold text-gray-900">elite</h2>
                <p className="mt-4 text-gray-600">
                    <strong className="text-gray-800">{t('footer.address_label')}</strong> {t('footer.address_value')}
                </p>
                <p className="mt-2 text-gray-600">
                    <strong className="text-gray-800">{t('footer.contact_label')}</strong> {t('footer.contact_value')}
                </p>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-gray-800">{t('footer.explore_title')}</h3>
              <ul className="mt-4 space-y-3">
                <FooterLink href="#">{t('footer.explore_links.library')}</FooterLink>
                <FooterLink href="#">{t('footer.explore_links.trainers')}</FooterLink>
                <FooterLink href="#">{t('footer.explore_links.paths')}</FooterLink>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-gray-800">{t('footer.about_title')}</h3>
              <ul className="mt-4 space-y-3">
                <FooterLink href="#">{t('footer.about_links.intro')}</FooterLink>
                <FooterLink href="#">{t('footer.about_links.news')}</FooterLink>
                <FooterLink href="#">{t('footer.about_links.docs')}</FooterLink>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-bold text-gray-800">{t('footer.support_title')}</h3>
              <ul className="mt-4 space-y-3">
                <FooterLink href="#">{t('footer.support_links.contact')}</FooterLink>
                <FooterLink href="#">{t('footer.support_links.faq')}</FooterLink>
              </ul>
            </div>
          </div>
          <div className="text-center text-gray-500 py-8 mt-12 border-t border-gray-200">
            {t('footer.copyright')}
          </div>
        </div>
      </footer>
    );
};
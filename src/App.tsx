/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { HomeView } from './components/HomeView';
import {
  type AppView,
  MobileStickyBar,
  SiteFooter,
  SiteHeader,
  TopUtilityBar,
} from './components/Shell';
import { SupportView } from './components/SupportView';

export default function App() {
  const [view, setView] = useState<AppView>('home');
  const [supportTopicId, setSupportTopicId] = useState<string | undefined>(undefined);
  const [supportRef, setSupportRef] = useState<string | undefined>(undefined);

  function handleNavigate(nextView: AppView, sectionId?: string) {
    setView(nextView);

    window.setTimeout(() => {
      if (sectionId && sectionId !== 'top') {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 20);
  }

  function handleOpenSupportWithTopic(topicId: string, ref?: string) {
    setSupportTopicId(topicId);
    setSupportRef(ref);
    handleNavigate('support', 'support-composer');
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <TopUtilityBar />
      <SiteHeader view={view} onNavigate={handleNavigate} />

      {view === 'home' ? (
        <HomeView onOpenSupportWithTopic={handleOpenSupportWithTopic} />
      ) : (
        <SupportView initialTopicId={supportTopicId} initialRef={supportRef} />
      )}

      <SiteFooter onNavigate={handleNavigate} />
      <MobileStickyBar
        view={view}
        onOpenSupport={() => handleNavigate('support', 'support-composer')}
      />
    </div>
  );
}

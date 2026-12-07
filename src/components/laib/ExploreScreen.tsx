import {useAssistantContext} from './assistant/context'
import { useState } from 'react';
import { Compass, MapPin, ArrowUpLeft, ShieldCheck, LockKeyhole, Check, Navigation, ArrowRight } from 'lucide-react';
import { RouteHeading, DemoLabel } from './Layout';
import { ChestArt } from './Artwork';
import { GameExperience, Generation } from './Experience';
import type { Blueprint } from '../../mocks/blueprints';

export function ExploreScreen() {
  const [mode, setMode] = useState<'location' | 'intro' | 'loading' | 'game' | 'error'>('location');
  const [permission, setPermission] = useState<'idle' | 'pending' | 'denied' | 'outside' | 'unavailable'>('idle');
  const [demo, setDemo] = useState(false);
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [generationError, setGenerationError] = useState('');

  useAssistantContext('explore', { mode, permission, demo });

  function locate() {
    if (!navigator.geolocation) { setPermission('unavailable'); return; }
    setPermission('pending');
    navigator.geolocation.getCurrentPosition(
      () => setPermission('outside'),
      error => setPermission(error.code === 1 ? 'denied' : 'unavailable'),
      { timeout: 8000, enableHighAccuracy: false }
    );
  }

  async function startAdventure() {
    setMode('loading');
    setGenerationError('');
    setBlueprint(null);
    try {
      const response = await fetch('/api/experiences/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'explore',
          interest: 'fictional cultural treasure adventure',
          topic: 'سر بيت الثقافة: مغامرة خيالية من ثلاثة صناديق، كنز الحكايات والألوان والذاكرة. لا تنسب أي معلومة أو لغز إلى مكان حقيقي.',
          difficulty: 'medium',
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success || !data.blueprint) {
        throw new Error(data.message || 'تعذّر إنشاء المغامرة. حاول مرة أخرى.');
      }
      setBlueprint(data.blueprint as Blueprint);
      setMode('game');
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : 'حدث خطأ غير متوقع أثناء إنشاء المغامرة.');
      setMode('error');
    }
  }

  return (
    <main className="path-page page-width tone-explore">
      <RouteHeading tone="explore" eyebrow="LA’IB EXPLORE" title="الأماكن تخبّئ حكايات. اكتشفها." description="مغامرة ثقافية تُشعل فضولك. افتح الصناديق، اجمع الخيوط، واكشف السر." />
      {mode === 'location' ? (
        <div className="explore-entry">
          <div className="explore-arch"><div className="arch-lines" /><ChestArt /><span className="arch-title">لكل مكان<br /><strong>حكاية تنتظر.</strong></span><span className="arch-coordinate" dir="ltr">THE NEXT CHAPTER IS YOURS.</span></div>
          <div className="explore-location">
            <span className="section-kicker"><Compass size={17} /> رحلتك تبدأ من هنا</span>
            <h2>هل أنت قريب من المغامرة؟</h2>
            <p>نطلب الوصول إلى موقعك لاقتراح مغامرات قريبة. لا نحفظ الموقع في هذا العرض، ولا نعرض إحداثيات وهمية.</p>
            <div className="location-state" role="status"><MapPin size={25} /><div>
              <strong>{permission === 'pending' ? 'نبحث عن موقعك…' : permission === 'denied' ? 'لم يُسمح بالوصول إلى الموقع' : permission === 'outside' ? 'لا توجد وجهة حقيقية مرتبطة بالعرض' : permission === 'unavailable' ? 'تعذّر تحديد موقعك' : 'اكتشف ما حولك'}</strong>
              <p>{permission === 'denied' ? 'يمكنك تغيير إذن الموقع في المتصفح أو استخدام الوضع التجريبي.' : permission === 'outside' ? 'لا يمكن التحقق من القرب دون موقع وجهة موثّق. استخدم المغامرة التجريبية.' : permission === 'unavailable' ? 'تحقّق من إعدادات الموقع، أو ابدأ العرض التجريبي.' : 'الموقع يُستخدم فقط بعد موافقتك.'}</p>
            </div></div>
            <button className="button button-primary" disabled={permission === 'pending'} onClick={locate}><Navigation size={17} /> {permission === 'pending' ? 'جارٍ تحديد الموقع' : 'السماح بالوصول إلى الموقع'}</button>
            <div className="demo-invitation"><span className="demo-label">وضع تجريبي</span><h3>عِش «سر بيت الثقافة» من أي مكان</h3><p>محاكاة القرب من الوجهة. لا تحتاج إذن الموقع.</p><button className="button button-secondary" onClick={() => { setDemo(true); setMode('intro'); }}>جرّب المغامرة <ArrowUpLeft size={18} /></button></div>
            <p className="privacy-note"><ShieldCheck size={15} /> قرار المشاركة دائماً لك.</p>
          </div>
        </div>
      ) : mode === 'intro' ? (
        <div className="adventure-intro">
          <button className="text-button" onClick={() => setMode('location')}><ArrowRight size={17} /> العودة للاكتشاف</button>
          <DemoLabel />
          {demo && <span className="nearby-demo"><Check size={14} /> محاكاة: أنت بالقرب من بيت الثقافة</span>}
          <ChestArt />
          <span className="eyebrow">ثلاثة صناديق. حكاية واحدة.</span>
          <h2>سر بيت الثقافة</h2>
          <p>في بيتٍ خيالي للحكايات، ترك الراوي ثلاثة صناديق.<br />في كل صندوق لغز، وفي كل لغز خيط من الذاكرة.<br />هل تستطيع جمع الكنوز وإكمال الحكاية؟</p>
          <div className="intro-chests">{['كنز الحكايات', 'كنز الألوان', 'كنز الذاكرة'].map((s, i) => <span key={s}>{i === 0 ? <Compass /> : <LockKeyhole />}{s}</span>)}</div>
          <span className="small-note">مغامرة خيالية مولّدة، وليست معلومات موثّقة عن موقع حقيقي.</span>
          <button className="button button-primary" onClick={startAdventure}>ابدأ المغامرة <ArrowUpLeft size={18} /></button>
        </div>
      ) : mode === 'loading' ? (
        <Generation />
      ) : mode === 'error' ? (
        <Generation error={generationError} onRetry={startAdventure} />
      ) : blueprint ? (
        <GameExperience key={blueprint.id} blueprint={blueprint} onExit={() => setMode('intro')} />
      ) : null}
    </main>
  );
}

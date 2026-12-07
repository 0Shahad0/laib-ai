import {useAssistantContext} from './assistant/context'
import { useState } from 'react';
import { Compass, MapPin, ArrowUpLeft, ShieldCheck, LockKeyhole, Check, Navigation, ArrowRight, Building2, Camera } from 'lucide-react';
import { RouteHeading, DemoLabel } from './Layout';
import { ChestArt } from './Artwork';
import { GameExperience, Generation } from './Experience';
import type { Blueprint } from '../../mocks/blueprints';

const EXPLORE_SPOTS = {
  ground: [
    { id: 'ground-reception', name: 'منطقة الاستقبال', image: 'ground-reception.jpg' },
    { id: 'ground-cubes', name: 'المكعبات', image: 'ground-cubes.jpg' },
    { id: 'ground-wall', name: 'الجدار', image: 'ground-wall.jpg' },
  ],
  basement: [
    { id: 'basement-welcome1', name: 'منطقة الترحيب 1', image: 'basement-welcome1.jpg' },
    { id: 'basement-welcome2', name: 'منطقة الترحيب 2', image: 'basement-welcome2.jpg' },
    { id: 'basement-welcome3', name: 'منطقة الترحيب 3', image: 'basement-welcome3.jpg' },
    { id: 'basement-youth1', name: 'منطقة الشباب 1', image: 'basement-youth1.jpg' },
    { id: 'basement-youth2', name: 'منطقة الشباب 2', image: 'basement-youth2.jpg' },
  ],
} as const;

export function ExploreScreen() {
  const [mode, setMode] = useState<'location' | 'intro' | 'loading' | 'game' | 'error'>('location');
  const [permission, setPermission] = useState<'idle' | 'pending' | 'denied' | 'nearby' | 'outside' | 'unavailable'>('idle');
  const [demo, setDemo] = useState(false);
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [generationError, setGenerationError] = useState('');\n  const [floor, setFloor] = useState<'ground' | 'basement'>('ground');\n  const [selectedSpot, setSelectedSpot] = useState('');

  useAssistantContext('explore', { mode, permission, demo });

  function locate() {
    if (!navigator.geolocation) { setPermission('unavailable'); return; }
    setPermission('pending');
    navigator.geolocation.getCurrentPosition(
      position => {
        const targetLat = 27.4823537;
        const targetLng = 41.7056153;
        const toRad = (value: number) => value * Math.PI / 180;
        const dLat = toRad(position.coords.latitude - targetLat);
        const dLng = toRad(position.coords.longitude - targetLng);
        const a = Math.sin(dLat / 2) ** 2
          + Math.cos(toRad(targetLat)) * Math.cos(toRad(position.coords.latitude)) * Math.sin(dLng / 2) ** 2;
        const distance = 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        const accurateEnough = position.coords.accuracy <= 500;
        setPermission(accurateEnough && distance <= 750 ? 'nearby' : 'outside');
        if (accurateEnough && distance <= 250) setDemo(false);
      },
      error => setPermission(error.code === 1 ? 'denied' : 'unavailable'),
      { timeout: 12000, maximumAge: 0, enableHighAccuracy: true }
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
          topic: `مغامرة بيت الثقافة في حائل، الدور ${floor === 'ground' ? 'الأرضي G' : 'القبو B'}، الموقع المختار ${EXPLORE_SPOTS[floor].find(spot => spot.id === selectedSpot)?.name || selectedSpot}. أنشئ ثلاثة ألغاز اختيار من متعدد مستوحاة من فكرة الاستكشاف الثقافي، دون اختلاق معلومات واقعية عن المبنى أو وصف الموقع المختار كحقيقة غير متحققة.`,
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
              <strong>{permission === 'pending' ? 'نبحث عن موقعك…' : permission === 'denied' ? 'لم يُسمح بالوصول إلى الموقع' : permission === 'nearby' ? 'أنت بالقرب من بيت الثقافة!' : permission === 'outside' ? 'أنتِ خارج نطاق بيت الثقافة' : permission === 'unavailable' ? 'تعذّر تحديد موقعك' : 'اكتشف ما حولك'}</strong>
              <p>{permission === 'denied' ? 'يمكنك تغيير إذن الموقع في المتصفح أو استخدام الوضع التجريبي.' : permission === 'nearby' ? 'تم التحقق من قربك من الوجهة. يمكنك بدء المغامرة.' : permission === 'outside' ? 'اقتربي من بيت الثقافة في حائل وحاولي مرة أخرى. نحتاج دقة موقع جيدة للتحقق.' : permission === 'unavailable' ? 'تحقّقي من إعدادات الموقع، أو ابدئي العرض التجريبي.' : 'الموقع يُستخدم فقط بعد موافقتك.'}</p>
            </div></div>
            <button className="button button-primary" disabled={permission === 'pending'} onClick={locate}><Navigation size={17} /> {permission === 'pending' ? 'جارٍ تحديد الموقع' : 'السماح بالوصول إلى الموقع'}</button>
            {permission === 'nearby' && <button className="button button-primary" onClick={() => { setDemo(false); setMode('intro'); }}>ابدئي مغامرة بيت الثقافة <ArrowUpLeft size={18} /></button>}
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

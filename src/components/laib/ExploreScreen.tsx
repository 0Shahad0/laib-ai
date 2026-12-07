import { useAssistantContext } from './assistant/context';
import { useMemo, useState } from 'react';
import { Compass, MapPin, Navigation, ShieldCheck, Check, LocateFixed, Landmark, BookOpen, Sparkles } from 'lucide-react';
import { RouteHeading } from './Layout';
import { GameExperience, Generation } from './Experience';
import type { Blueprint } from '../../mocks/blueprints';

type ExplorePlace = {
  id: string;
  name: string;
  kind: string;
  description: string;
  latitude: number;
  longitude: number;
  radius: number;
  facts: string;
  image: { src: string; alt: string; credit: string; sourceUrl: string; licenseLabel: string; licenseUrl: string };
};

const HAIL_PLACES: ExplorePlace[] = [
  {
    id: 'aarif-fort',
    name: 'قلعة أعيرف',
    kind: 'معلم تاريخي',
    description: 'قلعة حجرية وطينية فوق مرتفع يطل على مدينة حائل.',
    image: { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/قلعة%20عيرف.jpg?width=1280', alt: 'صورة حقيقية لقلعة أعيرف في حائل', credit: 'هيئة التراث', sourceUrl: 'https://commons.wikimedia.org/wiki/File:قلعة_عيرف.jpg', licenseLabel: 'إذن إعادة استخدام موثق عبر Wikimedia Commons', licenseUrl: 'https://commons.wikimedia.org/wiki/File:قلعة_عيرف.jpg' },
    latitude: 27.51711,
    longitude: 41.70332,
    radius: 250,
    facts: 'قلعة أعيرف تقع وسط مدينة حائل فوق مرتفع يشرف على المدينة. بُنيت عام 1840م من الحجر والطين كحصن دفاعي لحماية المدينة من جهتها الجنوبية. ركّز على هذه الحقائق فقط ولا تضف تفاصيل تاريخية غير موثقة.',
  },
  {
    id: 'qishlah-palace',
    name: 'قصر القشلة',
    kind: 'موقع تراثي',
    description: 'مبنى تراثي من الطراز النجدي في قلب مدينة حائل.',
    image: { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/قصر%20القشلة.jpg?width=1280', alt: 'صورة حقيقية لقصر القشلة في حائل', credit: 'هيئة التراث', sourceUrl: 'https://commons.wikimedia.org/wiki/File:قصر_القشلة.jpg', licenseLabel: 'إذن إعادة استخدام موثق عبر Wikimedia Commons', licenseUrl: 'https://commons.wikimedia.org/wiki/File:قصر_القشلة.jpg' },
    latitude: 27.51906,
    longitude: 41.69442,
    radius: 250,
    facts: 'قصر القشلة في مدينة حائل مبنى من الطراز النجدي شُيّد بين عامي 1941 و1943م وكان استخدامه الأصلي ثكنة عسكرية. استخدم هذه المعلومات فقط ولا تخترع أحداثًا أو تفاصيل إضافية.',
  },
  {
    id: 'barzan-palace',
    name: 'أبراج قصر برزان',
    kind: 'موقع تاريخي',
    description: 'أبراج متبقية من قصر برزان التاريخي في وسط حائل.',
    image: { src: 'https://commons.wikimedia.org/wiki/Special:FilePath/برزان.jpg?width=1280', alt: 'صورة حقيقية لبقايا قصر برزان في حائل', credit: 'هيئة التراث', sourceUrl: 'https://commons.wikimedia.org/wiki/File:برزان.jpg', licenseLabel: 'إذن إعادة استخدام موثق عبر Wikimedia Commons', licenseUrl: 'https://commons.wikimedia.org/wiki/File:برزان.jpg' },
    latitude: 27.52493,
    longitude: 41.70514,
    radius: 250,
    facts: 'بدأ بناء قصر برزان التاريخي في حائل عام 1808م في عهد الأمير محمد بن عبد المحسن آل علي. لم يبق من القصر إلا أجزاء وأبراج؛ لذلك صفه بوصفه موقعًا تاريخيًا متبقيًا ولا توحِ بأن القصر كامل قائم اليوم. لا تخترع تفاصيل إضافية.',
  },
  {
    id: 'cultural-house',
    name: 'بيت الثقافة – مكتبة حائل العامة',
    kind: 'مركز ثقافي ومكتبة عامة',
    description: 'مساحة ثقافية في حائل تضم المكتبة وبرامج وفعاليات ثقافية وتعليمية.',
    image: { src: 'https://pbs.twimg.com/media/HB2PT7rW0AA2l-B.jpg', alt: 'الواجهة الخارجية لبيت الثقافة ومكتبة حائل العامة', credit: 'ثقافي وفنون حائل', sourceUrl: 'https://x.com/SASCA_HIL', licenseLabel: 'مصدر الصورة', licenseUrl: 'https://x.com/SASCA_HIL' },
    latitude: 27.4823537,
    longitude: 41.7056153,
    radius: 250,
    facts: 'بيت الثقافة – مكتبة حائل العامة في مدينة حائل. المكان يضم مكتبة ومساحة للطفل ومسرحًا، ويستضيف برامج وفعاليات ثقافية وتعليمية. استخدم هذه المعلومات فقط في التحديات، ولا تخترع أسماء قاعات أو مواعيد أو تفاصيل عن المبنى.',
  },
];

function distanceInMeters(lat1: number, lon1: number, lat2: number, lon2: number) {
  const radians = (value: number) => value * Math.PI / 180;
  const dLat = radians(lat2 - lat1);
  const dLon = radians(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2
    + Math.cos(radians(lat1)) * Math.cos(radians(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371000 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function ExploreScreen() {
  const [permission, setPermission] = useState<'idle' | 'pending' | 'denied' | 'nearby' | 'outside' | 'unavailable'>('idle');
  const [selectedPlaceId, setSelectedPlaceId] = useState('');
  const [verified, setVerified] = useState(false);
  const [mode, setMode] = useState<'discover' | 'loading' | 'game' | 'error'>('discover');
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [generationError, setGenerationError] = useState('');

  const selectedPlace = useMemo(
    () => HAIL_PLACES.find(place => place.id === selectedPlaceId) || null,
    [selectedPlaceId],
  );

  useAssistantContext('explore', {
    mode,
    permission,
    selectedPlace: selectedPlace?.name || '',
    locationVerified: verified,
  });

  function locate() {
    if (!navigator.geolocation) {
      setPermission('unavailable');
      return;
    }
    setPermission('pending');
    navigator.geolocation.getCurrentPosition(
      position => {
        const nearest = HAIL_PLACES
          .map(place => ({
            place,
            distance: distanceInMeters(
              position.coords.latitude,
              position.coords.longitude,
              place.latitude,
              place.longitude,
            ),
          }))
          .sort((a, b) => a.distance - b.distance)[0];

        if (position.coords.accuracy > 100) {
          setPermission('unavailable');
          setVerified(false);
          return;
        }
        if (nearest && nearest.distance <= nearest.place.radius) {
          setSelectedPlaceId(nearest.place.id);
          setVerified(true);
          setPermission('nearby');
        } else {
          setSelectedPlaceId('');
          setVerified(false);
          setPermission('outside');
        }
      },
      error => {
        setPermission(error.code === 1 ? 'denied' : 'unavailable');
        setVerified(false);
      },
      { timeout: 15000, maximumAge: 0, enableHighAccuracy: true },
    );
  }

  async function startAdventure() {
    if (!selectedPlace) return;
    setMode('loading');
    setGenerationError('');
    setBlueprint(null);
    try {
      const response = await fetch('/api/experiences/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'explore',
          interest: 'Hail heritage and cultural discovery',
          topic: `المكان: ${selectedPlace.name}؛ النوع: ${selectedPlace.kind}؛ الحقائق: ${selectedPlace.facts}؛ تحقق GPS: ${verified ? 'نعم' : 'لا'}؛ المطلوب: 3 تحديات متنوعة وقصة ختامية بالعربية، مستندة حصريًا إلى الحقائق، دون اختلاق معلومات.`,
          difficulty: 'medium',
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success || !data.blueprint) {
        throw new Error(data.message || 'تعذّر إنشاء تجربة المكان. حاول مرة أخرى.');
      }
      setBlueprint(data.blueprint as Blueprint);
      setMode('game');
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : 'حدث خطأ غير متوقع أثناء إنشاء التجربة.');
      setMode('error');
    }
  }

  function chooseManually(placeId: string) {
    setSelectedPlaceId(placeId);
    setVerified(false);
    setPermission('idle');
  }

  return (
    <main className="path-page page-width tone-explore">
      <RouteHeading
        tone="explore"
        eyebrow="LA’IB EXPLORE · HAIL"
        title="كل مكان له حكاية. اكتشفها."
        description="اكتشف المواقع الثقافية والتاريخية في حائل، واختبر معرفتك بتجربة تفاعلية صُممت للمكان الذي تزوره."
      />
      {mode === 'discover' ? (
        <section className="hail-explore">
          <div className="hail-explore-intro">
            <div className="hail-explore-icon"><Compass size={34} /></div>
            <span className="section-kicker"><LocateFixed size={16} /> اكتشاف الموقع</span>
            <h2>وش المكان اللي أنت فيه؟</h2>
            <p>اسمح لنا بالوصول لموقعك لنتحقق من قربك من أحد المواقع المسجلة. وإذا ما رغبت بمشاركة موقعك، تقدر تختار المكان يدويًا.</p>
            <button className="button button-primary" onClick={locate} disabled={permission === 'pending'}>
              <Navigation size={17} />
              {permission === 'pending' ? 'جارٍ التحقق من موقعك…' : 'تحقق من موقعي'}
            </button>
            <div className="hail-location-status" role="status">
              <MapPin size={20} />
              <div>
                <strong>
                  {permission === 'pending' ? 'نحدد أقرب موقع…'
                    : permission === 'nearby' ? 'تم التحقق من موقعك'
                      : permission === 'outside' ? 'ما لقينا موقعًا مسجلًا قريبًا منك'
                        : permission === 'denied' ? 'إذن الموقع غير متاح'
                          : permission === 'unavailable' ? 'تعذر تحديد موقعك بدقة'
                            : 'موقعك تحت سيطرتك'}
                </strong>
                <p>
                  {permission === 'nearby' && selectedPlace ? `أنت بالقرب من ${selectedPlace.name}. تقدر تبدأ الاستكشاف.`
                    : permission === 'outside' ? 'اختر أحد المواقع يدويًا، أو جرّب التحقق مرة ثانية وأنت في الموقع.'
                      : permission === 'denied' ? 'ما يحتاج تشارك موقعك؛ اختر موقعًا من القائمة للمعاينة اليدوية.'
                        : permission === 'unavailable' ? 'تأكد من تفعيل GPS ودقة الموقع، أو اختر موقعًا يدويًا.'
                          : 'لن نطلب موقعك إلا عند الضغط على زر التحقق.'}
                </p>
              </div>
            </div>
          </div>

          <div className="hail-place-list">
            <div className="hail-place-heading">
              <div>
                <span className="section-kicker"><Landmark size={16} /> مواقع حائل</span>
                <h2>اختر وجهتك</h2>
              </div>
              <span>{HAIL_PLACES.length} مواقع مبدئية</span>
            </div>
            <div className="hail-place-grid">
              {HAIL_PLACES.map(place => (
                <button
                  type="button"
                  key={place.id}
                  className={`hail-place-card ${selectedPlaceId === place.id ? 'selected' : ''}`}
                  onClick={() => chooseManually(place.id)}
                  aria-pressed={selectedPlaceId === place.id}
                >
                  <span className="hail-place-card-icon"><Landmark size={22} /></span>
                  <span className="hail-place-kind">{place.kind}</span>
                  <strong>{place.name}</strong>
                  <span className="hail-place-description">{place.description}</span>
                  {selectedPlaceId === place.id && <span className="hail-place-selected"><Check size={15} /> تم الاختيار</span>}
                </button>
              ))}
            </div>
          </div>

          {selectedPlace && (
            <div className="hail-selected-place">
              <div>
                <span className="section-kicker"><Sparkles size={15} /> وجهتك المختارة</span>
                <h3>{selectedPlace.name}</h3>
                <p>{selectedPlace.description}</p>
                <span className={verified ? 'hail-verification verified' : 'hail-verification'}>
                  {verified ? <><ShieldCheck size={15} /> تم التحقق من قربك عبر GPS</> : <><MapPin size={15} /> اختيار يدوي · لم يتم التحقق من وجودك بالموقع</>}
                </span>
              </div>
              <button className="button button-primary" onClick={startAdventure}>
                استكشف المكان <BookOpen size={17} />
              </button>
            </div>
          )}
          <p className="hail-privacy-note"><ShieldCheck size={15} /> نستخدم موقعك للتحقق من القرب فقط، ولا نحتاج إلى الكاميرا.</p>
        </section>
      ) : mode === 'loading' ? (
        <Generation />
      ) : mode === 'error' ? (
        <Generation error={generationError} onRetry={startAdventure} />
      ) : blueprint ? (
        <GameExperience key={blueprint.id} blueprint={blueprint} placeImage={selectedPlace?.image} onExit={() => setMode('discover')} />
      ) : null}
    </main>
  );
}

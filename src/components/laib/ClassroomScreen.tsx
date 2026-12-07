import { useAssistantContext } from './assistant/context'
import { useState } from 'react';
import { Sparkles, Monitor, Users, FlaskConical, BookOpen, Calculator } from 'lucide-react';
import { RouteHeading, DemoLabel } from './Layout';
import { AtomArt } from './Artwork';
import { Generation, GameExperience } from './Experience';
import type { Blueprint } from '../../mocks/blueprints';

export function ClassroomScreen() {
  const [mode, setMode] = useState<'config' | 'loading' | 'game' | 'error'>('config');
  const [subject, setSubject] = useState('science');
  const [lesson, setLesson] = useState('جزيء الماء');
  const [grade, setGrade] = useState('المرحلة الابتدائية');
  const [minutes, setMinutes] = useState('10');
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null);
  const [generationError, setGenerationError] = useState('');

  useAssistantContext('classroom', { mode, subject, lesson, grade, minutes: Number(minutes) });

  async function generateExperience() {
    setMode('loading');
    setGenerationError('');
    setBlueprint(null);

    try {
      const response = await fetch('/api/experiences/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          category: 'classroom',
          interest: subject,
          topic: `${lesson} - ${grade} - ${minutes} دقائق`,
          difficulty: 'medium',
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success || !data.blueprint) {
        throw new Error(data.message || 'تعذّر إنشاء التجربة التعليمية. حاول مرة أخرى.');
      }

      setBlueprint(data.blueprint as Blueprint);
      setMode('game');
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : 'حدث خطأ غير متوقع أثناء إنشاء التجربة.');
      setMode('error');
    }
  }

  return (
    <main className="path-page page-width tone-classroom">
      <RouteHeading tone="classroom" eyebrow="LA’IB CLASSROOM" title="اجعل الدرس لحظة لا تُنسى." description="تجربة واحدة، يشارك فيها الصف كله. أنت تقود، والفضول يصنع الباقي." />
      {mode === 'config' ? (
        <div className="configuration">
          <form className="config-main" onSubmit={event => { event.preventDefault(); void generateExperience(); }}>
            <span className="section-kicker">مساحة المعلّم</span>
            <h2>ماذا سنكتشف اليوم؟</h2>
            <label>المادة الدراسية</label>
            <div className="interest-options">
              <button type="button" aria-pressed={subject === 'science'} className={subject === 'science' ? 'selected' : ''} onClick={() => { setSubject('science'); setLesson('جزيء الماء'); }}>
                <FlaskConical /><strong>العلوم</strong><span>مختبر الجزيئات</span>
              </button>
              <button type="button" aria-pressed={subject === 'history'} className={subject === 'history' ? 'selected' : ''} onClick={() => { setSubject('history'); setLesson('محطات من التاريخ السعودي'); }}>
                <BookOpen /><strong>التاريخ</strong><span>رحلة عبر الزمن</span>
              </button>
              <button type="button" aria-pressed={subject === 'math'} className={subject === 'math' ? 'selected' : ''} onClick={() => { setSubject('math'); setLesson('العمليات الحسابية'); }}>
                <Calculator /><strong>الرياضيات</strong><span>حلّها بالتفكير والمنطق</span>
              </button>
            </div>
            <label htmlFor="lesson">عنوان الدرس</label>
            <input required id="lesson" value={lesson} onChange={event => setLesson(event.target.value)} placeholder="ما الدرس الذي تريد تحويله إلى تجربة؟" />
            <div className="form-pair">
              <div>
                <label htmlFor="grade">المرحلة التعليمية</label>
                <select id="grade" value={grade} onChange={event => setGrade(event.target.value)}>
                  <option>المرحلة الابتدائية</option><option>المرحلة المتوسطة</option><option>المرحلة الثانوية</option>
                </select>
              </div>
              <div>
                <label htmlFor="class-minutes">مدة التجربة</label>
                <select id="class-minutes" value={minutes} onChange={event => setMinutes(event.target.value)}>
                  <option value="5">5 دقائق</option><option value="10">10 دقائق</option><option value="15">15 دقيقة</option>
                </select>
              </div>
            </div>
            <p className="small-note">سيستخدم المحرك المادة والدرس والمرحلة والوقت لإنشاء تجربة تعليمية مخصصة.</p>
            <button className="button button-primary" type="submit">أنشئ تجربتي التعليمية <Sparkles size={18} /></button>
          </form>
          <aside className="config-aside">
            <AtomArt />
            <span className="eyebrow" dir="ltr">LESSONS COME TO LIFE.</span>
            <h3>لا تشرح الفكرة فقط.<br />دعهم يعيشونها.</h3>
            <p><Monitor size={17} /> جاهز للشاشة والسبورة الذكية</p>
            <p><Users size={17} /> مشاركة جماعية دون هواتف</p>
            <DemoLabel />
          </aside>
        </div>
      ) : mode === 'loading' ? (
        <Generation />
      ) : mode === 'error' ? (
        <Generation error={generationError} onRetry={generateExperience} />
      ) : blueprint ? (
        <GameExperience key={blueprint.id} blueprint={blueprint} onExit={() => setMode('config')} />
      ) : null}
    </main>
  );
}

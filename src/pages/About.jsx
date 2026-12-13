import { PageHero, Callout } from '../shared/siteUi.jsx'
import { tr } from '../shared/siteCopy.js'
import { useBoardMembers } from './boardData.js'

export default function About({ lang }) {
  const values =
    lang === 'ar'
      ? [
          ['01', 'الوضوح', 'شرح شروط المشاركة والخطوات التالية بلغة واضحة.'],
          ['02', 'الشفافية', 'إظهار مصادر المعلومات وتواريخ تحديثها.'],
          ['03', 'التواصل', 'ربط الخبرات السورية في الداخل والمهجر.'],
          ['04', 'المسؤولية', 'متابعة الاستفسارات وتوضيح ما تم بشأنها.'],
        ]
      : [
          [
            '01',
            'Clarity',
            'Make participation requirements and next steps easy to understand.',
          ],
          [
            '02',
            'Transparency',
            'Show where information comes from and when it was updated.',
          ],
          [
            '03',
            'Connection',
            'Bring Syrian expertise together across borders.',
          ],
          [
            '04',
            'Accountability',
            'Follow up on enquiries and communicate what happens next.',
          ],
        ]
  return (
    <main className={`about-page${lang === 'ar' ? ' rtl' : ''}`}>
      <PageHero
        eyebrow={lang === 'ar' ? 'عن المنتدى' : 'ABOUT THE FORUM'}
        title={tr(lang, 'aboutTitle')}
        sub={tr(lang, 'homeAboutText')}
        image="/media/v1/community-1600.webp"
      />
      <section className="section-pad about-purpose">
        <div className="container split-editorial">
          <div className="about-purpose-heading">
            <span className="eyebrow">
              {lang === 'ar' ? 'رؤيتنا' : 'OUR PURPOSE'}
            </span>
            <h2 className="display-title">{tr(lang, 'homeAbout')}</h2>
            <span className="about-rule" />
          </div>
          <div className="about-purpose-copy">
            <p className="large-copy">
              {lang === 'ar'
                ? 'يجمع المنتدى روّاد الأعمال السوريين والمنشآت القائمة وأصحاب الأعمال في المهجر ضمن شبكة مهنية واحدة.'
                : 'The forum brings Syrian entrepreneurs, established businesses and the diaspora into one professional network.'}
            </p>
            <p>
              {lang === 'ar'
                ? 'نربط روّاد الأعمال والمنشآت ببرامج عملية وفرص استثمارية وشركاء داخل سوريا وخارجها.'
                : 'We connect entrepreneurs and enterprises with practical programs, investment opportunities and business partners in Syria and abroad.'}
            </p>
            <p>
              {lang === 'ar'
                ? 'نؤمن أن توضيح الخطوة التالية يساعد الأفكار الواعدة على الوصول إلى الخبرات والشركاء والأسواق اللازمة للنمو.'
                : 'We believe a clear next step helps promising ideas reach the expertise, partners and markets they need to grow.'}
            </p>
            <div className="about-principles">
              <span>
                {lang === 'ar' ? 'فرص أوضح' : 'CLEARER OPPORTUNITIES'}
              </span>
              <i />
              <span>
                {lang === 'ar' ? 'روابط أقوى' : 'STRONGER CONNECTIONS'}
              </span>
              <i />
              <span>{lang === 'ar' ? 'نمو مستدام' : 'LASTING GROWTH'}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="about-values">
        <div className="container">
          <div className="about-values-heading">
            <span className="eyebrow">
              {lang === 'ar' ? 'مبادئنا' : 'OUR PRINCIPLES'}
            </span>
            <h2>{lang === 'ar' ? 'قيم توجه عملنا' : 'What guides our work'}</h2>
            <span className="about-rule" />
            <p>
              {lang === 'ar'
                ? 'مبادئ ترشد طريقة ربطنا بين الأشخاص والفرص.'
                : 'The principles that guide how we connect people and opportunities.'}
            </p>
          </div>
          <div className="value-grid">
            {values.map(([n, t, d]) => (
              <article key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <BoardMembersSection lang={lang} />
      <Callout lang={lang} />
    </main>
  )
}

function BoardMembersSection({ lang }) {
  const [members] = useBoardMembers(),
    visible = members.filter((member) => member.visible !== false),
    isArabic = lang === 'ar'
  return (
    <section
      className={`section-pad board-members-section${isArabic ? ' rtl' : ''}`}
    >
      <div className="container">
        <header className="board-members-heading">
          <span className="eyebrow">
            {isArabic ? 'قيادة المنتدى' : 'FORUM LEADERSHIP'}
          </span>
          <h2>
            {isArabic
              ? 'مجلس الإدارة والفريق التنفيذي'
              : 'Board & Executive Team'}
          </h2>
          <span className="about-rule" />
          <p>
            {isArabic
              ? 'الأشخاص الذين يقودون عمل المنتدى ويدعمون رسالته.'
              : 'The people guiding the forum and supporting its mission.'}
          </p>
        </header>
        <div className="board-members-grid">
          {visible.map((member, index) => (
            <article className="board-member-card" key={member.id}>
              <span className="board-member-number">
                {String(index + 1).padStart(2, '0')}
              </span>
              {member.photo ? (
                <img
                  className="board-member-photo"
                  src={member.photo}
                  alt=""
                  loading="lazy"
                />
              ) : (
                <span className="board-member-monogram" aria-hidden="true">
                  {(isArabic ? member.nameAr : member.nameEn)
                    .replace(/^(Mr\.|Ms\.)\s*/, '')
                    .trim()
                    .slice(0, 1)}
                </span>
              )}
              <div>
                <span className="board-member-role">
                  {isArabic ? member.roleAr : member.roleEn}
                </span>
                <h3 dir="auto">{isArabic ? member.nameAr : member.nameEn}</h3>
              </div>
            </article>
          ))}
        </div>
        {!visible.length && (
          <p className="board-members-empty">
            {isArabic
              ? 'سيتم الإعلان عن أعضاء المجلس قريباً.'
              : 'Board profiles will be announced soon.'}
          </p>
        )}
      </div>
    </section>
  )
}

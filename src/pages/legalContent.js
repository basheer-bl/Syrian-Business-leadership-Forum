import { contact as forumContact } from '../shared/contactDetails.js'

const legalContent = {
  en: {
    privacy: {
      eyebrow: 'PRIVACY',
      title: 'Privacy notice',
      subtitle:
        'How the Business Leadership Forum handles information when you use this website and its services.',
      contents: 'On this page',
      updated: 'Last updated: 7 December 2026',
      summaryTitle: 'Your information deserves care',
      summary:
        'This notice explains what information may be handled through BLF’s website, why it is needed, and the choices available to you. The current local preview does not send form submissions to a server or create user accounts. This notice must be reviewed against the actual hosting, forms, and service providers before those features are activated publicly.',
      contactTitle: 'Questions or a privacy request?',
      contactText:
        'Contact the BLF team to ask about information associated with you, request a correction or deletion where applicable, or raise a privacy concern.',
      sections: [
        {
          id: 'privacy-scope',
          title: 'Who this notice covers',
          paragraphs: [
            'This notice applies to the Business Leadership Forum (BLF) website and the public-facing services described here, including opportunities, programs, events, membership and network enquiries, volunteering, news, contact requests, and investor-workspace enquiries.',
            'BLF’s organizational registration details and the identity of the entity that will operate the live platform must be confirmed before public launch. In this notice, “BLF,” “we,” and “us” refer to the forum team responsible for this website. If another organization operates a particular event or service, that organization may provide a separate privacy notice.',
          ],
        },
        {
          id: 'privacy-information',
          title: 'Information we may handle',
          paragraphs: [
            'The information requested depends on the service you choose. Please provide only what is relevant to your enquiry.',
          ],
          bullets: [
            'Contact and membership enquiries: name, email address, country or city, organization, role, sector, and the details you choose to include.',
            'Programs, volunteering, and events: registration or application details, areas of interest, skills, languages, availability, accessibility requests, and participation preferences.',
            'Projects and investor enquiries: organization and role, sectors of interest, the project or opportunity you identify, and the message or follow-up request you submit.',
            'Messages and support: the content of your correspondence and information needed to respond or keep a record of the request.',
            'Technical information: a live website host may process basic request, device, and security logs. The exact data depends on the hosting and security services selected for the deployed site.',
          ],
        },
        {
          id: 'privacy-sources',
          title: 'Where information comes from',
          paragraphs: [
            'We receive information directly from you when you complete a form, send a message, register for an activity, or otherwise contact the forum. We may also receive information from an organization or person referring you to a specific opportunity, event, or introduction; where that happens, we will explain the source when required and use the information only for the stated purpose.',
            'The current local preview stores the selected language and certain display settings in your browser’s local storage. It does not currently create an online account or transmit form submissions to BLF. A public release may work differently; we will update this notice before activating server-connected forms, analytics, accounts, or other data services.',
          ],
        },
        {
          id: 'privacy-purposes',
          title: 'Why information is used',
          paragraphs: [
            'Where the live service is enabled, BLF may use relevant information to:',
          ],
          bullets: [
            'Respond to questions and provide information you request.',
            'Review membership, program, volunteer, event, and investor-workspace enquiries, and communicate the next steps.',
            'Administer registrations, attendance, event updates, and accessibility arrangements.',
            'Assess a requested business introduction or access to additional project material, and coordinate it with the relevant parties where appropriate.',
            'Maintain platform security, prevent misuse, resolve disputes, and meet applicable governance or legal obligations.',
            'Understand and improve the website or services, but only using analytics or similar tools if they are introduced and disclosed in an updated notice.',
          ],
        },
        {
          id: 'privacy-basis',
          title: 'Legal grounds',
          paragraphs: [
            'Where applicable law requires a legal ground for processing, the ground will depend on the context. It may include taking steps you request before a possible membership or service relationship, providing a service you have requested, your consent, a legitimate interest such as platform security or appropriate business introductions, or compliance with a legal obligation. We will seek consent where it is required and will not rely on a ground that does not apply to the particular activity.',
            'The applicable data-protection regime depends on the identity and location of the live operator, the services involved, and where users are located. BLF will confirm those matters and any required notices before public launch.',
          ],
        },
        {
          id: 'privacy-sharing',
          title: 'When information may be shared',
          paragraphs: [
            'BLF does not sell personal information. If and when live processing is enabled, access is limited to what is reasonably needed for the stated purpose. Information may be shared with:',
          ],
          bullets: [
            'Authorized BLF team members who review and respond to the relevant request.',
            'Service providers supporting website hosting, security, communications, registration, or administration, under arrangements appropriate to their role.',
            'An event organizer, program provider, project sponsor, or potential introduction partner only when their involvement is necessary for your request; we will give appropriate notice and obtain consent where required.',
            'A public authority, regulator, court, or other person where disclosure is required by law or is necessary to protect people, rights, or the security of the service.',
          ],
        },
        {
          id: 'privacy-transfers',
          title: 'International processing',
          paragraphs: [
            'The forum connects people in Syria and the diaspora, and a live website or service provider may process information in more than one country. Before enabling cross-border processing, BLF must identify the relevant providers and destinations and put in place the safeguards and notices required by applicable law. Contact us if you need details about a particular transfer.',
          ],
        },
        {
          id: 'privacy-retention',
          title: 'How long information is kept',
          paragraphs: [
            'Information should be kept only for as long as it is reasonably needed for the purpose for which it was collected, including follow-up, event administration, security, and any applicable record-keeping obligations. It should then be deleted or de-identified, unless a legal obligation or a legitimate need to establish or defend a claim requires longer retention.',
            'A fixed retention schedule and deletion process have not been verified in the project materials. BLF must set and apply them for each live form and system before collecting personal information at scale.',
          ],
        },
        {
          id: 'privacy-security',
          title: 'Security and confidentiality',
          paragraphs: [
            'BLF intends to use reasonable organizational and technical safeguards appropriate to the information handled, restrict access to people who need it, and address suspected loss or unauthorized access. No website or electronic transmission can be guaranteed completely secure.',
            'Please do not send passwords, payment-card details, identity documents, trade secrets, or sensitive personal information through a general enquiry form. Public project information is not a confidential channel. A confidentiality agreement applies only if one has been separately agreed in writing by authorized parties.',
          ],
        },
        {
          id: 'privacy-rights',
          title: 'Your choices and rights',
          paragraphs: [
            'Depending on the applicable law and circumstances, you may be able to ask for access to your information, correction, deletion, restriction or objection to certain processing, a portable copy, or withdrawal of consent. You may also be able to complain to the relevant data-protection authority. These rights are subject to legal conditions and exceptions.',
            `Send a request to ${forumContact.email} and describe the request and the service involved. We may ask for reasonable information to confirm your identity and locate the relevant record. We aim to respond within the period required by applicable law. You may unsubscribe from non-essential updates at any time using the method provided with the message, if such updates are offered.`,
          ],
        },
        {
          id: 'privacy-children',
          title: 'Children and safeguarding',
          paragraphs: [
            'The general website is intended for adults. Do not submit information about a child through a general form unless a specific activity expressly invites it and provides its own appropriate notice and guardian or safeguarding process.',
            'BLF’s safeguarding materials supplied for this project are drafts, and a dedicated reporting route has not been confirmed. If you need to raise a safeguarding concern, use the current official reporting channel published for the specific activity. General website forms and the privacy email are not emergency services or a substitute for a designated safeguarding channel.',
          ],
        },
        {
          id: 'privacy-cookies',
          title: 'Cookies and similar technologies',
          paragraphs: [
            'The current local preview uses browser local storage for language and display preferences. The project source reviewed for this notice did not show advertising trackers or analytics cookies. A production host, embedded media, security service, or analytics tool may use cookies or similar technologies; if introduced, they must be described here and consent requested where required.',
            'You can manage or clear local storage and cookies through your browser settings. Doing so may reset saved preferences or affect site features.',
          ],
        },
        {
          id: 'privacy-third-parties',
          title: 'External websites and services',
          paragraphs: [
            'The website may link to third-party sites or display externally hosted images and resources. Those providers operate under their own privacy terms and may receive technical information when your browser loads their content. BLF does not control their independent practices. The live operator should review external resources and disclose relevant providers before launch.',
          ],
        },
        {
          id: 'privacy-changes',
          title: 'Changes to this notice',
          paragraphs: [
            'We may update this notice when the website, services, or applicable requirements change. The “Last updated” date at the top indicates the latest revision. Where a change materially affects how information is used, we will provide an appropriate notice before or when the change takes effect.',
          ],
        },
      ],
    },
    terms: {
      eyebrow: 'TERMS',
      title: 'Terms of use',
      subtitle:
        'The terms for using the Business Leadership Forum website, services, and published opportunities.',
      contents: 'On this page',
      updated: 'Last updated: 7 December 2026',
      summaryTitle: 'Please read these terms',
      summary:
        'These terms explain how you may use the BLF website and what to expect when you enquire about a membership, program, event, opportunity, or introduction. Some services shown in the local preview are illustrative and may not yet be connected to an operating application or account system.',
      contactTitle: 'Need help with these terms?',
      contactText:
        'For questions about the website, a listing, or a request you have submitted, contact the BLF team.',
      sections: [
        {
          id: 'terms-agreement',
          title: 'Agreement and who we are',
          paragraphs: [
            'These terms apply when you access or use the Business Leadership Forum (BLF) website and its public-facing services. By using the website, you agree to follow these terms and applicable law. If you do not agree, do not use the website.',
            'BLF is presented on this website as a forum connecting Syrian entrepreneurs, businesses, investors, partners, and expertise at home and across the diaspora. The organizational registration and legal operator details in the project materials are inconsistent or incomplete. The responsible legal entity and its contact details must be confirmed before these terms are relied on for a public launch.',
          ],
        },
        {
          id: 'terms-eligibility',
          title: 'Eligibility and access',
          paragraphs: [
            'The website is intended for adults acting for themselves or in a professional capacity. If you use it on behalf of an organization, you confirm that you are authorized to act for that organization. Do not use the website if you are prohibited from doing so by applicable law.',
            'We may change, suspend, or restrict access to any part of the website for maintenance, security, legal compliance, or operational reasons. We will make reasonable efforts to keep public information accessible, but uninterrupted availability is not guaranteed.',
          ],
        },
        {
          id: 'terms-services',
          title: 'What BLF provides',
          paragraphs: [
            'The website may publish information about business opportunities, sectors, programs, events, membership, networking, volunteering, news, and ways to contact the forum. The available services and their status may change. A form, button, account screen, or sample listing in a preview does not by itself mean that an online service is active or that a request has been transmitted.',
            'Unless expressly agreed in a separate written document, BLF provides a platform for information and business connections. It does not promise to act as an agent, broker, investment adviser, lender, guarantor, employer, or representative of any user or project sponsor.',
          ],
        },
        {
          id: 'terms-accounts',
          title: 'Accounts and account security',
          paragraphs: [
            'If account registration is enabled, you must provide accurate information, keep your sign-in details confidential, and promptly tell BLF if you suspect unauthorized use. You are responsible for activity carried out through your account to the extent permitted by law. Do not share access or attempt to access another person’s account.',
            'Account and investor-workspace screens in the current local preview are not connected to a live authentication service. Do not rely on them to create an account, store documents, secure project files, or submit a real application. These terms will be updated before account features are activated.',
          ],
        },
        {
          id: 'terms-opportunities',
          title: 'Opportunities and investment information',
          paragraphs: [
            'Opportunity descriptions are provided for general information and may be supplied by a project sponsor or another source identified with the listing. Information can be incomplete, change without notice, and require independent verification. BLF does not guarantee that a project is available, accurate, suitable, lawful, funded, or successful.',
            'Nothing on the website is an offer, recommendation, solicitation, valuation, due-diligence report, or personalized investment, legal, tax, or financial advice. No investment or business relationship exists unless the relevant parties enter into their own definitive written agreement after completing their independent assessment. You are responsible for obtaining qualified professional advice and evaluating risks, counterparties, and applicable requirements.',
            'A request to express interest, meet a sponsor, or access additional information is not an acceptance, commitment, allocation, or guarantee of an introduction. Additional project information is provided only after any required review and authorization. Do not submit confidential plans or sensitive financial documents through a general form; a confidentiality agreement applies only when separately agreed in writing by authorized parties.',
          ],
        },
        {
          id: 'terms-membership',
          title: 'Membership, programs, and introductions',
          paragraphs: [
            'Submitting a membership or program enquiry does not make you a member, guarantee selection, or create a right to participate. Applications may be reviewed against published or activity-specific criteria, capacity, eligibility, and safeguarding requirements. BLF may request further information or decline a request, subject to applicable law and any published rules for the activity.',
            'Introductions are made only where appropriate and subject to the parties’ availability and consent. BLF does not guarantee a response, partnership, contract, financing, market access, or business outcome. Do not imply that BLF has endorsed you, your organization, or a transaction unless the forum has expressly authorized that statement in writing.',
          ],
        },
        {
          id: 'terms-events',
          title: 'Events and participation',
          paragraphs: [
            'Event details, dates, locations, speakers, and formats may change. Registration is subject to confirmation, capacity, eligibility, and any event-specific instructions. If you can no longer attend, please notify the organizer as soon as reasonably possible. Any fees, cancellation terms, accessibility arrangements, or additional participant rules will be stated for the relevant event.',
            'Participants must behave respectfully and follow lawful instructions from organizers. Harassment, discrimination, threats, intimidation, exploitation, abuse, bribery, disruptive conduct, or misuse of another participant’s information is not permitted. An organizer may refuse entry or remove a participant where reasonably necessary for safety or orderly conduct, subject to applicable law.',
          ],
        },
        {
          id: 'terms-user-conduct',
          title: 'Acceptable use and conduct',
          paragraphs: [
            'You must use the website lawfully and respectfully. You must not:',
          ],
          bullets: [
            'Misrepresent your identity, authority, organization, qualifications, or relationship with BLF.',
            'Use the site to harass, discriminate against, exploit, threaten, defraud, or harm another person.',
            'Submit false, misleading, unlawful, infringing, malicious, or unauthorized information.',
            'Attempt to bypass security, interfere with the website, introduce malicious code, scrape restricted information, or disrupt another person’s use.',
            'Collect or reuse personal information or project material without permission, or use BLF’s name, logo, or materials to imply an endorsement that has not been given.',
            'Use a BLF event or service to promote a political party or imply that BLF endorses a political position. BLF’s governance materials describe an intended non-partisan, business-focused approach; activity-specific rules may provide further detail.',
          ],
        },
        {
          id: 'terms-submissions',
          title: 'Information and materials you submit',
          paragraphs: [
            'You remain responsible for information and materials you submit and confirm that you have the right to provide them. You must not include confidential, sensitive, or third-party material unless it is necessary, you are authorized to share it, and an appropriate secure channel has been provided.',
            'You grant BLF permission to receive, review, store, and use your submission only as reasonably needed to respond to you, assess the request, administer the relevant service, protect the platform, and meet applicable obligations. This limited permission does not transfer ownership of your material. We will not publish a private submission without an appropriate basis or permission.',
          ],
        },
        {
          id: 'terms-intellectual-property',
          title: 'Intellectual property',
          paragraphs: [
            'Unless a page states otherwise, the website’s text, design, graphics, and BLF identity are owned by or licensed to the relevant rights holder and are protected by applicable intellectual-property laws. You may view and use public content for personal or internal business reference. You may not reproduce, modify, distribute, commercially exploit, or present it as your own without permission, except where the law allows.',
            'Third-party names, logos, photographs, and materials remain the property of their respective owners. A listing or link does not grant a license to those materials or indicate BLF endorsement.',
          ],
        },
        {
          id: 'terms-third-party',
          title: 'Third-party services and links',
          paragraphs: [
            'The website may link to external sites or rely on third-party services. They are controlled by their respective providers and may have separate terms, privacy practices, and availability. BLF is not responsible for their content or independent operation. Use them at your own discretion and review their terms before sharing information or entering a transaction.',
          ],
        },
        {
          id: 'terms-disclaimers',
          title: 'Disclaimers and liability',
          paragraphs: [
            'To the extent permitted by law, the website and its public content are provided on an “as available” basis. BLF does not warrant that information is complete or current, that the site will be uninterrupted or error-free, or that a particular result will follow from using it. You should verify important facts with the relevant source before acting.',
            'Nothing in these terms excludes or limits a responsibility or right that cannot lawfully be excluded or limited. To the extent permitted by law, BLF is not responsible for indirect or consequential loss arising from use of the website, reliance on a listing, or dealings between users and third parties. This does not limit liability for fraud, intentional misconduct, or any other liability that applicable law does not allow to be limited.',
          ],
        },
        {
          id: 'terms-privacy',
          title: 'Privacy',
          paragraphs: [
            'The Privacy Notice explains how personal information is handled and forms part of the information governing your use of the website. Please read it before submitting information. If these terms and the Privacy Notice conflict about personal-information handling, the Privacy Notice applies to that subject; any mandatory legal rights remain unaffected.',
          ],
        },
        {
          id: 'terms-suspension',
          title: 'Suspension and termination',
          paragraphs: [
            'You may stop using the website at any time. BLF may suspend or restrict access where it reasonably believes that these terms have been breached, the site is at risk, the action is needed to protect a person or comply with law, or a service is ending. Where appropriate and lawful, BLF will provide notice and an opportunity to address the issue.',
            'Terms that by their nature should continue after access ends, including provisions on submissions, intellectual property, disclaimers, and disputes, will continue to apply.',
          ],
        },
        {
          id: 'terms-law',
          title: 'Applicable law and disputes',
          paragraphs: [
            'These terms are subject to the mandatory laws that apply to the website operator and the user. Before public launch, BLF must confirm the legal identity and place of establishment of the operator and identify the competent courts or dispute process. Nothing here removes any mandatory consumer or user protection that applies to you.',
            'We encourage you to contact BLF first so that a concern can be understood and, where possible, resolved informally. This does not prevent either party from using a formal remedy available under applicable law.',
          ],
        },
        {
          id: 'terms-changes',
          title: 'Changes to these terms',
          paragraphs: [
            'We may revise these terms as the website and services develop. The “Last updated” date shows when the current version was prepared. Material changes will be communicated through the website or another appropriate channel where required. Continuing to use the website after updated terms take effect means you accept them, except where applicable law requires a different form of agreement.',
          ],
        },
        {
          id: 'terms-contact',
          title: 'Contact',
          paragraphs: [
            `For questions about these terms, the website, an opportunity listing, or a service request, contact ${forumContact.email}. The live operator’s legal name, postal address, and any formal complaint channel should be added here once verified.`,
          ],
        },
      ],
    },
  },
  ar: {
    privacy: {
      eyebrow: 'الخصوصية',
      title: 'إشعار الخصوصية',
      subtitle:
        'كيف يتعامل منتدى ريادة الأعمال مع المعلومات عند استخدام هذا الموقع وخدماته.',
      contents: 'محتويات الصفحة',
      updated: 'آخر تحديث: 7 كانون الأول 2026',
      summaryTitle: 'معلوماتك تستحق العناية',
      summary:
        'يوضح هذا الإشعار المعلومات التي قد يتعامل معها المنتدى عبر الموقع، وأسباب استخدامها، والخيارات المتاحة لك. النسخة المحلية الحالية لا ترسل النماذج إلى خادم ولا تنشئ حسابات مستخدمين. يجب مراجعة هذا الإشعار بما يتوافق مع الاستضافة والنماذج ومزودي الخدمات الفعليين قبل تفعيلها للجمهور.',
      contactTitle: 'لديك سؤال أو طلب متعلق بالخصوصية؟',
      contactText:
        'تواصل مع فريق المنتدى للاستفسار عن المعلومات المتعلقة بك أو طلب تصحيحها أو حذفها حيثما ينطبق ذلك، أو للإبلاغ عن مسألة تخص الخصوصية.',
      sections: [
        {
          id: 'privacy-scope',
          title: 'نطاق هذا الإشعار',
          paragraphs: [
            'ينطبق هذا الإشعار على موقع منتدى ريادة الأعمال (BLF) وخدماته الموجهة للجمهور، بما فيها الفرص والبرامج والفعاليات وطلبات العضوية والانضمام إلى الشبكة والتطوع والأخبار والتواصل والاستفسارات المتعلقة بمساحة المستثمر.',
            'تفاصيل التسجيل القانوني للمنتدى والجهة التي ستشغّل المنصة الفعلية تحتاج إلى تأكيد قبل الإطلاق العام. وتشير عبارة «المنتدى» أو «نحن» في هذا الإشعار إلى فريق المنتدى المسؤول عن الموقع. وقد تصدر جهة أخرى إشعار خصوصية منفصلاً إذا كانت تدير فعالية أو خدمة معينة.',
          ],
        },
        {
          id: 'privacy-information',
          title: 'المعلومات التي قد نتعامل معها',
          paragraphs: [
            'تختلف المعلومات المطلوبة بحسب الخدمة التي تختارها. يرجى تقديم المعلومات اللازمة لاستفسارك فقط.',
          ],
          bullets: [
            'استفسارات التواصل والعضوية: الاسم والبريد الإلكتروني والبلد أو المدينة والجهة والدور والقطاع والتفاصيل التي تختار إضافتها.',
            'البرامج والتطوع والفعاليات: بيانات التسجيل أو الطلب ومجالات الاهتمام والمهارات واللغات والتوفر واحتياجات الوصول وتفضيلات المشاركة.',
            'استفسارات المشاريع والمستثمرين: الجهة والدور والقطاعات التي تهمك والفرصة التي تحددها والرسالة أو طلب المتابعة الذي ترسله.',
            'الرسائل والدعم: محتوى مراسلاتك والمعلومات اللازمة للرد أو للاحتفاظ بسجل للطلب.',
            'المعلومات التقنية: قد يعالج مستضيف الموقع الفعلي سجلات أساسية للطلبات والأجهزة والأمان. وتتوقف البيانات الدقيقة على خدمات الاستضافة والحماية التي ستُختار للموقع المنشور.',
          ],
        },
        {
          id: 'privacy-sources',
          title: 'مصادر المعلومات',
          paragraphs: [
            'نحصل على المعلومات منك مباشرة عند تعبئة نموذج أو إرسال رسالة أو التسجيل في نشاط أو التواصل مع المنتدى. وقد نتلقى معلومات من جهة أو شخص يحيلك إلى فرصة أو فعالية أو تعارف محدد. عند حدوث ذلك، سنوضح المصدر عند وجوب ذلك، ولن نستخدم المعلومات إلا للغرض المبيّن.',
            'تخزّن النسخة المحلية الحالية في متصفحك إعداد اللغة وبعض تفضيلات العرض، ولا تنشئ حالياً حساباً إلكترونياً أو ترسل بيانات النماذج إلى المنتدى. قد تعمل النسخة المنشورة بطريقة مختلفة؛ وسنحدّث هذا الإشعار قبل تفعيل النماذج المتصلة بالخادم أو التحليلات أو الحسابات أو غيرها من خدمات البيانات.',
          ],
        },
        {
          id: 'privacy-purposes',
          title: 'أسباب استخدام المعلومات',
          paragraphs: [
            'عند تفعيل الخدمات الفعلية، قد يستخدم المنتدى المعلومات ذات الصلة من أجل:',
          ],
          bullets: [
            'الرد على استفساراتك وتقديم المعلومات التي تطلبها.',
            'مراجعة طلبات العضوية والبرامج والتطوع والفعاليات ومساحة المستثمر وإبلاغك بالخطوات التالية.',
            'إدارة التسجيل والحضور وتحديثات الفعاليات وترتيبات تيسير المشاركة.',
            'دراسة طلب التعارف التجاري أو الوصول إلى مواد إضافية عن مشروع، والتنسيق مع الأطراف المعنية عند الاقتضاء.',
            'حماية المنصة ومنع إساءة استخدامها وحل النزاعات والوفاء بمتطلبات الحوكمة أو الالتزامات القانونية المنطبقة.',
            'فهم الموقع والخدمات وتحسينهما، على أن يُفصح عن أدوات التحليل أو ما يشابهها في إشعار محدّث إذا أُضيفت.',
          ],
        },
        {
          id: 'privacy-basis',
          title: 'الأسس القانونية',
          paragraphs: [
            'حيثما يفرض القانون المنطبق وجود أساس قانوني للمعالجة، يتحدد الأساس بحسب الحالة. وقد يشمل اتخاذ خطوات بناء على طلبك قبل الدخول في علاقة عضوية أو خدمة محتملة، أو تقديم خدمة طلبتها، أو موافقتك، أو مصلحة مشروعة مثل حماية المنصة أو تيسير تعارف تجاري مناسب، أو الامتثال لالتزام قانوني. وسنطلب الموافقة عندما تكون مطلوبة، ولن نعتمد أساساً لا ينطبق على النشاط المعني.',
            'يتوقف نظام حماية البيانات المنطبق على هوية المشغّل الفعلي ومكانه والخدمات المقدمة ومواقع المستخدمين. وسيؤكد المنتدى هذه الأمور وأي إشعارات مطلوبة قبل الإطلاق العام.',
          ],
        },
        {
          id: 'privacy-sharing',
          title: 'متى قد نشارك المعلومات',
          paragraphs: [
            'لا يبيع المنتدى المعلومات الشخصية. وعند تفعيل المعالجة الفعلية، يقتصر الوصول إلى المعلومات على ما يلزم بصورة معقولة للغرض المحدد. وقد تتم مشاركتها مع:',
          ],
          bullets: [
            'أعضاء فريق المنتدى المخولين بمراجعة الطلب المعني والرد عليه.',
            'مزودي الخدمات الذين يدعمون الاستضافة أو الحماية أو التواصل أو التسجيل أو الإدارة، وفق ترتيبات تتناسب مع دورهم.',
            'منظم فعالية أو مزود برنامج أو راعي مشروع أو شريك تعارف، فقط عندما تكون مشاركته لازمة لطلبك، مع تقديم الإشعار المناسب والحصول على الموافقة عند وجوبها.',
            'جهة عامة أو هيئة تنظيمية أو محكمة أو طرف آخر إذا فرض القانون الإفصاح أو كان ضرورياً لحماية الأشخاص أو الحقوق أو أمن الخدمة.',
          ],
        },
        {
          id: 'privacy-transfers',
          title: 'المعالجة خارج البلد',
          paragraphs: [
            'يربط المنتدى أصحاب الأعمال في سوريا والمهجر، وقد تعالج المنصة الفعلية أو مزودو الخدمات المعلومات في أكثر من بلد. وقبل تفعيل المعالجة عبر الحدود، يجب تحديد المزودين والبلدان المعنية ووضع الضمانات وتقديم الإشعارات التي يفرضها القانون المنطبق. تواصل معنا إذا أردت تفاصيل عن نقل محدد.',
          ],
        },
        {
          id: 'privacy-retention',
          title: 'مدة الاحتفاظ بالمعلومات',
          paragraphs: [
            'ينبغي الاحتفاظ بالمعلومات فقط للمدة اللازمة بصورة معقولة للغرض الذي جُمعت من أجله، بما يشمل المتابعة وإدارة الفعاليات والأمان وأي التزامات بحفظ السجلات. وبعد ذلك تُحذف أو تزال إمكانية تحديد الهوية منها، إلا إذا أوجب القانون أو اقتضت الحاجة المشروعة لإثبات مطالبة أو الدفاع عنها مدة أطول.',
            'لم يتم التحقق من جدول زمني محدد للاحتفاظ أو من إجراءات الحذف في ملفات المشروع. ويجب على المنتدى وضع هذه الإجراءات وتطبيقها لكل نموذج ونظام فعلي قبل جمع المعلومات الشخصية على نطاق واسع.',
          ],
        },
        {
          id: 'privacy-security',
          title: 'الأمان والسرية',
          paragraphs: [
            'يعتزم المنتدى استخدام ضمانات تنظيمية وتقنية معقولة تتناسب مع المعلومات المتداولة، وحصر الوصول بمن يحتاج إليه، والتعامل مع حالات الفقد أو الوصول غير المصرح به. ولا يمكن ضمان الأمان الكامل لأي موقع أو إرسال إلكتروني.',
            'يرجى عدم إرسال كلمات المرور أو بيانات البطاقات أو وثائق الهوية أو الأسرار التجارية أو المعلومات الشخصية الحساسة عبر نموذج استفسار عام. معلومات المشاريع المنشورة ليست قناة سرية. ولا تسري اتفاقية سرية إلا إذا اتفقت عليها الأطراف المخولة كتابةً بصورة منفصلة.',
          ],
        },
        {
          id: 'privacy-rights',
          title: 'خياراتك وحقوقك',
          paragraphs: [
            'بحسب القانون المنطبق والظروف، قد يحق لك طلب الوصول إلى معلوماتك أو تصحيحها أو حذفها أو تقييد معالجتها أو الاعتراض على بعض أوجه المعالجة أو الحصول على نسخة قابلة للنقل أو سحب موافقتك. وقد يحق لك أيضاً تقديم شكوى إلى جهة حماية البيانات المعنية. وتخضع هذه الحقوق لشروط واستثناءات قانونية.',
            `أرسل طلبك إلى ${forumContact.email} مع توضيح نوع الطلب والخدمة المعنية. وقد نطلب معلومات معقولة للتحقق من هويتك والعثور على السجل المطلوب. ونسعى للرد خلال المدة التي يحددها القانون المنطبق. ويمكنك إلغاء الاشتراك في التحديثات غير الأساسية في أي وقت باستخدام الطريقة الواردة في الرسالة، إذا كانت هذه التحديثات متاحة.`,
          ],
        },
        {
          id: 'privacy-children',
          title: 'الأطفال والحماية',
          paragraphs: [
            'الموقع العام مخصص للبالغين. لا ترسل معلومات عن طفل عبر نموذج عام، إلا إذا كان نشاط محدد يتيح ذلك صراحةً ويعرض إشعاراً وإجراءات مناسبة للوصي والحماية.',
            'مواد الحماية التي زُود بها المنتدى لهذا المشروع هي مسودات، ولم يتم تأكيد قناة مخصصة للإبلاغ. إذا أردت الإبلاغ عن مسألة حماية، استخدم قناة الإبلاغ الرسمية الحالية المنشورة للنشاط المعني. نماذج الموقع العامة وبريد الخصوصية ليست خدمات طوارئ ولا بديلاً عن قناة الحماية المحددة.',
          ],
        },
        {
          id: 'privacy-cookies',
          title: 'ملفات تعريف الارتباط والتقنيات المشابهة',
          paragraphs: [
            'تستخدم النسخة المحلية الحالية مساحة التخزين في المتصفح لحفظ تفضيل اللغة والعرض. ولم يُظهر فحص ملفات المشروع لهذا الإشعار أدوات تتبع إعلانية أو ملفات تعريف ارتباط للتحليلات. وقد يستخدم مستضيف الموقع الفعلي أو الوسائط المضمّنة أو خدمات الحماية أو التحليلات ملفات تعريف ارتباط أو تقنيات مشابهة؛ وإذا أضيفت، فيجب توضيحها هنا وطلب الموافقة عند وجوب ذلك.',
            'يمكنك إدارة مساحة التخزين وملفات تعريف الارتباط أو حذفها من إعدادات المتصفح. وقد يؤدي ذلك إلى إعادة ضبط التفضيلات المحفوظة أو التأثير في بعض ميزات الموقع.',
          ],
        },
        {
          id: 'privacy-third-parties',
          title: 'المواقع والخدمات الخارجية',
          paragraphs: [
            'قد يحتوي الموقع على روابط لمواقع أخرى أو يعرض صوراً وموارد مستضافة خارجياً. ويعمل هؤلاء المزودون وفق شروط الخصوصية الخاصة بهم وقد يتلقون معلومات تقنية عند تحميل المتصفح لمحتواهم. لا يتحكم المنتدى بممارساتهم المستقلة. وينبغي لمشغّل الموقع الفعلي مراجعة الموارد الخارجية والإفصاح عن المزودين ذوي الصلة قبل الإطلاق.',
          ],
        },
        {
          id: 'privacy-changes',
          title: 'تعديلات هذا الإشعار',
          paragraphs: [
            'قد نحدّث هذا الإشعار عند تغير الموقع أو الخدمات أو المتطلبات المنطبقة. ويشير تاريخ «آخر تحديث» في أعلى الصفحة إلى أحدث مراجعة. وإذا أثر تغيير جوهري في طريقة استخدام المعلومات، فسنقدم إشعاراً مناسباً قبل سريانه أو عنده.',
          ],
        },
      ],
    },
    terms: {
      eyebrow: 'الشروط',
      title: 'شروط الاستخدام',
      subtitle:
        'الشروط المنظمة لاستخدام موقع منتدى ريادة الأعمال وخدماته والفرص المنشورة عليه.',
      contents: 'محتويات الصفحة',
      updated: 'آخر تحديث: 7 كانون الأول 2026',
      summaryTitle: 'يرجى قراءة هذه الشروط',
      summary:
        'توضح هذه الشروط كيفية استخدام موقع المنتدى وما يمكنك توقعه عند الاستفسار عن العضوية أو البرامج أو الفعاليات أو الفرص أو التعارف التجاري. بعض الخدمات الظاهرة في النسخة المحلية تجريبية، وقد لا تكون متصلة بنظام طلبات أو حسابات فعلي.',
      contactTitle: 'لديك استفسار عن الشروط؟',
      contactText:
        'للاستفسار عن الموقع أو أحد الإعلانات أو الطلبات التي أرسلتها، تواصل مع فريق المنتدى.',
      sections: [
        {
          id: 'terms-agreement',
          title: 'الموافقة ومن نحن',
          paragraphs: [
            'تنطبق هذه الشروط عند دخولك إلى موقع منتدى ريادة الأعمال (BLF) أو استخدام خدماته الموجهة للجمهور. باستخدامك الموقع، فإنك توافق على الالتزام بهذه الشروط والقانون المنطبق. إذا لم توافق عليها، فلا تستخدم الموقع.',
            'يعرّف الموقع المنتدى بأنه جهة تصل رواد الأعمال والمنشآت والمستثمرين والشركاء والخبرات السورية داخل البلاد وفي المهجر. وتوجد في ملفات المشروع معلومات غير مكتملة أو متعارضة بشأن التسجيل والجهة القانونية المشغلة. يجب تأكيد هوية الجهة القانونية المسؤولة قبل الاعتماد على هذه الشروط عند الإطلاق العام.',
          ],
        },
        {
          id: 'terms-eligibility',
          title: 'الأهلية والوصول',
          paragraphs: [
            'الموقع مخصص للبالغين الذين يتصرفون بصفتهم الشخصية أو المهنية. وإذا استخدمته نيابة عن جهة، فأنت تؤكد امتلاكك صلاحية التصرف باسمها. لا تستخدم الموقع إذا كان القانون المنطبق يمنعك من ذلك.',
            'يجوز لنا تغيير الوصول إلى أي جزء من الموقع أو تعليقه أو تقييده لأغراض الصيانة أو الأمان أو الامتثال القانوني أو التشغيل. وسنبذل جهوداً معقولة لإتاحة المعلومات العامة، لكن لا نضمن استمرار الخدمة دون انقطاع.',
          ],
        },
        {
          id: 'terms-services',
          title: 'الخدمات التي يقدمها المنتدى',
          paragraphs: [
            'قد ينشر الموقع معلومات عن فرص الأعمال والقطاعات والبرامج والفعاليات والعضوية والتواصل والتطوع والأخبار وسبل الاتصال بالمنتدى. وقد تتغير الخدمات المتاحة وحالتها. ولا يعني ظهور نموذج أو زر أو شاشة حساب أو إعلان تجريبي في المعاينة أن الخدمة الإلكترونية مفعّلة أو أن الطلب قد أُرسل.',
            'ما لم يُتفق صراحةً على خلاف ذلك في وثيقة مكتوبة منفصلة، يتيح المنتدى منصة للمعلومات والروابط المهنية. ولا يتعهد بأن يعمل وكيلاً أو وسيطاً أو مستشاراً استثمارياً أو مقرضاً أو ضامناً أو صاحب عمل أو ممثلاً لأي مستخدم أو راعي مشروع.',
          ],
        },
        {
          id: 'terms-accounts',
          title: 'الحسابات وأمنها',
          paragraphs: [
            'إذا فُعّل إنشاء الحسابات، فعليك تقديم معلومات دقيقة والحفاظ على سرية بيانات الدخول وإبلاغ المنتدى سريعاً إذا اشتبهت باستخدام غير مصرح به. وتكون مسؤولاً عن النشاط الذي يتم عبر حسابك بالقدر الذي يسمح به القانون. لا تشارك الدخول ولا تحاول الوصول إلى حساب شخص آخر.',
            'شاشات الحساب ومساحة المستثمر في المعاينة المحلية الحالية غير متصلة بنظام مصادقة فعلي. لا تعتمد عليها لإنشاء حساب أو حفظ مستندات أو تأمين ملفات المشاريع أو إرسال طلب حقيقي. ستُحدّث هذه الشروط قبل تفعيل ميزات الحسابات.',
          ],
        },
        {
          id: 'terms-opportunities',
          title: 'الفرص والمعلومات الاستثمارية',
          paragraphs: [
            'تُنشر أوصاف الفرص لأغراض المعلومات العامة، وقد يقدمها راعي المشروع أو مصدر آخر يشار إليه في الإعلان. وقد تكون المعلومات ناقصة أو قابلة للتغيير دون إشعار، وقد تتطلب تحققاً مستقلاً. ولا يضمن المنتدى توافر مشروع أو دقة معلوماته أو ملاءمته أو مشروعيته أو تمويله أو نجاحه.',
            'لا يشكل أي محتوى على الموقع عرضاً أو توصية أو دعوة للاستثمار أو تقييماً أو تقرير عناية واجبة أو استشارة استثمارية أو قانونية أو ضريبية أو مالية شخصية. ولا تنشأ علاقة استثمار أو عمل إلا إذا أبرمت الأطراف المعنية اتفاقاً نهائياً مكتوباً بعد إجراء تقييمها المستقل. وتقع على عاتقك مسؤولية طلب المشورة المهنية المؤهلة وتقييم المخاطر والأطراف المقابلة والمتطلبات المنطبقة.',
            'لا يعد طلب إبداء الاهتمام أو لقاء راعي المشروع أو الوصول إلى معلومات إضافية قبولاً أو التزاماً أو تخصيصاً أو ضماناً للتعارف. ولا تُتاح معلومات إضافية عن المشروع إلا بعد المراجعة والتفويض اللازمين. لا ترسل خططاً سرية أو مستندات مالية حساسة عبر نموذج عام؛ ولا تسري السرية إلا بموجب اتفاق منفصل مكتوب بين أطراف مخولة.',
          ],
        },
        {
          id: 'terms-membership',
          title: 'العضوية والبرامج والتعارف',
          paragraphs: [
            'لا يؤدي إرسال استفسار عن العضوية أو برنامج إلى اكتساب العضوية أو ضمان القبول أو إنشاء حق بالمشاركة. وقد تُراجع الطلبات وفق الشروط المنشورة أو الخاصة بالنشاط والطاقة الاستيعابية والأهلية ومتطلبات الحماية. ويجوز للمنتدى طلب معلومات إضافية أو رفض الطلب مع مراعاة القانون المنطبق والقواعد المنشورة للنشاط.',
            'لا يتم التعارف بين الأطراف إلا عند ملاءمته وبحسب توافرهم وموافقتهم. ولا يضمن المنتدى الرد أو الشراكة أو التعاقد أو التمويل أو الوصول إلى الأسواق أو أي نتيجة تجارية. لا توحِ بأن المنتدى يزكيك أو يزكي جهتك أو معاملةً ما ما لم يمنحك تفويضاً صريحاً بذلك كتابةً.',
          ],
        },
        {
          id: 'terms-events',
          title: 'الفعاليات والمشاركة',
          paragraphs: [
            'قد تتغير تفاصيل الفعالية ومواعيدها ومواقعها والمتحدثون فيها وطريقة انعقادها. ويخضع التسجيل للتأكيد والطاقة الاستيعابية والأهلية والتعليمات الخاصة بالفعالية. إذا تعذر حضورك، يرجى إبلاغ المنظم في أقرب وقت معقول. وتُذكر أي رسوم أو شروط إلغاء أو ترتيبات وصول أو قواعد إضافية للمشاركين ضمن تفاصيل الفعالية المعنية.',
            'على المشاركين التصرف باحترام واتباع التعليمات القانونية للمنظمين. لا يُسمح بالتحرش أو التمييز أو التهديد أو الترهيب أو الاستغلال أو الإساءة أو الرشوة أو السلوك المعرقل أو إساءة استخدام معلومات المشاركين. ويجوز للمنظم رفض الدخول أو إخراج مشارك عندما يكون ذلك ضرورياً بصورة معقولة للسلامة أو لحسن سير النشاط، مع مراعاة القانون المنطبق.',
          ],
        },
        {
          id: 'terms-user-conduct',
          title: 'الاستخدام والسلوك المقبول',
          paragraphs: ['يجب استخدام الموقع بصورة قانونية ومحترمة. ويُحظر عليك:'],
          bullets: [
            'انتحال الهوية أو الصلاحية أو الجهة أو المؤهلات أو العلاقة بالمنتدى أو تقديم معلومات مضللة بشأنها.',
            'استخدام الموقع للتحرش أو التمييز أو الاستغلال أو التهديد أو الاحتيال أو إلحاق الضرر بالآخرين.',
            'إرسال معلومات كاذبة أو مضللة أو غير قانونية أو منتهكة للحقوق أو ضارة أو غير مصرح بها.',
            'محاولة تجاوز الحماية أو تعطيل الموقع أو إدخال برمجيات ضارة أو جمع معلومات مقيّدة آلياً أو عرقلة استخدام الآخرين.',
            'جمع المعلومات الشخصية أو مواد المشاريع أو إعادة استخدامها دون إذن، أو استخدام اسم المنتدى أو شعاره أو مواده لإيهام الآخرين بوجود تزكية لم تصدر عنه.',
            'استخدام فعالية أو خدمة للمنتدى للترويج لحزب سياسي أو للإيحاء بأن المنتدى يتبنى موقفاً سياسياً. تصف وثائق الحوكمة الخاصة بالمنتدى نهجاً مقصوداً قائماً على عدم التحزب والتركيز على الأعمال، وقد تتضمن قواعد النشاط تفاصيل إضافية.',
          ],
        },
        {
          id: 'terms-submissions',
          title: 'المعلومات والمواد التي ترسلها',
          paragraphs: [
            'تبقى مسؤولاً عن المعلومات والمواد التي ترسلها، وتؤكد امتلاكك الحق في تقديمها. لا ترسل مواد سرية أو حساسة أو تخص طرفاً ثالثاً إلا إذا كان ذلك ضرورياً وكنت مخولاً بمشاركتها وتوفرت قناة آمنة مناسبة.',
            'تمنح المنتدى إذناً باستلام ما ترسله ومراجعته وحفظه واستخدامه بالقدر اللازم بصورة معقولة للرد عليك وتقييم الطلب وإدارة الخدمة المعنية وحماية المنصة والوفاء بالالتزامات المنطبقة. ولا ينقل هذا الإذن ملكية موادك إلى المنتدى. ولن ننشر إرسالاً خاصاً دون مسوغ أو إذن مناسب.',
          ],
        },
        {
          id: 'terms-intellectual-property',
          title: 'الملكية الفكرية',
          paragraphs: [
            'ما لم توضح الصفحة خلاف ذلك، تعود حقوق نصوص الموقع وتصميمه ورسوماته وهوية المنتدى إلى أصحاب الحقوق أو المرخص لهم، وتحميها قوانين الملكية الفكرية المنطبقة. يمكنك الاطلاع على المحتوى العام واستخدامه للرجوع الشخصي أو الداخلي في الأعمال. ولا يجوز نسخه أو تعديله أو توزيعه أو استغلاله تجارياً أو نسبته إليك دون إذن، إلا في الحدود التي يسمح بها القانون.',
            'تبقى أسماء الجهات وشعاراتها وصورها وموادها العائدة لطرف ثالث ملكاً لأصحابها. ولا يمنحك الإعلان أو الرابط ترخيصاً بتلك المواد ولا يدل بحد ذاته على تزكية من المنتدى.',
          ],
        },
        {
          id: 'terms-third-party',
          title: 'الخدمات والروابط الخارجية',
          paragraphs: [
            'قد يحتوي الموقع على روابط خارجية أو يعتمد على خدمات أطراف أخرى. ويتحكم مزودوها بها وفق شروطهم وممارسات الخصوصية والتوافر الخاصة بهم. ولا يتحمل المنتدى مسؤولية محتواهم أو تشغيلهم المستقل. استخدم تلك الخدمات وفق تقديرك وراجع شروطها قبل مشاركة المعلومات أو إجراء معاملة.',
          ],
        },
        {
          id: 'terms-disclaimers',
          title: 'إخلاء المسؤولية وحدودها',
          paragraphs: [
            'بالقدر الذي يسمح به القانون، يُقدّم الموقع ومحتواه العام «بحسب التوافر». ولا يضمن المنتدى اكتمال المعلومات أو حداثتها أو عمل الموقع دون انقطاع أو أخطاء أو تحقق نتيجة معينة من استخدامه. تحقّق من الوقائع المهمة لدى مصدرها قبل التصرف بناءً عليها.',
            'لا تستبعد هذه الشروط أو تحد من أي مسؤولية أو حق لا يجوز استبعاده أو الحد منه قانوناً. وبالقدر الذي يسمح به القانون، لا يكون المنتدى مسؤولاً عن الخسائر غير المباشرة أو التبعية الناتجة عن استخدام الموقع أو الاعتماد على إعلان أو تعاملات المستخدمين مع أطراف أخرى. ولا يحد ذلك من المسؤولية عن الاحتيال أو السلوك المتعمد أو أي مسؤولية لا يسمح القانون المنطبق بتقييدها.',
          ],
        },
        {
          id: 'terms-privacy',
          title: 'الخصوصية',
          paragraphs: [
            'يوضح إشعار الخصوصية كيفية التعامل مع المعلومات الشخصية، ويُعد جزءاً من المعلومات المنظمة لاستخدامك الموقع. يرجى قراءته قبل إرسال المعلومات. وإذا تعارضت هذه الشروط مع إشعار الخصوصية فيما يخص التعامل مع المعلومات الشخصية، فيُعمل بإشعار الخصوصية في ذلك الموضوع، دون المساس بأي حقوق قانونية إلزامية.',
          ],
        },
        {
          id: 'terms-suspension',
          title: 'التعليق وإنهاء الاستخدام',
          paragraphs: [
            'يمكنك التوقف عن استخدام الموقع في أي وقت. ويجوز للمنتدى تعليق الوصول أو تقييده إذا اعتقد بصورة معقولة أن الشروط قد خولفت أو أن الموقع معرض للخطر أو أن الإجراء لازم لحماية شخص أو للامتثال للقانون أو أن الخدمة ستتوقف. وحيثما كان ذلك مناسباً ومسموحاً، سيقدم المنتدى إشعاراً وفرصة لمعالجة المشكلة.',
            'تظل الأحكام التي تقتضي طبيعتها الاستمرار بعد انتهاء الوصول سارية، بما فيها الأحكام المتعلقة بالمواد المرسلة والملكية الفكرية وإخلاء المسؤولية والنزاعات.',
          ],
        },
        {
          id: 'terms-law',
          title: 'القانون المنطبق وتسوية النزاعات',
          paragraphs: [
            'تخضع هذه الشروط للقوانين الإلزامية المنطبقة على مشغّل الموقع والمستخدم. وقبل الإطلاق العام، يجب على المنتدى تأكيد الهوية القانونية للمشغّل ومكان تأسيسه وتحديد المحاكم المختصة أو آلية تسوية النزاعات. ولا تنتقص هذه الشروط من أي حماية إلزامية للمستهلك أو المستخدم تنطبق عليك.',
            'نشجعك على التواصل مع المنتدى أولاً لفهم المشكلة ومحاولة حلها ودياً متى أمكن. ولا يمنع ذلك أي طرف من اللجوء إلى وسيلة رسمية متاحة بموجب القانون المنطبق.',
          ],
        },
        {
          id: 'terms-changes',
          title: 'تعديل الشروط',
          paragraphs: [
            'قد نراجع هذه الشروط مع تطور الموقع والخدمات. ويوضح تاريخ «آخر تحديث» وقت إعداد النسخة الحالية. وسنبلغك بالتغييرات الجوهرية عبر الموقع أو وسيلة مناسبة أخرى حيثما تطلب ذلك. ويعني استمرارك في استخدام الموقع بعد سريان الشروط المحدّثة موافقتك عليها، إلا إذا تطلب القانون المنطبق طريقة موافقة مختلفة.',
          ],
        },
        {
          id: 'terms-contact',
          title: 'التواصل',
          paragraphs: [
            `للاستفسار عن هذه الشروط أو الموقع أو إعلان فرصة أو طلب خدمة، تواصل عبر ${forumContact.email}. وينبغي إضافة الاسم القانوني للمشغّل وعنوانه البريدي وأي قناة رسمية للشكاوى بعد التحقق منها.`,
          ],
        },
      ],
    },
  },
}

export default legalContent

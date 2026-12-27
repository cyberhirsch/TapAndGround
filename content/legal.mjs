// Impressum and privacy policy. `c` is content/config.mjs, `ph(value, label)`
// prints the value or a highlighted placeholder.
const addr = (c, ph, name, country) => `<address>${ph(c.ownerName, name)}<br>${c.siteName.replace('&', '&amp;')}<br>${c.street}<br>${c.city}<br>${country}</address>`;

export default {
  de: (c, ph) => ({
    title: 'Impressum & Datenschutzerklärung',
    impressum: ['Impressum', [
      ['Angaben gemäß § 5 DDG', addr(c, ph, 'Vollständiger Name', 'Deutschland')],
      ['Kontakt', `<p>E-Mail: ${ph(c.email, 'E-Mail-Adresse')}${c.phone ? `<br>Telefon: ${c.phone}` : ''}<br><a href="../en/contact.html">Kontaktformular (Englisch)</a></p>`],
      ...(c.taxNote ? [['Umsatzsteuer', `<p>${ph(c.taxNote, 'USt-IdNr. oder Hinweis auf § 19 UStG, falls zutreffend')}</p>`]] : []),
      ['Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV', `<p>${ph(c.ownerName, 'Vollständiger Name')}, Anschrift wie oben</p>`],
      ['Hinweis', '<p>EFT (Emotional Freedom Technique) dient ausschließlich der persönlichen Entwicklung, dem Stressmanagement und der Selbstregulation. Es ist keine Psychotherapie oder medizinische Behandlung und ersetzt nicht den Besuch bei Ärztinnen und Ärzten, in der Psychotherapie oder in einer zugelassenen Heilpraktikerpraxis. Ich diagnostiziere und behandle keine körperlichen oder psychischen Erkrankungen und gebe keine Heilversprechen.</p>'],
    ]],
    privacy: ['Datenschutzerklärung', [
      ['Verantwortliche Person', `<p>Verantwortlich für die Datenverarbeitung auf dieser Website ist die im Impressum genannte Person. Sie erreichen mich unter ${ph(c.email, 'E-Mail-Adresse')}.</p>`],
      ['Aufruf der Website', `<p>Beim Aufruf der Website verarbeitet der Hosting-Anbieter ${ph(c.hostingProvider, 'Hosting-Anbieter')} technisch notwendige Daten wie IP-Adresse, Zeitpunkt, aufgerufene Seite und Browsertyp, um die Website sicher bereitzustellen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist der sichere und stabile Betrieb.</p>`],
      ['Cookies und Analyse', '<p>Diese Website setzt keine Cookies, verwendet keine Analyse- oder Werbedienste und lädt keine Schriften von Dritten.</p>'],
      ['Kontaktaufnahme', `<p>Wenn Sie mir schreiben, verarbeite ich Name, E-Mail-Adresse, Thema und Nachricht, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, bei allgemeinen Fragen Art. 6 Abs. 1 lit. f DSGVO. ${c.formEndpoint ? `Das Formular wird technisch bereitgestellt durch ${ph(c.formProvider, 'Formular-Anbieter')}. Ihre Angaben werden dabei in den USA gespeichert und per E-Mail an mich weitergeleitet. Laut Formspree gelten dafür die EU-Standardvertragsklauseln.` : 'Das Formular öffnet Ihr eigenes E-Mail-Programm. Diese Website speichert Ihre Eingaben nicht.'} Ich lösche Anfragen, sobald sie erledigt sind und keine gesetzlichen Aufbewahrungspflichten bestehen.</p>`],
      ['Sitzungen und Gesundheitsdaten', '<p>Für Sitzungen verarbeite ich die Daten, die für Terminabsprache, Durchführung und Abrechnung nötig sind (Art. 6 Abs. 1 lit. b und c DSGVO). Angaben zu Ihrer Gesundheit verarbeite ich nur mit Ihrer ausdrücklichen Einwilligung (Art. 9 Abs. 2 lit. a DSGVO).</p>'],
      ['Zoom', '<p>Sitzungen finden über Zoom statt, einen Dienst der Zoom Communications, Inc., USA. Dabei verarbeitet Zoom unter anderem Anzeigename, IP-Adresse, Geräte- und Verbindungsdaten sowie Bild und Ton. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO. Dabei können Daten in die USA übertragen werden. Weitere Informationen stehen in der Datenschutzerklärung von Zoom.</p>'],
      ['Newsletter', `<p>Den Newsletter sende ich nur mit Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Nach der Anmeldung schreibe ich Ihnen eine E-Mail, in der Sie Ihre Adresse bestätigen. Erst danach erhalten Sie den Newsletter. Sie können Ihre Einwilligung jederzeit widerrufen, zum Beispiel mit einer kurzen E-Mail an mich. Die Anmeldung wird technisch bereitgestellt durch ${ph(c.newsletterProvider, 'Newsletter-Anbieter')}. Ihre E-Mail-Adresse wird dabei in den USA gespeichert und per E-Mail an mich weitergeleitet. Laut Formspree gelten dafür die EU-Standardvertragsklauseln.</p>`],
      ['Instagram', '<p>Diese Website enthält nur einen einfachen Link zu meinem Instagram-Profil. Erst wenn Sie ihn anklicken, werden Daten an Instagram übertragen, einen Dienst der Meta Platforms Ireland Limited, Irland. Für die Verarbeitung dort gilt die Datenschutzerklärung von Instagram.</p>'],
      ['Ihre Rechte', '<p>Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Datenübertragbarkeit. Eine Einwilligung können Sie jederzeit mit Wirkung für die Zukunft widerrufen. <strong>Der Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO können Sie aus Gründen Ihrer besonderen Situation widersprechen.</strong> Außerdem können Sie sich bei einer Datenschutzaufsichtsbehörde beschweren, zum Beispiel an Ihrem Wohnort oder an meinem Sitz.</p>'],
    ]],
  }),
  en: (c, ph) => ({
    title: 'Impressum & Privacy Policy',
    impressum: ['Impressum', [
      ['Information according to § 5 DDG', addr(c, ph, 'Your full name', 'Germany')],
      ['Contact', `<p>Email: ${ph(c.email, 'your email')}${c.phone ? `<br>Phone: ${c.phone}` : ''}<br><a href="contact.html">Contact form</a></p>`],
      ...(c.taxNote ? [['VAT', `<p>${ph(c.taxNote, 'VAT ID or § 19 UStG small-business note, if applicable')}</p>`]] : []),
      ['Responsible for content according to § 18 (2) MStV', `<p>${ph(c.ownerName, 'Your full name')}, address as above</p>`],
    ]],
    privacy: ['Privacy Policy', [
      ['Who is responsible', `<p>The person named in the Impressum is responsible for data processing on this website. You can reach me at ${ph(c.email, 'your email')}.</p>`],
      ['Visiting the website', `<p>When you open this website, the hosting provider ${ph(c.hostingProvider, 'hosting provider')} processes technically necessary data such as your IP address, the time, the page opened and your browser type, in order to deliver the website securely. The legal basis is Art. 6(1)(f) GDPR. My legitimate interest is secure and stable operation.</p>`],
      ['Cookies and analytics', '<p>This website sets no cookies, uses no analytics or advertising services and loads no fonts from third parties.</p>'],
      ['Contacting me', `<p>When you write to me, I process your name, email address, topic and message to answer your enquiry. The legal basis is Art. 6(1)(b) GDPR, or Art. 6(1)(f) GDPR for general questions. ${c.formEndpoint ? `The form is provided by ${ph(c.formProvider, 'form provider')}. Your details are stored in the USA and forwarded to me by email. According to Formspree, the EU standard contractual clauses apply to this.` : 'The form opens your own email app. This website does not store what you enter.'} I delete enquiries once they are dealt with, unless the law requires me to keep them.</p>`],
      ['Sessions and health data', '<p>For sessions, I process the data needed for scheduling, holding and invoicing them (Art. 6(1)(b) and (c) GDPR). I process information about your health only with your explicit consent (Art. 9(2)(a) GDPR).</p>'],
      ['Zoom', '<p>Sessions take place on Zoom, a service of Zoom Communications, Inc., USA. Zoom processes data including your display name, IP address, device and connection data, and video and audio. The legal basis is Art. 6(1)(b) GDPR. Data may be transferred to the USA. More information is available in Zoom’s privacy statement.</p>'],
      ['Newsletter', `<p>I send the newsletter only with your consent (Art. 6(1)(a) GDPR). After you sign up, I email you to ask you to confirm your address. You only receive the newsletter once you have confirmed. You can withdraw your consent at any time, for example with a short email to me. The sign-up form is provided by ${ph(c.newsletterProvider, 'newsletter provider')}. Your email address is stored in the USA and forwarded to me by email. According to Formspree, the EU standard contractual clauses apply to this.</p>`],
      ['Instagram', '<p>This website contains only a simple link to my Instagram profile. Data is sent to Instagram, a service of Meta Platforms Ireland Limited, Ireland, only when you click it. Instagram’s own privacy policy applies there.</p>'],
      ['Your rights', '<p>You have the right to access, correct, delete and restrict the processing of your data, and to data portability. You can withdraw consent at any time with effect for the future. <strong>You can object to processing based on Art. 6(1)(f) GDPR on grounds relating to your particular situation.</strong> You can also complain to a data protection authority, for example where you live or where I am based.</p>'],
    ]],
  }),
  tr: (c, ph) => ({
    title: 'Impressum ve Gizlilik Politikası',
    impressum: ['Impressum (Yasal Bilgiler)', [
      ['Almanya Dijital Hizmetler Yasası (DDG) § 5 uyarınca bilgiler', addr(c, ph, 'Adınız ve soyadınız', 'Almanya')],
      ['İletişim', `<p>E-posta: ${ph(c.email, 'e-posta adresiniz')}${c.phone ? `<br>Telefon: ${c.phone}` : ''}<br><a href="iletisim.html">İletişim formu</a></p>`],
      ...(c.taxNote ? [['KDV', `<p>${ph(c.taxNote, 'KDV numarası veya geçerliyse § 19 UStG notu')}</p>`]] : []),
      ['MStV § 18 (2) uyarınca içerikten sorumlu kişi', `<p>${ph(c.ownerName, 'Adınız ve soyadınız')}, adres yukarıdaki gibidir</p>`],
    ]],
    privacy: ['Gizlilik Politikası', [
      ['Veri sorumlusu', `<p>Bu web sitesindeki veri işlemeden Impressum bölümünde adı geçen kişi sorumludur. Bana ${ph(c.email, 'e-posta adresiniz')} adresinden ulaşabilirsiniz.</p>`],
      ['Web sitesinin ziyareti', `<p>Siteyi açtığınızda barındırma sağlayıcısı ${ph(c.hostingProvider, 'barındırma sağlayıcısı')}, siteyi güvenli biçimde sunmak için IP adresi, zaman, açılan sayfa ve tarayıcı türü gibi teknik olarak gerekli verileri işler. Hukuki dayanak GDPR md. 6(1)(f)’dir. Meşru menfaatim sitenin güvenli ve istikrarlı çalışmasıdır.</p>`],
      ['Çerezler ve analiz', '<p>Bu site çerez yerleştirmez, analiz veya reklam hizmeti kullanmaz ve üçüncü taraflardan yazı tipi yüklemez.</p>'],
      ['Benimle iletişim', `<p>Bana yazdığınızda, talebinizi yanıtlamak için adınızı, e-posta adresinizi, konuyu ve mesajınızı işlerim. Hukuki dayanak GDPR md. 6(1)(b), genel sorularda md. 6(1)(f)’dir. ${c.formEndpoint ? `Form şu sağlayıcı tarafından sunulur: ${ph(c.formProvider, 'form sağlayıcısı')}. Bilgileriniz ABD’de saklanır ve bana e-postayla iletilir. Formspree’nin beyanına göre bunun için AB standart sözleşme maddeleri geçerlidir.` : 'Form kendi e-posta uygulamanızı açar. Bu site girdiğiniz bilgileri saklamaz.'} Yasal saklama yükümlülüğü yoksa, talebiniz sonuçlandığında verileri silerim.</p>`],
      ['Seanslar ve sağlık verileri', '<p>Seanslar için randevu, uygulama ve faturalama amacıyla gerekli verileri işlerim (GDPR md. 6(1)(b) ve (c)). Sağlığınızla ilgili bilgileri yalnızca açık rızanızla işlerim (GDPR md. 9(2)(a)).</p>'],
      ['Zoom', '<p>Seanslar, ABD merkezli Zoom Communications, Inc. şirketinin hizmeti olan Zoom üzerinden yapılır. Zoom; görünen ad, IP adresi, cihaz ve bağlantı verileri ile görüntü ve ses gibi verileri işler. Hukuki dayanak GDPR md. 6(1)(b)’dir. Veriler ABD’ye aktarılabilir. Daha fazla bilgiyi Zoom’un gizlilik bildiriminde bulabilirsiniz.</p>'],
      ['Bülten', `<p>Bülteni yalnızca rızanızla gönderirim (GDPR md. 6(1)(a)). Kaydolduktan sonra adresinizi onaylamanız için size bir e-posta gönderirim. Bülteni ancak onayınızdan sonra alırsınız. Rızanızı istediğiniz zaman, örneğin bana kısa bir e-posta yazarak geri çekebilirsiniz. Kayıt formu şu sağlayıcı tarafından sunulur: ${ph(c.newsletterProvider, 'bülten sağlayıcısı')}. E-posta adresiniz ABD’de saklanır ve bana e-postayla iletilir. Formspree’nin beyanına göre bunun için AB standart sözleşme maddeleri geçerlidir.</p>`],
      ['Instagram', '<p>Bu web sitesinde Instagram profilime yalnızca basit bir bağlantı bulunur. Veriler, ancak bağlantıya tıkladığınızda Meta Platforms Ireland Limited (İrlanda) şirketinin bir hizmeti olan Instagram’a iletilir. Orada Instagram’ın kendi gizlilik politikası geçerlidir.</p>'],
      ['Haklarınız', '<p>Verilerinize erişme, düzeltme, silme, işlenmesini kısıtlama ve veri taşınabilirliği haklarına sahipsiniz. Rızanızı ileriye dönük olarak istediğiniz zaman geri çekebilirsiniz. <strong>GDPR md. 6(1)(f)’ye dayanan işlemelere, özel durumunuzdan kaynaklanan nedenlerle itiraz edebilirsiniz.</strong> Ayrıca örneğin yaşadığınız yerdeki veya bulunduğum yerdeki veri koruma kurumuna şikâyette bulunabilirsiniz.</p>'],
    ]],
  }),
};

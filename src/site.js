// Preselect the topic when arriving from a service or call button.
const topic = document.querySelector('#topic');
const wanted = new URLSearchParams(location.search).get('topic');
if (topic && [...topic.options].some(o => o.value === wanted)) topic.value = wanted;

for (const form of document.querySelectorAll('form[data-form]')) {
  form.addEventListener('submit', async event => {
    const status = form.querySelector('.status');
    const d = form.dataset;
    const connected = form.getAttribute('action');
    event.preventDefault();
    const news = d.form === 'newsletter';
    const data = new FormData(form);
    if (connected) {
      // Readable topic and subject line in the email that arrives.
      const chosen = news ? 'Newsletter' : topic.selectedOptions[0].text;
      data.set('topic', chosen);
      data.set('language', document.documentElement.lang);
      data.set('_subject', `Tap & Ground: ${chosen}`);
      const button = form.querySelector('button');
      button.disabled = true;
      try {
        const r = await fetch(connected, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.textContent = d.sent;
      } catch { status.textContent = d.fail; }
      button.disabled = false;
    } else if (d.mail) {
      const subject = topic.selectedOptions[0].text;
      const body = `${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`;
      location.href = `mailto:${d.mail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = d.mailmsg;
    } else status.textContent = d.off;
  });
}

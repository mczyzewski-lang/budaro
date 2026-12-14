// Wspólna logika: kod SMS po formularzu i przekazanie stanu do strony oferty.
// W przeglądarce zostaje tylko imię, odpowiedzi i identyfikator leada. Telefonu i e-maila nie zapisujemy.
import { requestSmsCode, verifySmsCode, track, normalizePhone } from './lead';

export type OfferState = {
  variant: 'v3' | 'gpt'; name: string; model: string | null; models?: string[]; grade: string; score: number;
  constraint: string; parts: [string, string][]; answers: Record<string, string>;
  leadEventId: string; token: string; returning: boolean; demo?: boolean;
};
const KEY = 'budaro_offer';
export const saveOffer = (s: OfferState) => { try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
export const loadOffer = (): OfferState | null => { try { return JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch { return null; } };
/** Czy ta przeglądarka kończyła już quiz. Z danych: powracający są częściej gotowi do zakupu. */
export function markVisit(): boolean {
  try { const n = Number(localStorage.getItem('budaro_quiz_done') || 0); localStorage.setItem('budaro_quiz_done', String(n + 1)); return n > 0; } catch { return false; }
}

/**
 * Krok z danymi (imię, e-mail, zgoda po wpisaniu poprawnego adresu) i okno z kodem SMS.
 * onContact: wysyła leada z samym e-mailem i zwraca jego identyfikator (albo null przy błędzie).
 * onPhone: dopisuje do leada numer telefonu przed wysłaniem kodu.
 */
export function initContact(root: HTMLElement, form: HTMLFormElement, opts: {
  onContact: (d: { name: string; email: string; hp: string }) => Promise<string | null>;
  onPhone: (phone: string) => void | Promise<void>;
  onVerified: (token: string, name: string) => void;
  /** opóźnienie otwarcia okna SMS w ms (np. żeby najpierw pokazać wczytującą się ofertę) */
  modalDelay?: number;
}) {
  const f = form.elements as any, modal = root.querySelector<HTMLDialogElement>('[data-sms-modal]')!;
  const wrap = form.querySelector<HTMLElement>('[data-consent-wrap]')!, errEl = form.querySelector<HTMLElement>('[data-err]')!;
  const err = (m: string, field?: HTMLElement) => { errEl.textContent = m; errEl.classList.toggle('hidden', !m); field?.focus(); };
  const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());
  // zgoda pokazuje się dopiero, gdy adres ma @ i co najmniej dwa znaki po kropce
  f.email.addEventListener('input', () => { if (emailOk(f.email.value)) wrap.hidden = false; });
  let leadId = '', name = '', phone = '';
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    name = f.name.value.trim(); const email = f.email.value.trim();
    if (!name) return err('Podaj imię.', f.name);
    if (!emailOk(email)) return err('Podaj poprawny adres e-mail.', f.email);
    wrap.hidden = false;
    if (!f.consent.checked) return err('Zaznacz zgodę, żebyśmy mogli wysłać ofertę.', f.consent);
    err('');
    const btn = form.querySelector<HTMLButtonElement>('[data-submit]')!, label = btn.textContent; btn.disabled = true; btn.textContent = 'Chwila…';
    const id = await opts.onContact({ name, email, hp: f.company_site.value }); btn.disabled = false; btn.textContent = label;
    if (!id) return err('Nie udało się wysłać zgłoszenia. Spróbuj ponownie albo zadzwoń: +48 736 441 555.');
    leadId = id; track('contact_step_done'); setTimeout(() => { if (!modal.open) modal.showModal(); setTimeout(() => phoneIn.focus(), 350); }, opts.modalDelay ?? 0);
  });
  // okno SMS
  const phoneIn = modal.querySelector<HTMLInputElement>('[data-sms-phone-input]')!, send = modal.querySelector<HTMLButtonElement>('[data-sms-send]')!;
  const code = modal.querySelector<HTMLInputElement>('[data-sms-code]')!, submit = modal.querySelector<HTMLButtonElement>('[data-sms-submit]')!, mErr = modal.querySelector<HTMLElement>('[data-err]')!;
  const merr = (m: string) => { mErr.textContent = m; mErr.classList.toggle('hidden', !m); };
  modal.querySelector('[data-sms-close]')?.addEventListener('click', () => modal.close());
  let timer = 0;
  // klawiatura na telefonie: okno trzyma się widocznej części ekranu, a aktywne pole i przycisk zostają na widoku
  const vv = window.visualViewport;
  const fit = () => { if (!vv || !modal.open) return; const kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
    modal.style.top = vv.offsetTop + 'px'; modal.style.bottom = kb + 'px'; modal.style.maxHeight = vv.height + 'px'; modal.classList.toggle('kb', kb > 80); };
  vv?.addEventListener('resize', fit); vv?.addEventListener('scroll', fit);
  modal.addEventListener('focusin', (e) => { const el = e.target as HTMLElement; setTimeout(() => { fit(); (el.closest('[data-keep]') ?? el).scrollIntoView({ block: 'center' }); }, 320); });
  keepInView(form);
  send.addEventListener('click', async () => {
    // prefiks z listy; +48 idzie przez zwykłą walidację polskiej komórki, inne kraje: prefiks + cyfry bez zera na początku
    const pre = modal.querySelector<HTMLSelectElement>('[data-sms-prefix]')?.value || '+48', raw = phoneIn.value.trim(), typed = /^(\+|00)/.test(raw.replace(/\s/g, ''));
    const p = typed || pre === '+48' ? normalizePhone(raw) : normalizePhone(pre + raw.replace(/\D/g, '').replace(/^0+/, ''));
    if (!p) return merr('Podaj poprawny numer komórkowy, np. 600 100 200.');
    merr(''); phone = p; send.disabled = true; send.textContent = 'Wysyłam…';
    await opts.onPhone(p);
    const ok = await requestSmsCode(p, leadId); track('sms_code_sent', { ok });
    if (!ok) { send.disabled = false; send.textContent = 'Wyślij kod'; return merr('Nie udało się wysłać kodu. Spróbuj ponownie za chwilę.'); }
    code.disabled = false; code.focus();
    let s = 180; clearInterval(timer); timer = window.setInterval(() => { send.textContent = s > 0 ? `Ponów za ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : 'Wyślij ponownie'; if (s-- <= 0) { send.disabled = false; clearInterval(timer); } }, 1000);
  });
  code.addEventListener('input', () => { code.value = code.value.replace(/\D/g, '').slice(0, 4); submit.disabled = code.value.length !== 4; });
  submit.addEventListener('click', async () => {
    submit.disabled = true; const token = await verifySmsCode(phone, code.value, leadId); submit.disabled = false;
    if (!token) { track('sms_code_wrong'); return merr('Kod się nie zgadza. Sprawdź SMS albo wyślij kod ponownie.'); }
    track('sms_verified'); opts.onVerified(token, name);
  });
  return { leadId: () => leadId };
}

/** Po dotknięciu pola przewija je na środek widocznej części ekranu (klawiatura na telefonie potrafi je zasłonić). */
export function keepInView(el: HTMLElement) {
  el.addEventListener('focusin', (e) => { const t = e.target as HTMLElement; if (!t.matches('input:not([type=checkbox]), select, textarea')) return; setTimeout(() => t.scrollIntoView({ block: 'center', behavior: 'smooth' }), 320); });
}

// Wspólna logika: kod SMS po formularzu i przekazanie stanu do strony oferty.
// W przeglądarce zostaje tylko imię, odpowiedzi i identyfikator leada. Telefonu i e-maila nie zapisujemy.
import { requestSmsCode, verifySmsCode, smsDemo, track } from './lead';

export type OfferState = {
  variant: 'v3' | 'gpt'; name: string; model: string | null; grade: string; score: number;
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

/** Obsługa kroku [data-step="sms"]. onVerified dostaje token z CRM. */
export function initSms(root: HTMLElement, opts: { onVerified: (token: string) => void; onBack: () => void }) {
  const step = root.querySelector<HTMLElement>('[data-step="sms"]')!;
  const input = step.querySelector<HTMLInputElement>('[data-sms-code]')!, errEl = step.querySelector<HTMLElement>('[data-err]')!;
  const again = step.querySelector<HTMLButtonElement>('[data-sms-again]')!;
  let phone = '', leadId = '', timer = 0;
  const err = (m: string) => { errEl.textContent = m; errEl.classList.toggle('hidden', !m); };
  step.querySelector<HTMLElement>('[data-sms-demo]')!.hidden = !smsDemo;
  function cooldown() {
    let s = 30; again.disabled = true; clearInterval(timer);
    timer = window.setInterval(() => { again.textContent = s > 0 ? `Wyślij kod ponownie (${s--} s)` : 'Wyślij kod ponownie'; if (s < 0) { again.disabled = false; clearInterval(timer); } }, 1000);
  }
  async function send() { cooldown(); const ok = await requestSmsCode(phone, leadId); track('sms_code_sent', { ok }); if (!ok) err('Nie udało się wysłać kodu. Spróbuj ponownie za chwilę.'); }
  again.addEventListener('click', () => { err(''); send(); });
  step.querySelector('[data-sms-change]')!.addEventListener('click', opts.onBack);
  input.addEventListener('input', () => { input.value = input.value.replace(/\D/g, '').slice(0, 4); });
  step.querySelector('form')!.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (input.value.length !== 4) return err('Wpisz 4 cyfry z SMS-a.');
    const btn = step.querySelector<HTMLButtonElement>('[data-sms-submit]')!; btn.disabled = true;
    const token = await verifySmsCode(phone, input.value, leadId); btn.disabled = false;
    if (!token) { track('sms_code_wrong'); return err('Kod się nie zgadza. Sprawdź SMS albo wyślij kod ponownie.'); }
    track('sms_verified'); opts.onVerified(token);
  });
  return { start(p: string, id: string) { phone = p; leadId = id; input.value = ''; err(''); step.querySelector('[data-sms-phone]')!.textContent = p.replace(/^\+48/, '').replace(/(\d{3})(?=\d)/g, '$1 '); send(); setTimeout(() => input.focus(), 50); } };
}

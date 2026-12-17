# Attivare account e pagamenti

Prima tutto in **test** (sandbox Stripe), poi si ripetono i punti 3, 4 e 6 con i valori **live**.
Le chiavi segrete vanno solo nei punti indicati: mai in chat, mai in un file del sito.

> Fatto il 17 dicembre 2026: punti 1 e 2. I punti 3, 4 e 6 si fanno insieme con un comando solo, nel terminale:
> `node tools/connect-stripe.mjs --site http://localhost:4321`

1. **Crea il progetto** su supabase.com (regione europea). Poi, da questa cartella:
   ```bash
   npx supabase login
   npx supabase link --project-ref CODICE_PROGETTO
   npx supabase db push --remote
   npx supabase functions deploy
   ```
2. **Carica le chiavi delle guide**: Supabase → SQL Editor, incolla il contenuto di `private/guide-keys.sql` ed esegui.
   (Il file si crea con `node tools/build-locked.mjs`.)
3. **Webhook Stripe**: Stripe → Developers → Webhooks → aggiungi l'indirizzo
   `https://CODICE_PROGETTO.supabase.co/functions/v1/stripe-webhook` con questi eventi:
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `charge.refunded`.
4. **Segreti**: Supabase → Edge Functions → Secrets:
   - `STRIPE_WEBHOOK_SECRET`: il "signing secret" (`whsec_…`) del webhook appena creato
   - `STRIPE_SECRET_KEY`: una chiave Stripe con restrizioni (`rk_…`), sola lettura su Checkout Sessions, PaymentIntents, Charges, Products, Coupons e Promotion Codes
5. **Login via email**, Supabase → Authentication:
   - URL Configuration: Site URL `https://spinup.itsaconceptofmindset.workers.dev/playbooks/account`; aggiungi lo stesso indirizzo e `http://localhost:4321/playbooks/account.html` ai Redirect URLs
   - Providers → Email: lascia attiva la conferma dell'email
   - SMTP: collega un servizio di invio (per esempio Resend) con un tuo dominio. Senza, le email arrivano solo ai membri del progetto Supabase, e pochissime all'ora: basta per le prove, non per i clienti
   - Email Templates, "Magic Link" **e** "Confirm signup": aggiungi `Your code: {{ .Token }}` accanto al link
6. **Sito**: scrivi URL e chiave *publishable* in `playbooks/account-config.js`, poi crea i link di pagamento:
   ```bash
   node tools/setup-stripe.mjs --site http://localhost:4321
   ```
   Chiede una chiave Stripe con scrittura su Products, Prices e Payment Links. Per la versione pubblica si rilancia senza `--site`.
7. **Prova**: compra con la carta `4242 4242 4242 4242`, chiudi la pagina prima di tornare al sito, poi entra con l'email usata: la guida deve esserci. Rimborsa da Stripe: deve sparire.

## Codici sconto
Si creano su Stripe e valgono subito, senza toccare il sito: Stripe → Product catalog → Coupons → **Create coupon**.
- Scegli percentuale o importo in **USD**, durata **Once**, poi attiva **Use customer-facing promotion codes** e scrivi il codice: solo lettere e numeri, senza trattini o spazi.
- Puoi mettere scadenza, numero massimo di usi, ordine minimo (49 = solo il pacchetto completo) o prodotti precisi.
- Non usare "first-time order" né "specific customer": con i link di pagamento non funzionano, e il sito li rifiuta.
- Link da condividere con lo sconto già inserito: `…/playbooks/checkout?plan=bundle&code=CODICE`, oppure `…/playbooks/checkout?b=NOME-GUIDA&plan=single&code=CODICE`.
- Per fermarlo: apri il coupon e archivia il codice.
- Con il 100% di sconto il cliente non inserisce la carta e riceve comunque la guida.

## Regalare o ridare accesso
```bash
node tools/build-locked.mjs grant cliente@email.com all
```
Stampa una riga da eseguire nell'SQL Editor (al posto di `all` si può usare il nome di una guida).

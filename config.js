const SUPPORT_ENDPOINT = 'https://formsubmit.co/ajax/036fc01c8c363ddef32720d4c4d62fa5' // after activating, replace the email with FormSubmit's random string

const STORE_API = 'https://tld-store.talesoflightanddark.workers.dev' // public worker origin, e.g. https://tld-store.<sub>.workers.dev — empty = old Payment Links + FormSubmit flow
const RAZORPAY_CHECKOUT_JS = 'https://checkout.razorpay.com/v1/checkout.js'

// Privacy-friendly page-view beacon (no cookies; server stores only a daily-rotating hash). Never blocks the page.
if(STORE_API)addEventListener('load',()=>{try{
 if(!/^https?:$/.test(location.protocol)||/^(localhost|127\.)/.test(location.hostname))return // no counting for file:// or local previews
 const path=location.pathname.replace(/^\/talesoflightanddark/,'')||'/'
 navigator.sendBeacon(STORE_API+'/api/hit',new Blob([JSON.stringify({path,ref:document.referrer})],{type:'text/plain'}))
}catch{}})

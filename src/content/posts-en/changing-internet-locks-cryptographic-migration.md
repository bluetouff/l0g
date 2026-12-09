---
title: "Changing the locks on the internet"
seoTitle: "Post-quantum migration on the web: Chrome, TLS and certificates | l0g"
ogTitle: "Changing the locks on the internet"
description: "Chrome has set a deadline. Changing the web’s locks takes work from the certificate to the chip."
tags: ["Cryptography", "Cybersecurity", "Post-quantum", "Infrastructure"]
quickTake: {"fact": "Chrome plans to stop trusting certain certificate chains from 15 March 2027.", "importance": "Key exchange, website authentication and signed updates can migrate at different speeds.", "uncertainty": "The discoveries announced by OpenAI and Anthropic on 5 December remain confidential."}
pubDate: "2026-12-09T15:01:37+01:00"
updatedDate: "2026-12-09T15:01:37+01:00"
sourceUpdatedDate: "2026-12-09T15:01:37+01:00"
sourceArticle: "changer-serrures-internet-migration-cryptographique"
draft: false
ogImage: "/illustrations/news/migration-cryptographique-2026-12-09.jpg"
ogLayout: "immersive"
---

From **15 March 2027**, Chrome plans to put a full-page warning in front of sites whose certificate chains rely on certain certification authority keys. The server could still be running and answering requests. Visitors would hit the warning anyway. To keep the page accessible without the warning, the site will need a chain Chrome accepts. It is the most visible consequence of a week dominated by news about mathematics. [S14](#source-S14)

On **5 December 2026**, Anthropic and OpenAI said they had separately found weaknesses in some cryptographic mechanisms while testing unreleased models. The labs plan to finish moving their own systems in the **first half of 2027**, with critical systems tackled sooner. Chrome’s timetable applies to website operators and the authorities that issue their certificates. [S01](#source-S01) [S14](#source-S14)

## The discoveries the labs are keeping private

The two labs say the findings spare NIST’s post-quantum standards and pose no immediate threat to the public. They describe the work as separate from Anthropic’s published research on lattices, a family of mathematical structures. The methods, the precise mechanisms involved and the dates when the results were obtained remain private. [S01](#source-S01)

On **2 December**, three US agencies including the NSA and CISA had already called for faster replacement of existing cryptography after discussions with AI companies. Their joint statement records that decision. Outside cryptographers were able to scrutinise the published lattice research separately. [S02](#source-S02) [S04](#source-S04) [S05](#source-S05)

On **30 November**, the CIRG panel of cryptographers wrote that, at the parameters used in current NIST standards, the published method requires more computation than the best attacks already known. The cost remains far beyond practical reach. France’s cybersecurity agency, ANSSI, echoed that assessment on **4 December**. Its notice covers the published work and predates the joint statement from the two labs. [S04](#source-S04) [S05](#source-S05)

## A private connection and a site that can prove its identity

HTTPS uses a protocol called **TLS** to let a browser and server agree on how to protect their exchange. Several operations contribute during a full connection authenticated with a certificate. [S09](#source-S09)

**Key establishment** lets the client and server build shared secret material from information they exchange. **Authentication** links the connection to the expected party: the browser checks a certificate chain and, among other things, proof that the server holds the corresponding private key. TLS uses **symmetric authenticated encryption**, with derived secret keys, to protect the data and its integrity. [S09](#source-S09)

<figure class="infographic l0g-pqc-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 281" role="img" aria-labelledby="pqc-01-en-title pqc-01-en-desc" style="display:block;width:100%;height:auto">
<title id="pqc-01-en-title">Three protections in one connection</title>
<desc id="pqc-01-en-desc">Key establishment and certificate-based server authentication are two functions of TLS 1.3. Derived keys are used for authenticated symmetric encryption of data.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="438.8" height="279.8" rx="9" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<path d="M17 17H41" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<text x="17" y="44" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17.2" font-weight="500" fill="var(--color-bright,#f5f6f8)">Three protections in one connection</text>
<text x="17" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)">TLS 1.3 · functional diagram</text>
<rect x="17" y="84" width="193" height="81" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="keys"/>
<g transform="translate(35 108)"><path d="M0 5A4 4 0 1 1 2 -1L8 -7M5 -4L8 -1M7 -6L10 -3" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="50" y="112" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="keys">Key agreement</text>
<text x="29" y="142" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="keys">Establish a shared secret</text>
<rect x="230" y="84" width="193" height="81" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="cert"/>
<g transform="translate(248 108)"><path d="M-6 -7H4L7 -4V7H-6ZM4 -7V-4H7M-3 -2H3M-3 1H3M-3 4H1" fill="none" stroke="var(--color-topic-blue,#7aa2f7)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="264" y="112" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="cert">Authentication</text>
<text x="242" y="142" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="cert">Verify the server’s identity</text>
<path d="M113 165V179H220M326 165V179H220M220 179V192M216 188L220 192L224 188" fill="none" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="66" y="197" width="308" height="65" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="data"/>
<g transform="translate(89 226)"><path d="M-7 -1H7V7H-7ZM-4 -1V-4A4 4 0 0 1 4 -4V-1M0 3V5" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="107" y="221" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="14.2" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="data">Protected application channel</text>
<text x="107" y="244" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="data">Encrypted data with integrity protection</text>
</g>
</svg>
<figcaption>Functional view of TLS 1.3 with certificate-based server authentication. <a href="#source-S09">RFC 9846, sections 2 and 4</a>.</figcaption>
</figure>

These functions can rely on different families of mathematics and move at different speeds. NIST has standardised **ML-KEM** for establishing secrets, and **ML-DSA** and **SLH-DSA** for digital signatures. A signature lets a recipient check that a message was signed using the expected private key and that its content has been preserved. Encrypting the data serves its own purpose. [S06](#source-S06) [S07](#source-S07) [S08](#source-S08)

[Post-quantum cryptography](/en/glossary/cryptographie-postquantique/) runs on ordinary computers and is designed to withstand known quantum attacks. The transition reaches both the way a connection establishes a secret and the signatures used to authenticate an identity. [S04](#source-S04) [S06](#source-S06) [S07](#source-S07) [S08](#source-S08)

## Hybrid key exchange changes the size of the messages

To establish a secret, a browser and a server can combine a classical mechanism with a post-quantum one. The standardised **X25519MLKEM768** profile combines both secrets before TLS derives its keys. When implemented correctly, the design aims to retain protection if one component holds up. [S10](#source-S10)

That change is visible from the first messages. The browser’s hybrid contribution takes up **1,216 bytes**, and the server’s **1,120 bytes**. Those figures describe the fields carrying these contributions, only part of the handshake. [S06](#source-S06) [S10](#source-S10) [S11](#source-S11)

The effect on speed depends on the network path. Cloudflare describes an origin server asking the intermediary connecting to it for a different cryptographic contribution. The extra exchange adds a network round trip. Choosing the first message well can avoid it. [S18](#source-S18)

## Cloudflare sees one leg of the journey

On **3 December 2026**, Cloudflare said **73% of browser connections to its network** already used post-quantum key exchange. The company said classical certificates still authenticated those connections. Its post gives neither the exact measurement window nor the number of connections counted. [S16](#source-S16)

<figure class="infographic l0g-pqc-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 282" role="img" aria-labelledby="pqc-03-en-title pqc-03-en-desc" style="display:block;width:100%;height:auto">
<title id="pqc-03-en-title">Cloudflare’s 73% figure</title>
<desc id="pqc-03-en-desc">Cloudflare reports 73% post-quantum key agreement for browser connections to its network. The remaining 27% is calculated by subtraction. The figure does not cover the link to the origin server. These connections still use classical certificates.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="438.8" height="280.8" rx="9" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<path d="M17 17H41" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<text x="17" y="44" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17.2" font-weight="500" fill="var(--color-bright,#f5f6f8)">Cloudflare’s 73% figure</text>
<text x="17" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)">Browser connections · figure published 3 Dec 2026</text>
<text x="17" y="106" text-anchor="start" font-family="var(--font-mono,monospace)" font-size="18.4" font-weight="400" fill="var(--color-signal,#5eead4)">73%</text>
<text x="423" y="106" text-anchor="end" font-family="var(--font-mono,monospace)" font-size="15.0" font-weight="400" fill="var(--color-muted,#8b909b)">27%</text>
<rect x="17" y="119" width="403" height="13" rx="2" fill="var(--color-line,#30353f)"/>
<rect x="17" y="119" width="294.19" height="13" rx="2" fill="var(--color-signal,#5eead4)"/>
<text x="17" y="152" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-bright,#f5f6f8)">Post-quantum key agreement</text>
<text x="423" y="152" text-anchor="end" font-family="var(--font-read,system-ui,sans-serif)" font-size="11.6" font-weight="400" fill="var(--color-muted,#8b909b)">Other connections</text>
<path d="M62 195H220" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M220 195H378" fill="none" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 4"/>
<rect x="46" y="179" width="32" height="32" rx="7" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<rect x="204" y="179" width="32" height="32" rx="7" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<rect x="362" y="179" width="32" height="32" rx="7" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<g transform="translate(62 195)"><path d="M-8 -6H8V6H-8ZM-8 -2H8M-5 -4H-4M-2 -4H-1" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(220 195)"><path d="M-4 5H5A4 4 0 0 0 6 -3A5 5 0 0 0 -3 -3A4 4 0 1 0 -4 5Z" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<g transform="translate(378 195)"><path d="M-8 -7H8V7H-8ZM-8 0H8M-5 -3H-4M-5 4H-4M2 -3H5M2 4H5" fill="none" stroke="var(--color-muted,#8b909b)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="62" y="230" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-bright,#f5f6f8)">Browser</text>
<text x="220" y="230" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-bright,#f5f6f8)">Cloudflare</text>
<text x="378" y="230" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-muted,#8b909b)">Origin server</text>
<text x="17" y="263" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.1" font-weight="400" fill="var(--color-muted,#8b909b)">Observed connections still use classical certificates</text>
</g>
</svg>
<figcaption>Published rate covers browsers connecting to Cloudflare. The remaining 27% is calculated by subtraction. Measurement window and count undisclosed. <a href="#source-S16">Cloudflare, 3 December 2026</a>.</figcaption>
</figure>

The path can also contain several segments. When a service uses an intermediary that terminates TLS, the browser connects to that intermediary, which establishes another connection to the origin server. Each segment has its own parameters and keys. Progress on each needs to be assessed separately. [S18](#source-S18)

On the same day, Mozilla put the share of TLS handshakes initiated by Firefox and protected by a post-quantum exchange at **52%**. Mozilla measures from the browser, Cloudflare from the connections it receives. A service can use the newer exchange on one leg of the connection and the older one on another. Cloudflare is now aiming for a full transition in **2027**, having previously targeted 2029. [S16](#source-S16) [S18](#source-S18) [S22](#source-S22)

## The certificate Chrome has to accept

Google’s change targets chains that lead back to a root trusted by Chrome’s root store and contain an **ECDSA P-256** certification authority key. The browser checks the signatures linking the site to that trusted root. Google addresses the server’s own key and its key exchange in separate recommendations. [S09](#source-S09) [S14](#source-S14)

On **7 December**, Google Trust Services said it would cut the default and maximum lifetimes of new ECDSA certificates issued by its P-256 intermediate authorities from **90 to 60 days**. The move is intended to keep new certificates from relying on those authorities after their planned retirement. Even a site with a working server needs its host and issuer to handle renewal. [S14](#source-S14) [S23](#source-S23)

The experience of **2024** offers a useful precedent. Google announced that Chrome would replace an experimental version of Kyber with standardised ML-KEM. The two versions were incompatible. Servers could temporarily support both while clients moved to the new version. A cryptographic transition therefore also involves managing successive generations within the same programme of work. [S15](#source-S15)

## The device has to recognise its own update

A signed update introduces another dependency: **the component already installed must be able to verify what it is being asked to install**. The manufacturer creates a signature, a format carries it, and software or hardware checks it before accepting the new programme. Each component’s ability to understand the new mechanism becomes critical. [S03](#source-S03) [S13](#source-S13)

The NSA draws attention to firmware signatures, which verify a device’s internal software, and hardware roots of trust. Some can be difficult to change during a product’s lifetime. A purchasing decision can therefore shape the available upgrade paths and may eventually lead to hardware replacement. ANSSI also describes dependencies between algorithms, formats and subsystems. [S03](#source-S03) [S13](#source-S13)

<figure class="infographic l0g-pqc-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 280" role="img" aria-labelledby="pqc-04-en-title pqc-04-en-desc" style="display:block;width:100%;height:auto">
<title id="pqc-04-en-title">A software update depends on its verifier</title>
<desc id="pqc-04-en-desc">The device receives code and a signature. The installed verifier must recognize the algorithm and trusted key. If it needs to change, the vendor can update it through an existing trusted path or intervene at component or hardware level, depending on the device.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="438.8" height="278.8" rx="9" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8"/>
<path d="M17 17H41" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<text x="17" y="44" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="17.2" font-weight="500" fill="var(--color-bright,#f5f6f8)">A software update depends on its verifier</text>
<text x="17" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.2" font-weight="400" fill="var(--color-muted,#8b909b)">Dependencies in a signed update</text>
<rect x="17" y="82" width="153" height="66" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="update"/>
<g transform="translate(34 104)"><path d="M-8 -6H8V6H-8ZM-3 3L0 0 3 3M0 0V5M-5 -3H5" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="49" y="108" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="update">New version</text>
<text x="29" y="131" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.4" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="update">Code and signature</text>
<path d="M172 116H199M195 112L199 116L195 120" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="205" y="82" width="218" height="66" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="verify"/>
<g transform="translate(223 104)"><path d="M0 -8L7 -5V1C7 4 3 7 0 8C-3 7 -7 4 -7 1V-5ZM-3 0L-1 2L3 -2" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="240" y="108" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.6" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="verify">Installed verifier</text>
<text x="218" y="131" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="11.7" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="verify">Recognizes the algorithm and key</text>
<text x="220" y="175" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.6" font-weight="400" fill="var(--color-muted,#8b909b)">If the verifier needs to change</text>
<path d="M314 148V157M220 181V188M113 188H326M113 188V200M326 188V200" fill="none" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 4"/>
<rect x="17" y="202" width="193" height="57" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="upgrade"/>
<g transform="translate(35 222)"><path d="M-8 -6H8V6H-8ZM-3 3L0 0 3 3M0 0V5M-5 -3H5" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="50" y="226" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="upgrade">Trusted update path</text>
<text x="29" y="246" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="11.7" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="upgrade">Upgrade the existing verifier</text>
<rect x="230" y="202" width="193" height="57" rx="5" fill="var(--color-surface,#121419)" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".8" data-panel="replace"/>
<g transform="translate(247 222)"><path d="M-6 -6H6V6H-6ZM-3 -3H3V3H-3ZM-3 -9V-6M3 -9V-6M-3 6V9M3 6V9M-9 -3H-6M-9 3H-6M6 -3H9M6 3H9" fill="none" stroke="var(--color-topic-blue,#7aa2f7)" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"/></g>
<text x="262" y="226" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="500" fill="var(--color-bright,#f5f6f8)" data-bounds="replace">Hardware intervention</text>
<text x="242" y="246" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="11.7" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="replace">Depends on the component</text>
</g>
</svg>
<figcaption>Generic example. Options depend on the product and its trust mechanisms. <a href="#source-S03">NSA, 2 December 2026 guidance</a> · <a href="#source-S13">ANSSI, cryptographic agility</a>.</figcaption>
</figure>

[Cryptographic agility](/en/glossary/agilite-cryptographique/) means preparing for that kind of replacement. A system needs to recognise new formats, authenticate updates and control any return to the older mechanism. A software update can smooth the transition for many clients at once. Where the verifier is built into the hardware, some choices go back to the design of the device. [S03](#source-S03) [S13](#source-S13)

Software also changes in waves. Apple’s documentation explains that a post-quantum connection requires a compatible server even when the client’s operating system already supports the feature. In its deployment account published in **2025**, Signal describes users upgrading at different times, with protected negotiation and a choice retained for the session. These examples explain the work involved in a transition. They provide limited evidence for measuring coverage across all users in December 2026. [S19](#source-S19) [S20](#source-S20)

## Migration deadlines reach into the hardware

ANSSI recommends migrating **sensitive systems by the end of 2030**. Its 4 December notice also says quantum threats will be reflected in qualification requirements from **2027 for the most critical products**, followed by **2028 for other products**. Those dates apply to the scopes defined by the agency. [S04](#source-S04)

In the US, the final **NIST IR 8547** report in October 2026 set a schedule for its standards and guidance. It planned to deprecate quantum-vulnerable public-key mechanisms after **2030** and disallow them after **2035**, with earlier requirements for some sensitive federal systems. On **3 December**, NIST said it would revise and accelerate that schedule. It gave no new dates in that statement. [S12](#source-S12) [S21](#source-S21)

In payments, the **PCI Security Standards Council** adopted a position on **8 December** tailored to its remit: its acceptable cryptographic minimums remain unchanged, while the urgency of preparing migrations has increased. It emphasises formats, software signatures, secure channels and key distribution. Preparation must preserve security throughout the change. [S17](#source-S17)

A well-protected message can hold sensitive information for years. If a copy is kept and its old protection later fails, the information can still be valuable. How long the secret must last and how long the switch will take both determine when work has to start. That is already a problem for [US federal systems](/en/analysis/america-digital-secrets-post-quantum-migration/). For [older Bitcoin keys](/en/analysis/bitcoin-quantum-cost-changing-keys/), migration also depends on agreement across a community. [S03](#source-S03) [S12](#source-S12)

In March, one of the most visible results will be an ordinary page load. When a certificate chain is replaced in time, a visitor should see the page as usual. Elsewhere, the change hinges on a device’s ability to recognise its manufacturer’s new signature. The labs can bring a deadline forward in a few days. The companies and equipment that have to work together move at their own pace. [S01](#source-S01) [S03](#source-S03) [S13](#source-S13) [S14](#source-S14)

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Anthropic et OpenAI · Published: 2026-12-05 · Accessed: 2026-12-09</span>
<a href="https://www.anthropic.com/news/joint-statement-cryptography" target="_blank" rel="noopener noreferrer">Joint statement from Anthropic and OpenAI on recent advances in cryptography</a>
<details><summary>Relevant passages and scope</summary><p>Joint corporate statement announcing mathematical weaknesses, its stated scope and the companies’ accelerated migration plans. Methods and exact discovery dates remain confidential. The matching pages from the two companies are one statement, rather than independent scientific validation. Future milestones are commitments.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Office of the National Cyber Director ; National Security Agency ; CISA · Published: 2026-12-02 · Accessed: 2026-12-09</span>
<a href="https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf" target="_blank" rel="noopener noreferrer">Joint Statement on Recent Advances in Cryptographic and Cybersecurity Capabilities</a>
<details><summary>Relevant passages and scope</summary><p>US government statement acknowledging discoveries shared by AI companies and calling for accelerated modernisation. The assessment was developed in consultation with the companies. It supplies no reproducible attack, full algorithm list or affected parameter sets.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · National Security Agency · Published: 2026-12-02 · Accessed: 2026-12-09</span>
<a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer">NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems</a>
<details><summary>Relevant passages and scope</summary><p>NSA guidance explains the difficulty of changing firmware-signature verification and hardware roots of trust during an equipment lifecycle. Its prescriptive scope is US National Security Systems. The dossier uses the dependency mechanism and does not apply CNSA requirements to every organisation.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · ANSSI · Published: 2026-12-04 · Accessed: 2026-12-09</span>
<a href="https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/" target="_blank" rel="noopener noreferrer">Avis de l’ANSSI sur les publications récentes concernant les avancées permises par l’IA et leur impact sur la cryptographie</a>
<details><summary>Relevant passages and scope</summary><p>Dated ANSSI assessment of public lattice research, with recommendations on hybrid protection, agility and migration horizons. Published before the 5 December joint corporate statement. It does not independently verify separate confidential findings. Product qualification and recommendations for sensitive systems have distinct scopes.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Cryptography Incident Review Group (CIRG) · Published: 2026-11-30 · Accessed: 2026-12-09</span>
<a href="https://cirg.org/statements/1/" target="_blank" rel="noopener noreferrer">Initial Assessment of Anthropic’s Findings on Lattice Cryptography</a>
<details><summary>Relevant passages and scope</summary><p>Expert assessment distinguishes theoretical improvements from the practical cost of attacks on current NIST parameters. It concerns the lattice research shared with the group, rather than the separate confidential findings mentioned on 5 December. The dossier does not reproduce mathematical proofs.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · NIST · Published: 2024-08-13 · Accessed: 2026-12-09</span>
<a href="https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.203.pdf" target="_blank" rel="noopener noreferrer">FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard</a>
<details><summary>Relevant passages and scope</summary><p>Final ML-KEM standard defines key establishment and the exact sizes of its public keys, ciphertexts and shared secrets. The sizes describe raw cryptographic objects, excluding protocol framing. Representation length is not equivalent to security strength; parameter sets have different targets.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · NIST · Published: 2024-08-13 · Accessed: 2026-12-09</span>
<a href="https://nvlpubs.nist.gov/nistpubs/fips/NIST.FIPS.204.pdf" target="_blank" rel="noopener noreferrer">FIPS 204, Module-Lattice-Based Digital Signature Standard</a>
<details><summary>Relevant passages and scope</summary><p>Final ML-DSA standard defines signature generation and verification, including key and signature sizes. A certificate contains additional material. Parameter sets target different security levels; the standard is not a measurement of implementation performance.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · NIST · Published: 2024-08-13 · Accessed: 2026-12-09</span>
<a href="https://csrc.nist.gov/pubs/fips/205/final" target="_blank" rel="noopener noreferrer">FIPS 205, Stateless Hash-Based Digital Signature Standard</a>
<details><summary>Relevant passages and scope</summary><p>Official publication record identifies SLH-DSA as a final stateless hash-based signature standard from August 2024. The dossier uses its function and publication status. It makes no performance comparison from this presentation page.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · IETF / RFC Editor · Published: 2026-07 · Accessed: 2026-12-09</span>
<a href="https://www.rfc-editor.org/rfc/rfc9846.html" target="_blank" rel="noopener noreferrer">RFC 9846, The Transport Layer Security (TLS) Protocol Version 1.3</a>
<details><summary>Relevant passages and scope</summary><p>Current TLS 1.3 specification distinguishes the handshake, authentication, key establishment and record protection; it replaces RFC 8446. The introductory illustration is functional, not a literal message timeline. A full handshake establishes key material before encrypted authentication messages; resumptions and PSK modes have variants.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · IETF / RFC Editor · Published: 2026-08 · Accessed: 2026-12-09</span>
<a href="https://www.rfc-editor.org/rfc/rfc10024.html" target="_blank" rel="noopener noreferrer">RFC 10024, Post-Quantum Traditional (PQ/T) Hybrid Key Agreement Mechanisms for TLS 1.3</a>
<details><summary>Relevant passages and scope</summary><p>Published TLS hybrid specification gives the exact client and server key_exchange fields and the combined shared secret for X25519MLKEM768. These are field sizes, not complete handshake sizes. The security argument depends on TLS 1.3 and correct implementation; the 64-byte combined secret is input to derivation, not a 64-byte AES key.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · IRTF / RFC Editor · Published: 2016-01 · Accessed: 2026-12-09</span>
<a href="https://www.rfc-editor.org/rfc/rfc7748.html" target="_blank" rel="noopener noreferrer">RFC 7748, Elliptic Curves for Security</a>
<details><summary>Relevant passages and scope</summary><p>Primary X25519 specification establishes 32-byte input and output encodings and explains the exchange of public contributions. The encoding length is not an equivalent number of security bits. This RFC is Informational.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · NIST · Published: 2026-10-27 · Accessed: 2026-12-09</span>
<a href="https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf" target="_blank" rel="noopener noreferrer">NIST IR 8547, Transition to Post-Quantum Cryptography Standards</a>
<details><summary>Relevant passages and scope</summary><p>Final NIST transition report describes implementation dependencies, hybrid trade-offs, sensitive-data lifetimes and transition schedules. NIST and federal-system milestones are not forecasts of a usable quantum computer. Some sensitive federal systems have earlier deadlines than the general withdrawal schedule.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · ANSSI · Published: 2026-01-19 · Accessed: 2026-12-09</span>
<a href="https://messervices.cyber.gouv.fr/documents-guides/ANSSI-views-on-crypto-agility.pdf" target="_blank" rel="noopener noreferrer">ANSSI’s views on crypto-agility</a>
<details><summary>Relevant passages and scope</summary><p>ANSSI architecture guidance explains coordinated replacement across cryptographic components, formats, update verification and hardware. Agility can increase complexity and downgrade risk. These recommendations do not demonstrate that a particular product is agile or establish a universal migration cost.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Google / Chrome Security Team · Published: 2026-12-03 · Accessed: 2026-12-09</span>
<a href="https://blog.google/security/keeping-https-connections-safe-in-chrome/" target="_blank" rel="noopener noreferrer">Keeping HTTPS Connections Safe in Chrome</a>
<details><summary>Relevant passages and scope</summary><p>Chrome announces plans to distrust ECDSA P-256 certification-authority keys from 15 March 2027, with replacement chains required and a full-page warning for affected sites. Changes to the server’s own key are encouraged separately. This is a future plan as of 9 December 2026. CA keys in a chain are distinct from the server’s own key and from key agreement. The announcement does not provide public proof of a general practical break of ECDSA.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Google Online Security Blog · Published: 2024-09-13 · Accessed: 2026-12-09</span>
<a href="https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html" target="_blank" rel="noopener noreferrer">A new path for Kyber on the web</a>
<details><summary>Relevant passages and scope</summary><p>Google explains the incompatibility between experimentally deployed Kyber and final ML-KEM, the change in identifiers and temporary server support for both versions during migration. This is a historical example from September 2024. The source’s client enablement figure does not measure the proportion of all connections successfully negotiating post-quantum protection.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Cloudflare · Published: 2026-12-03 · Accessed: 2026-12-09</span>
<a href="https://blog.cloudflare.com/project-quantum-leap/" target="_blank" rel="noopener noreferrer">Project Quantum Leap: Cloudflare will be fully post-quantum in 2027</a>
<details><summary>Relevant passages and scope</summary><p>Cloudflare reports post-quantum key establishment for 73% of browser connections to its network, while certificates remain classical. It brings forward its complete-migration target from 2029 to 2027. This is a vendor-reported figure without an exact observation window or published count. It measures neither all Internet traffic nor necessarily the full path to an origin. The 2027 milestones remain future commitments.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · PCI Security Standards Council · Published: 2026-12-08 · Accessed: 2026-12-09</span>
<a href="https://blog.pcisecuritystandards.org/pci-ssc-issues-statement-on-acceptable-cryptography" target="_blank" rel="noopener noreferrer">PCI SSC Issues Statement on Acceptable Cryptography</a>
<details><summary>Relevant passages and scope</summary><p>PCI SSC maintains its minimum acceptable cryptography while stressing increased urgency in migration planning. It highlights formats, secure channels, software signatures, and key distribution and rotation. This sector-specific position was published on 8 December 2026. It does not certify every payment deployment or create a general legal deadline. The linked technical guide was not analysed separately.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Cloudflare · Published: 2026-09-08 · Accessed: 2026-12-09</span>
<a href="https://blog.cloudflare.com/automatic-key-exchange-for-origins/" target="_blank" rel="noopener noreferrer">Automatic Key Exchange: faster, post-quantum secure origin handshakes for 45 billion daily connections (and counting)</a>
<details><summary>Relevant passages and scope</summary><p>A reverse proxy terminates a visitor connection and establishes a separate connection to the origin. A HelloRetryRequest adds a round trip, which a better initial key-share choice can avoid. The source’s performance statistics concern a scanned origin cohort. This package uses the negotiation mechanism without converting field sizes into universal latency or presenting the vendor’s performance results as independently reproduced measurements.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · Apple Platform Security · Published: 2026-01-28 · Accessed: 2026-12-09</span>
<a href="https://support.apple.com/en-gb/guide/security/secc7c82e533/web" target="_blank" rel="noopener noreferrer">Quantum-secure cryptography in Apple operating systems</a>
<details><summary>Relevant passages and scope</summary><p>Apple documents hybrid mechanisms in its operating systems and notes that a post-quantum connection also requires a compatible server. Platform support does not establish actual adoption by each app or connection. The January 2026 guide supports the interoperability condition and supplies no measured December coverage.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · Signal · Published: 2025-10-02 · Accessed: 2026-12-09</span>
<a href="https://signal.org/blog/spqr/" target="_blank" rel="noopener noreferrer">Signal Protocol and Post-Quantum Ratchets</a>
<details><summary>Relevant passages and scope</summary><p>Signal describes deployment across clients updated at different times, with authenticated negotiation and a choice retained for the session. The October 2025 post explains a migration design and supplies no verified coverage rate for 9 December 2026. Security properties depend on the assumptions and correct implementation.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · NIST · Published: 2026-12-03 · Accessed: 2026-12-09</span>
<a href="https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security" target="_blank" rel="noopener noreferrer">NIST Statement on Implications of Recent Research on Cryptographic Security</a>
<details><summary>Relevant passages and scope</summary><p>NIST maintains confidence in its post-quantum standards and says it will revise and accelerate its transition timeline. Statement published before the two labs’ announcement on 5 December. It sets no new retirement date.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · Mozilla · Published: 2026-12-03 · Accessed: 2026-12-09</span>
<a href="https://blog.mozilla.org/en/mozilla/post-quantum-transition/" target="_blank" rel="noopener noreferrer">Accelerating our post-quantum transition</a>
<details><summary>Relevant passages and scope</summary><p>Mozilla says 52% of TLS handshakes initiated by Firefox use post-quantum protection. Server support still limits adoption. Mozilla’s measurement covers its browser and has a different denominator from Cloudflare’s.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · Google Trust Services · Published: 2026-12-07 · Accessed: 2026-12-09</span>
<a href="https://developers.google.com/public-key-infrastructure/updates/december2026-ecdsa-certificate-lifetime" target="_blank" rel="noopener noreferrer">December 2026 ECDSA Certificate Lifetime Change</a>
<details><summary>Relevant passages and scope</summary><p>Google Trust Services announced a reduction from 90 to 60 days in the default and maximum lifetimes of ECDSA certificates issued by its P-256 intermediate CAs. A preparatory measure for the affected chains. This does not migrate authentication to post-quantum certificates.</p></details>
</li>
</ol>

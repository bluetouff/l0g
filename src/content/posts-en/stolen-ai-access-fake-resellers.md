---
title: "AI on somebody else’s tab"
seoTitle: "Stolen AI access and the trade in fake model subscriptions | l0g"
ogTitle: "AI on somebody else’s tab"
description: "A bogus AI reseller can pocket your payment while a stolen account picks up the bill for the computing power."
tags: ["AI", "Cybersecurity", "Cloud", "Fraud"]
pubDate: "2026-12-06T17:32:00+01:00"
updatedDate: "2026-12-06T17:32:00+01:00"
draft: false
ogImage: "/illustrations/news/acces-ia-2026-12-06.jpg"
ogLayout: "immersive"
sourceArticle: "ia-acces-voles-faux-revendeurs"
sourceUpdatedDate: "2026-12-06T17:32:00+01:00"
---

Customers thought they were buying Claude at a discount. Another model was answering them. Anthropic says the software distributed by the reseller also stole their Anthropic account credentials. The group behind the storefront, identified as GTG-50021 in its September 2026 report, sold the stolen credentials on to other resellers. Customers received answers from a service that appeared to work. The seller came away with accounts it could sell. [S01](#source-S01)

Mandiant saw the other end of this trade as it investigated businesses whose access had been hijacked in 2026. In some cases, usage charges topped $100,000 in a single day. Some organisations saw charges reach $1 million before the access was revoked. Those sums are charges recorded against the accounts. The public reports leave the final losses after disputes or credits unknown. [S02](#source-S02)

The two investigations cover separate operations. Together, they show how the price a customer pays and the cost of the computing power can land in two different places. To see how that trade works, follow the request as well as the money.

## One customer pays and another account gets the bill

An API key is a secret that software presents to use a service. The permissions attached to it determine what the software can ask the service to do. In AI access theft, also known as *LLMjacking*, operators use someone else’s credentials to run models or use other cloud resources. The provider records [billable use](/en/glossary/usage-facturable/) against the account those credentials belong to. The reseller collects its own payment from the customer. [S02](#source-S02) [S20](#source-S20)

<figure class="infographic l0g-access-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 277" role="img" aria-labelledby="access-ia-1-en-title access-ia-1-en-desc" style="display:block;width:100%;height:auto">
<title id="access-ia-1-en-title">Usage and payment part ways</title>
<desc id="access-ia-1-en-desc">A customer pays a reseller. The reseller passes the request to the provider, which attributes usage to someone else’s account.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="434.8" height="275.8" rx="10" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8"/>
<line x1="18" y1="19" x2="40" y2="19" stroke="var(--color-signal,#5eead4)" stroke-width="1.25" stroke-linecap="round"/>
<text x="18" y="43" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="16.5" font-weight="500" fill="var(--color-bright,#f5f6f8)">Usage and payment part ways</text>
<text x="18" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)">Resale of compromised access</text>
<circle cx="403" cy="34" r="11.5" fill="color-mix(in srgb,var(--color-signal,#5eead4) 9%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".85"/>
<g transform="translate(403 34)"><path d="M-7 0H4 M0 0L6 -6 M0 0L6 6" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<rect x="18" y="98" width="120" height="72" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 3%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="circuit-screen"/>
<g transform="translate(78 122)"><path d="M-14 -11H14V8H-14Z M-14 -6H14 M-4 8V13 M4 8V13 M-8 13H8 M-8 -1H2 M-8 3H7" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<text x="78" y="155" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="circuit-screen">Customer</text>
<rect x="158" y="98" width="120" height="72" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 3%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="circuit-server"/>
<g transform="translate(218 122)"><path d="M-14 -12H14V-5H-14Z M-14 -3H14V4H-14Z M-14 6H14V13H-14Z M-9 -8.5H-6 M-9 .5H-6 M-9 9.5H-6 M6 -8.5H9 M6 .5H9 M6 9.5H9" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<text x="218" y="155" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="circuit-server">Reseller</text>
<rect x="298" y="98" width="120" height="72" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 3%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="circuit-cloud"/>
<g transform="translate(358 122)"><path d="M-9 10C-18 10 -19 -1 -11 -3C-10 -12 3 -14 7 -6C16 -8 19 2 15 7C14 9 10 10 7 10Z M-5 -2H5 M-5 3H6" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<text x="358" y="155" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="14" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="circuit-cloud">Provider</text>
<line x1="78" y1="98" x2="78" y2="91" stroke="var(--color-signal,#5eead4)" stroke-width="0.85" stroke-linecap="round"/>
<line x1="358" y1="98" x2="358" y2="91" stroke="var(--color-signal,#5eead4)" stroke-width="0.85" stroke-linecap="round"/>
<line x1="78" y1="91" x2="358" y2="91" stroke="var(--color-signal,#5eead4)" stroke-width="0.85" stroke-linecap="round"/>
<path d="M 354 94 L 358 98 L 362 94 M 214 94 L 218 98 L 222 94" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="218" y1="91" x2="218" y2="98" stroke="var(--color-signal,#5eead4)" stroke-width="0.85" stroke-linecap="round"/>
<text x="218" y="85" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.8" font-weight="400" fill="var(--color-signal,#5eead4)">Request sent</text>
<path d="M 78 171 V 204 H 218 V 172 M 214 176 L 218 172 L 222 176" fill="none" stroke="var(--color-amber,#f5b13d)" stroke-width="1.2" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="3 3"/>
<text x="148" y="224" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.6" font-weight="400" fill="var(--color-amber,#f5b13d)">Price paid</text>
<path d="M 358 171 V 197 M 354 193 L 358 197 L 362 193" fill="none" stroke="var(--color-accent,#ff4d87)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="274" y="200" width="144" height="63" rx="7" fill="color-mix(in srgb,var(--color-accent,#ff4d87) 6%,var(--color-ink,#0c0d10))" stroke="var(--color-accent,#ff4d87)" stroke-width="0.8" data-panel="circuit-account"/>
<g transform="translate(293 232)"><path d="M-10 -12H9V12H-10Z M-5 -12V12 M-2 -6H5 M-2 -1H5 M-2 4H5" fill="none" stroke="var(--color-accent,#ff4d87)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<text x="310" y="225" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.0" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="circuit-account">Victim’s account</text>
<text x="310" y="245" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.8" font-weight="400" fill="var(--color-accent,#ff4d87)" data-bounds="circuit-account">Usage charged</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">l0g diagram based on Mandiant and Microsoft. The reseller collects the payment. Usage accrues to the third party’s compromised account. The amount ultimately paid depends on how the incident is resolved. <a href="#source-S02">S02</a> <a href="#source-S03">S03</a></figcaption>
</figure>

Mandiant distinguishes groups that obtain access from those that turn it into a service people can use. Investigators watched two groups coordinate those roles in one case. The cost recorded against the victim’s account can be far removed from the advertised price. The lifespan of the stolen access, the cost of running the operation and what resellers take in are still largely unknown. [S02](#source-S02)

Microsoft had described a similar division of labour in 2025, in the Storm-2139 case. As both the affected provider and the plaintiff, Microsoft says the network resold access obtained with customer credentials. In May 2026, a federal magistrate judge recommended a civil default judgment and a permanent injunction against three defendants who had failed to appear. A public copy of the docket shows the recommendation was adopted on 9 July. The case records a specific legal response to a network separate from the operations in Mandiant’s report. [S03](#source-S03) [S04](#source-S04) [S05](#source-S05)

## The bill can surge in hours

In one investigation, Mandiant says it recorded more than 500,000 API calls in less than eight hours. The volume tells us how quickly the abuse could unfold. A short question and a lengthy job handed to an AI agent can require very different amounts of computing power. The published figures leave the average cost per request and the share of usage resold in that case unresolved. [S02](#source-S02)

<figure class="infographic l0g-access-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 280" role="img" aria-labelledby="access-ia-3-en-title access-ia-3-en-desc" style="display:block;width:100%;height:auto">
<title id="access-ia-3-en-title">Charges can mount in hours</title>
<desc id="access-ia-3-en-desc">One case exceeded 500,000 API calls in less than eight hours. In some incidents, charges exceeded US$100,000 in one day. Some organizations accrued US$1 million in charges before access was revoked.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="434.8" height="278.8" rx="10" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8"/>
<line x1="18" y1="19" x2="40" y2="19" stroke="var(--color-signal,#5eead4)" stroke-width="1.25" stroke-linecap="round"/>
<text x="18" y="43" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="16.5" font-weight="500" fill="var(--color-bright,#f5f6f8)">Charges can mount in hours</text>
<text x="18" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)">Cases investigated by Mandiant in 2026</text>
<circle cx="403" cy="34" r="11.5" fill="color-mix(in srgb,var(--color-signal,#5eead4) 9%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".85"/>
<g transform="translate(403 34)"><path d="M0 -7V0L4 3" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<rect x="18" y="80" width="400" height="87" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 4%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="observations-main"/>
<text x="32" y="101" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="observations-main">One documented case</text>
<text x="32" y="126" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="19" font-weight="500" fill="var(--color-signal,#5eead4)" data-bounds="observations-main">&gt; 500,000</text>
<text x="32" y="150" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="observations-main">API calls</text>
<text x="403" y="126" text-anchor="end" font-family="var(--font-mono,ui-monospace),monospace" font-size="19" font-weight="500" fill="var(--color-signal,#5eead4)" data-bounds="observations-main">&lt; 8 h</text>
<text x="403" y="150" text-anchor="end" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.2" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="observations-main">observed window</text>
<path d="M174 122V130H297V122" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="0.95" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="185" y1="126" x2="286" y2="126" stroke="var(--color-signal,#5eead4)" stroke-width="0.8" stroke-linecap="round" stroke-dasharray="2 5"/>
<rect x="18" y="178" width="194" height="88" rx="7" fill="color-mix(in srgb,var(--color-amber,#f5b13d) 4%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="observations-18"/>
<text x="31" y="200" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="observations-18">Some incidents</text>
<text x="31" y="225" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="17.7" font-weight="500" fill="var(--color-amber,#f5b13d)" data-bounds="observations-18">&gt; US$100,000</text>
<text x="31" y="248" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="observations-18">in one day</text>
<rect x="224" y="178" width="194" height="88" rx="7" fill="color-mix(in srgb,var(--color-accent,#ff4d87) 4%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="observations-224"/>
<text x="237" y="200" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)" data-bounds="observations-224">Some organizations</text>
<text x="237" y="225" text-anchor="start" font-family="var(--font-mono,ui-monospace),monospace" font-size="17.7" font-weight="500" fill="var(--color-accent,#ff4d87)" data-bounds="observations-224">US$1 million</text>
<text x="237" y="248" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="observations-224">accrued before revocation</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">Mandiant, 2 November 2026. The observations have different scopes. The amounts reflect accrued charges. Final losses are unknown. <a href="#source-S02">S02</a></figcaption>
</figure>

That speed changes what a budget can do. An alert goes out after usage is measured. A spending cap also needs a mechanism that can stop requests. AWS documents a way to block new Bedrock requests in certain AWS Organizations setups. Work already under way continues, and the block does not apply to the organisation’s management account. Before buying a service, it is worth finding out who can actually stop it, at what point and on which accounts. [S15](#source-S15) [S16](#source-S16)

## A lower price can come from doing less work

Authorised intermediaries provide real services. Buyers can delegate provider selection, ask for better availability or choose a route based on cost. Our [report on how AI agents are changing software pricing](/en/analysis/ai-saas-seat-pricing-agent-economics/) examines how charging for usage changes the bill. For the models themselves, a lower price can also come from the way a job is processed. [S08](#source-S08) [S11](#source-S11)

Take a hypothetical set of one hundred requests to the direct Claude Sonnet 5.5 API. Each sends 10,000 input tokens, the units a model uses to break content into pieces, and asks for 1,000 output tokens. At the rates listed on 6 December 2026, the requests would cost $3. Batch processing brings that to $1.50 for the same workload. The buyer agrees to wait for the results within a 24-hour processing window. [S08](#source-S08) [S10](#source-S10)

Suppose instead that the hundred requests all start with the same 9,000-token document. The provider can reuse the work already done on that part of the request. In our example, writing it to a cache once and reading it back successfully 99 times brings the cost to about $1.31. We calculate the two options separately and leave tools, hosting, taxes and negotiated discounts out. Both give a buyer something concrete to look for in a discount, such as a longer wait or work the model can avoid repeating. [S08](#source-S08) [S09](#source-S09) [S10](#source-S10)

## Your prompt takes its own route

A discount tells you little about where a document goes once it is handed to a model. A gateway that receives and forwards the text can see it even when both connections use HTTPS. The model developer, the company running the model and the service selling access could be three different organisations. When several resellers use the same provider, their customers inherit a [shared dependency](/en/glossary/dependance-commune/). Our [investigation into shared technology providers](/en/analysis/after-cyberattack-06-shared-provider/) shows why the companies behind the service matter as much as the one on the contract. [S21](#source-S21) [S23](#source-S23)

<figure class="infographic l0g-access-figure" style="width:100%;max-width:510px;margin:2.1rem auto 2.45rem;padding-bottom:.35rem;overflow:visible">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 436 262" role="img" aria-labelledby="access-ia-5-en-title access-ia-5-en-desc" style="display:block;width:100%;height:auto">
<title id="access-ia-5-en-title">Where a prompt goes</title>
<desc id="access-ia-5-en-desc">The text is readable by the client application, the gateway that receives the request and the provider that executes it. TLS protects the link from client to gateway and the separate link from gateway to provider.</desc>
<g aria-hidden="true">
<rect x="0.6" y="0.6" width="434.8" height="260.8" rx="10" fill="var(--color-ink,#0c0d10)" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8"/>
<line x1="18" y1="19" x2="40" y2="19" stroke="var(--color-signal,#5eead4)" stroke-width="1.25" stroke-linecap="round"/>
<text x="18" y="43" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="16.5" font-weight="500" fill="var(--color-bright,#f5f6f8)">Where a prompt goes</text>
<text x="18" y="64" text-anchor="start" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.1" font-weight="400" fill="var(--color-muted,#8b909b)">A gateway that receives and relays the text</text>
<circle cx="403" cy="34" r="11.5" fill="color-mix(in srgb,var(--color-signal,#5eead4) 9%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width=".85"/>
<g transform="translate(403 34)"><path d="M-4 -1V-4C-4 -9 4 -9 4 -4V-1 M-6 -1H6V7H-6Z M0 2V4" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<rect x="24" y="88" width="108" height="90" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 5%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="trust-screen"/>
<text x="78" y="111" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="trust-screen">Client app</text>
<g transform="translate(78 140)"><path d="M-14 -11H14V8H-14Z M-14 -6H14 M-4 8V13 M4 8V13 M-8 13H8 M-8 -1H2 M-8 3H7" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<circle cx="78" cy="178" r="2.4" fill="var(--color-ink,#0c0d10)" stroke="var(--color-signal,#5eead4)" stroke-width=".85"/>
<line x1="78" y1="182" x2="78" y2="205" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 3"/>
<path d="M134 138H162 M157 133L162 138L157 143" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="148" y="128" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.5" font-weight="400" fill="var(--color-signal,#5eead4)">TLS</text>
<rect x="164" y="88" width="108" height="90" rx="7" fill="color-mix(in srgb,var(--color-accent,#ff4d87) 5%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="trust-server"/>
<text x="218" y="111" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="trust-server">Gateway</text>
<g transform="translate(218 140)"><path d="M-14 -12H14V-5H-14Z M-14 -3H14V4H-14Z M-14 6H14V13H-14Z M-9 -8.5H-6 M-9 .5H-6 M-9 9.5H-6 M6 -8.5H9 M6 .5H9 M6 9.5H9" fill="none" stroke="var(--color-accent,#ff4d87)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<circle cx="218" cy="178" r="2.4" fill="var(--color-ink,#0c0d10)" stroke="var(--color-accent,#ff4d87)" stroke-width=".85"/>
<line x1="218" y1="182" x2="218" y2="205" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 3"/>
<path d="M274 138H302 M297 133L302 138L297 143" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<text x="288" y="128" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="12.5" font-weight="400" fill="var(--color-signal,#5eead4)">TLS</text>
<rect x="304" y="88" width="108" height="90" rx="7" fill="color-mix(in srgb,var(--color-signal,#5eead4) 5%,var(--color-ink,#0c0d10))" stroke="var(--color-line-strong,#3a4b53)" stroke-width="0.8" data-panel="trust-cloud"/>
<text x="358" y="111" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="400" fill="var(--color-bright,#f5f6f8)" data-bounds="trust-cloud">Provider</text>
<g transform="translate(358 140)"><path d="M-9 10C-18 10 -19 -1 -11 -3C-10 -12 3 -14 7 -6C16 -8 19 2 15 7C14 9 10 10 7 10Z M-5 -2H5 M-5 3H6" fill="none" stroke="var(--color-signal,#5eead4)" stroke-width="1.15" stroke-linejoin="round" stroke-linecap="round"/></g>
<circle cx="358" cy="178" r="2.4" fill="var(--color-ink,#0c0d10)" stroke="var(--color-signal,#5eead4)" stroke-width=".85"/>
<line x1="358" y1="182" x2="358" y2="205" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linecap="round" stroke-dasharray="1 3"/>
<path d="M78 204V211H358V204" fill="none" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linejoin="round" stroke-linecap="round"/>
<line x1="218" y1="212" x2="218" y2="225" stroke="var(--color-line-strong,#3a4b53)" stroke-width="1" stroke-linecap="round"/>
<text x="218" y="244" text-anchor="middle" font-family="var(--font-read,system-ui,sans-serif)" font-size="13.8" font-weight="400" fill="var(--color-bright,#f5f6f8)">Text is readable at all three points</text>
</g>
</svg>
<figcaption style="margin:.75rem 0 0;font:400 .86rem/1.6 var(--font-read,system-ui,sans-serif);color:var(--color-muted)">l0g diagram based on the TLS specification. In this setup, the gateway sees the content in plaintext before relaying it. Retention and access then depend on each service’s policies. <a href="#source-S23">S23</a></figcaption>
</figure>

From July to November 2026, security company Dragos says it sent nearly two million test prompts containing unique markers. It reported data exposures at providers and found practices at odds with some privacy commitments. On 22 November, OpenRouter announced that it had removed three providers and withdrawn zero data retention eligibility from 125 endpoints, some as a precaution. OpenRouter says the findings concerned certain inference providers, the companies running models and generating responses. [S12](#source-S12) [S13](#source-S13)

This case concerns how providers handle data. The stolen accounts in the earlier cases are a separate issue. The buyer in either situation needs to know which organisations receive the request. A promise to keep no data applies to a defined set of services. Anthropic, for example, says third-party tools are governed by their own policies. [S13](#source-S13) [S14](#source-S14)

Companies can limit the reach of a stolen key by keeping their environments separate and granting each key only the permissions it needs. This is the principle of [least privilege](/en/glossary/moindre-privilege/). If access is compromised, revoke it, find out what it was authorised to do and investigate how it was exposed. When buying AI access, look for a contract that identifies the model, the organisations receiving your text and the reason for the price. Before you pay, ask who runs the request, whose account it runs on and who gets to read it. [S17](#source-S17) [S18](#source-S18) [S22](#source-S22)

## Method and limitations

This investigation draws on reports from security researchers and vendors, filings from a civil case and product documentation. Mandiant’s figures come from the incidents it investigated, while the findings about the fake Claude reseller come from Anthropic. Public sources help establish how the trade works and where the risks lie. The size of the market, resellers’ takings and victims’ net losses remain unknown. We consulted the magistrate judge’s report directly and a public reproduction of the docket for the July 2026 ruling. Our pricing comparison uses a hypothetical workload and rates consulted on 6 December 2026.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Anthropic · Published: 2026-09-10 · Accessed: 2026-12-06</span>
<a href="https://www.anthropic.com/threat-intelligence-report-september-2026" target="_blank" rel="noopener noreferrer">Countering misuse of AI, September 2026</a>
<details><summary>Passages and scope</summary><p>Section on fraudulent resellers. Anthropic reports model substitution, credential theft and resale in the GTG-50021 case.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Google Threat Intelligence Group / Mandiant · Published: 2026-11-02 · Accessed: 2026-12-06</span>
<a href="https://cloud.google.com/blog/topics/threat-intelligence/llmjacking-monetizing-compromised-cloud-models" target="_blank" rel="noopener noreferrer">The Rise of LLMJacking</a>
<details><summary>Passages and scope</summary><p>Introduction and section on diverted usage. The charges and requests are figures reported from selected 2026 investigations. The final amounts paid are unknown.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · Microsoft Digital Crimes Unit · Published: 2025-02-27 · Accessed: 2026-12-06</span>
<a href="https://blogs.microsoft.com/on-the-issues/2025/02/27/disrupting-cybercrime-abusing-gen-ai/" target="_blank" rel="noopener noreferrer">Disrupting a global cybercrime network abusing generative AI</a>
<details><summary>Passages and scope</summary><p>Microsoft’s account of the Storm-2139 network and its division of labour. Microsoft is also the plaintiff.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · U.S. District Court, Eastern District of Virginia · Published: 2026-05-26 · Accessed: 2026-12-06</span>
<a href="https://www.microsoft.com/en-us/corporate-responsibility/customer-security-trust/digital-crimes-unit/notice-of-pleadings/wp-content/uploads/2026/09/Report-and-Recommendation-re-Motion-for-Default-Judgment.pdf" target="_blank" rel="noopener noreferrer">Report and Recommendation re Motion for Default Judgment, document 71</a>
<details><summary>Passages and scope</summary><p>Magistrate Judge William E. Fitzpatrick’s report. The conclusion recommends a default judgment and a permanent injunction. The record is a civil proceeding in which these defendants did not appear.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Dr. Docket · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://www.drdocket.com/case/microsoft-corporation-v-does-4-10-operating-an-azure-abuse-network-vaed-2024" target="_blank" rel="noopener noreferrer">Microsoft Corporation v. Does 4-10, docket entry 72</a>
<details><summary>Passages and scope</summary><p>Public reproduction of the 9 July 2026 entry for case 1:24-cv-02323. It records adoption of the recommendation and entry of default judgment. Our collection did not include the full final order.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Anthropic · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/about-claude/pricing" target="_blank" rel="noopener noreferrer">Claude Platform Docs, Pricing</a>
<details><summary>Passages and scope</summary><p>Direct API rates for Sonnet 5.5. Per million tokens, $2 for input, $10 for output, $2.50 for a five-minute cache write and $0.10 for a cache hit. Batch rates are $1 for input and $5 for output.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Anthropic · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/build-with-claude/prompt-caching" target="_blank" rel="noopener noreferrer">Claude Platform Docs, Prompt caching</a>
<details><summary>Passages and scope</summary><p>Cache duration and rates. The example assumes a shared prefix, one write and a hit before expiry at each reuse.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Anthropic · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/build-with-claude/batch-processing" target="_blank" rel="noopener noreferrer">Claude Platform Docs, Batch processing</a>
<details><summary>Passages and scope</summary><p>Asynchronous processing, time window and billing. Requests still pending at the deadline expire.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · OpenRouter · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://openrouter.ai/docs/guides/routing/provider-selection" target="_blank" rel="noopener noreferrer">Provider Routing</a>
<details><summary>Passages and scope</summary><p>Provider selection options, including cost and buyer requirements, as documented by the platform.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Dragos · Published: 2026-11-19 · Accessed: 2026-12-06</span>
<a href="https://www.dragos.com/blog/ai-supply-chain-security-canary-tokens" target="_blank" rel="noopener noreferrer">Three breaches, endless leaks: Your AI supply chain needs canaries</a>
<details><summary>Passages and scope</summary><p>July to November 2026 experiments using marked prompts. The findings cover the services and requests in the study.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · OpenRouter · Published: 2026-11-22 · Accessed: 2026-12-06</span>
<a href="https://openrouter.ai/blog/announcements/data-processing-incidents-on-inference-providers/" target="_blank" rel="noopener noreferrer">Data Processing Incidents on Inference Providers</a>
<details><summary>Passages and scope</summary><p>Announcement of provider removals and precautionary exclusions. OpenRouter places the findings at certain inference providers.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · Anthropic · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/manage-claude/api-and-data-retention" target="_blank" rel="noopener noreferrer">Claude Platform Docs, API and data retention</a>
<details><summary>Passages and scope</summary><p>Scope of zero data retention and separate terms for third-party tools and services.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · Amazon Web Services · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html" target="_blank" rel="noopener noreferrer">Managing your costs with AWS Budgets</a>
<details><summary>Passages and scope</summary><p>AWS documents different budget update intervals depending on the budget type.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · Amazon Web Services · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-action-block-bedrock.html" target="_blank" rel="noopener noreferrer">Blocking Amazon Bedrock usage with an AI budget</a>
<details><summary>Passages and scope</summary><p>Requirements for blocking new requests, treatment of work already under way and the management account exception.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · OWASP · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html" target="_blank" rel="noopener noreferrer">Secrets Management Cheat Sheet</a>
<details><summary>Passages and scope</summary><p>Access control and the life cycle of secrets, including revocation and incident response.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · Amazon Web Services · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html" target="_blank" rel="noopener noreferrer">Security best practices in IAM</a>
<details><summary>Passages and scope</summary><p>Guidance on least privilege and temporary credentials.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · Anthropic · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://platform.claude.com/docs/en/manage-claude/api-keys" target="_blank" rel="noopener noreferrer">Claude Platform Docs, Developer API keys</a>
<details><summary>Passages and scope</summary><p>How keys and their permissions are defined for Anthropic’s service.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · Amazon Web Services · Published: date not stated · Accessed: 2026-12-06</span>
<a href="https://docs.aws.amazon.com/bedrock/latest/userguide/data-protection.html" target="_blank" rel="noopener noreferrer">Data protection in Amazon Bedrock</a>
<details><summary>Passages and scope</summary><p>How access is divided between AWS and the model providers in the documented service.</p></details>
</li>
<li id="source-S22">
<span class="source-meta">S22 · NIST · Published: 2025-04-03 · Accessed: 2026-12-06</span>
<a href="https://csrc.nist.gov/pubs/sp/800/61/r3/final" target="_blank" rel="noopener noreferrer">SP 800-61r3, Incident Response Recommendations and Considerations</a>
<details><summary>Passages and scope</summary><p>General recommendations on detecting incidents, establishing scope and organising a response.</p></details>
</li>
<li id="source-S23">
<span class="source-meta">S23 · IETF / RFC Editor · Published: 2026-07 · Accessed: 2026-12-06</span>
<a href="https://www.rfc-editor.org/info/rfc9846/" target="_blank" rel="noopener noreferrer">RFC 9846, The Transport Layer Security (TLS) Protocol Version 1.3</a>
<details><summary>Passages and scope</summary><p>The standard describes protection between the ends of a connection. The figure applies that property to a gateway that receives and forwards content.</p></details>
</li>
</ol>

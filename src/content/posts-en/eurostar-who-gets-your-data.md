---
title: "Eurostar knows your seat number. Who else does?"
seoTitle: "Eurostar passenger data and your rights after a breach | l0g"
ogTitle: "Eurostar knows your seat. Who else does?"
description: "After Eurostar’s security alert, we traced who handles passenger data and how to ask for the names behind a booking."
pubDate: "2026-12-23T12:19:00+01:00"
updatedDate: "2026-12-23T12:19:00+01:00"
sourceArticle: "eurostar-qui-recoit-vos-donnees"
sourceUpdatedDate: "2026-12-23T12:19:00+01:00"
tags: ["Travel","Eurostar","Personal data","Cybersecurity","GDPR","Outsourcing"]
draft: false
ogImage: "/illustrations/news/eurostar-billet-donnees-20261223.jpg"
ogLayout: "immersive"
quickTake:
  fact: "Eurostar reported a 17 December incident involving a supplier’s application. Booking references and seat numbers may have been accessed."
  importance: "An agent, a reservation service and a caterer can each handle details of the same journey. A passenger can ask who received their data."
  uncertainty: "The public documents leave three questions unanswered. Which supplier was involved, how many people were affected and which records did anyone actually see?"
---

A stranger rings to say your Eurostar has been cancelled. You’re sceptical. The caller knows the date you’re travelling, reads out your booking reference and, just as you’re about to hang up, tells you where you’ll be sitting. At what point did you start to believe them?

We made up the call. All three details feature in a warning Eurostar sent passengers about information someone **may have accessed**, according to *FrenchBreaches* and *The Record*. And when Eurostar really does change a departure time, it uses the contact details on the booking to email or text the passengers affected. [S03](#source-S03) [S04](#source-S04) [S05](#source-S05)

In a statement dated Saturday 19 December, Eurostar said the incident had occurred on Thursday 17 December and involved a supplier’s application. The operator said it had contacted everyone affected and that payment details, passport information and passwords were safe. Reuters reported the company’s statement on Sunday 20 December. [S01](#source-S01) [S02](#source-S02)

The passenger notice adds a detail missing from the public statement. Eurostar’s own operations teams used the application. Names, email addresses and routes were among the details potentially exposed. For some passengers, the records may also have included a phone number, date of birth or a request for travel assistance. Eurostar said the requests contained no specific medical information. [S03](#source-S03) [S04](#source-S04)

The documents we found leave two questions open. Which supplier was involved, and how many people were affected? [S04](#source-S04)

To understand how a supplier might acquire such precise information, we followed a booking. **Who needs to know where you’re sitting for your journey to go smoothly?** Part of the answer is on page 19 of a travel agent’s manual. It has to do with lunch.

## Lunch for passenger one

Suppose two people are travelling from Paris to London in Eurostar Plus. They book through an agency and only one of them wants a vegan meal. In its July 2026 guide to Amadeus, the booking system our agency uses, Eurostar explains how to fit that request into a handful of characters. [S06](#source-S06)

The agent creates a booking record with a name and a contact phone number. Once the seats have been allocated, the agent enters `SRVGML/P1`. The **P1** at the end singles out the first person on the booking. Their travelling companion can have something else. The agent then checks that the meal has been confirmed. [S06](#source-S06)

<figure class="infographic" id="figure-01" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="est1t est1d" viewBox="0 0 400 251" style="display:block;width:100%;height:auto">
<title id="est1t">One meal request, two tickets</title>
<desc id="est1d">Once seats have been assigned, the vegan meal request names only the first person on the booking.</desc>
<rect x="1" y="1" width="398" height="249" rx="14" stroke="var(--color-line-strong)" fill="var(--color-surface)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" stroke-linejoin="round" stroke-linecap="round" font-weight="400">
<text x="200" y="27" text-anchor="middle" fill="var(--color-bright)" font-size="16">One meal request, two tickets</text>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" d="M18 41H382"/>
<text x="19" y="66" text-anchor="start" fill="var(--color-muted)" font-size="13.7">Shared booking</text>
<text x="379" y="66" text-anchor="end" fill="var(--color-muted)" font-size="13.7">Seats assigned</text>
<rect x="19" y="81" width="153" height="99" rx="9" stroke="var(--color-line-strong)" fill="var(--color-surface)"/>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" stroke-dasharray="4 4" d="M19 143H172"/>
<text x="95" y="104" text-anchor="middle" fill="var(--color-bright)" font-size="15">SRVGML</text>
<text x="95" y="129" text-anchor="middle" fill="var(--color-bright)" font-size="13.7">Vegan meal</text>
<text x="95" y="167" text-anchor="middle" fill="var(--color-signal)" font-size="16">/P1</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.65" d="M172 159H190Q201 159 201 148V113Q201 102 212 102H242M236 97L242 102L236 107"/>
<g transform="translate(270 102)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-19 -13H-13V9H13V-13H19V12Q19 18 13 18H-13Q-19 18 -19 12Z M-10 -12Q-10 -17 -5 -17H5Q10 -17 10 -12V5H-10Z"/>
</g>
<text x="313" y="107" text-anchor="middle" fill="var(--color-signal)" font-size="14.2">P1</text>
<g transform="translate(358 102)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-15 7H15M-13 4A13 13 0 0 1 13 4ZM0 -9V-12M-2 -12H2 M-10 1Q-9 -3 -5 -4"/>
</g>
<g transform="translate(270 172)">
<path fill="none" stroke="var(--color-muted)" stroke-width="1.35" d="M-19 -13H-13V9H13V-13H19V12Q19 18 13 18H-13Q-19 18 -19 12Z M-10 -12Q-10 -17 -5 -17H5Q10 -17 10 -12V5H-10Z"/>
</g>
<text x="313" y="177" text-anchor="middle" fill="var(--color-muted)" font-size="14.2">P2</text>
<path fill="none" stroke="var(--color-muted)" stroke-width="1.25" d="M350 172H366"/>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" d="M19 207H381"/>
<text x="200" y="232" text-anchor="middle" fill="var(--color-bright)" font-size="13.8">P1 singles out the first person on the booking.</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">Example from the July 2026 guide. The request is specific to one person. The agent then checks for confirmation. <a href="#source-S06">S06</a></figcaption>
</figure>

The manual tells us how to order lunch. Eurostar’s privacy notice tells us who gets some of the information. To fulfil a meal request the operator shares data with its catering company. Which data? A train number, coach and seat might be enough to deliver a tray. The notice leaves us wondering whether the passenger’s name makes it to the kitchen too. [S07](#source-S07)

Quite a lot can ride on that distinction. Eurostar points out that a request for a kosher or halal meal might suggest a passenger’s religion, a gluten-free meal a health condition. Taste alone could explain any of those choices. The risk lies in the assumptions somebody else might make. We chose the meal to illustrate **routine data sharing**. Neither report on the passenger notice lists meal choices among the details potentially exposed. [S03](#source-S03) [S04](#source-S04) [S07](#source-S07)

## How many companies does it take to sell a ticket?

Our example already involves **three parties besides Eurostar**. The agency takes the order, Amadeus relays it and the caterer receives the information needed to serve the meal. We’re counting roles here. Buy directly from the operator and the travel agent drops out. Request assistance at the station and the station manager may enter the picture. [S06](#source-S06) [S07](#source-S07)

Counting legal entities is trickier. Behind the Eurostar brand, Eurostar International Limited in Britain and THI Factory in Belgium describe themselves as joint [data controllers](/en/glossary/responsable-du-traitement/). They decide together how and why to use passenger information. One group company may host databases for the other. When it comes to providing assistance at stations in France, Eurostar says it shares responsibility with the company running the station and providing the service. [S07](#source-S07)

Who keeps track of the seats the travel agent sees on screen? Software company Sqills says its S3 Passenger booking and ticketing system went live at Eurostar in March 2020. Sqills built connections to the main distribution networks travel agents use. One more name turns up on the product page. Sqills says Amazon Web Services, or AWS, hosts the entire application. [S08](#source-S08) [S09](#source-S09)

<figure class="infographic" id="figure-02" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="est2t est2d" viewBox="0 0 400 293" style="display:block;width:100%;height:auto">
<title id="est2t">Two ways to book a train</title>
<desc id="est2d">An agent using Amadeus or a company using Spotnana can book Eurostar. Optional services involve further recipients.</desc>
<rect x="1" y="1" width="398" height="291" rx="14" stroke="var(--color-line-strong)" fill="var(--color-surface)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" stroke-linejoin="round" stroke-linecap="round" font-weight="400">
<text x="200" y="27" text-anchor="middle" fill="var(--color-bright)" font-size="16">Two ways to book a train</text>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" d="M18 41H382"/>
<g transform="translate(95 67)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-14 -10H14V7H-14ZM-7 11H7M0 7V11M-9 -5H-5M-9 0H-5M0 -5H9M0 0H6"/>
</g>
<text x="95" y="99" text-anchor="middle" fill="var(--color-bright)" font-size="14">Travel agency</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.65" d="M95 108v22q0 12 12 12H171"/>
<g transform="translate(95 120)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<text x="107" y="127" text-anchor="start" fill="var(--color-signal)" font-size="13.7">Amadeus</text>
<g transform="translate(305 67)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-15 10H15 M-12 10V-3H12V10 M-14 -3L0 -12L14 -3 M-7 1V6M7 1V6M-2 10V2H2V10"/>
</g>
<text x="305" y="99" text-anchor="middle" fill="var(--color-bright)" font-size="14">Business</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.65" d="M305 108v22q0 12 -12 12H229"/>
<g transform="translate(305 120)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<text x="293" y="127" text-anchor="end" fill="var(--color-signal)" font-size="13.7">Spotnana</text>
<circle cx="200" cy="142" r="24" stroke="var(--color-signal)" fill="var(--color-surface)" stroke-width="1.25"/>
<g transform="translate(200 142)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-14 3V-8Q-14 -11 -10 -11H0C7 -11 15 0 15 4H-11Q-14 4 -14 3Z M-1 -8H4L10 -2H1Z M-10 -6H-7M-10 -2H-7 M-16 10H16M-10 5A3 3 0 0 0 -4 5M3 5A3 3 0 0 0 9 5"/>
</g>
<text x="200" y="187" text-anchor="middle" fill="var(--color-bright)" font-size="15.2">Eurostar</text>
<path fill="none" stroke="var(--color-muted)" stroke-width="1.2" stroke-dasharray="4 4" d="M200 195V209 M95 228V221Q95 209 107 209H293Q305 209 305 221V228"/>
<g transform="translate(95 228)">
<path fill="none" stroke="var(--color-muted)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<g transform="translate(305 228)">
<path fill="none" stroke="var(--color-muted)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<g transform="translate(95 251)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-15 7H15M-13 4A13 13 0 0 1 13 4ZM0 -9V-12M-2 -12H2 M-10 1Q-9 -3 -5 -4"/>
</g>
<g transform="translate(305 251)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-4 -9A3 3 0 1 1 2 -9A3 3 0 1 1 -4 -9ZM-3 -5L-2 3H6L10 10H14 M-2 -1H5 M-7 -1A7 7 0 1 0 2 7"/>
</g>
<text x="95" y="279" text-anchor="middle" fill="var(--color-bright)" font-size="13.9">Caterer</text>
<text x="305" y="279" text-anchor="middle" fill="var(--color-bright)" font-size="13.9">Station assistance</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">Alternative booking channels. Dotted lines show optional services. The diagram describes roles, without attributing the incident. <a href="#source-S06">S06</a> <a href="#source-S07">S07</a> <a href="#source-S10">S10</a></figcaption>
</figure>

Looking into whether a direct connection shortens the journey for passenger data, we came across Amazon again. On 16 December, Eurostar published an announcement from corporate travel platform Spotnana. Business customers could now book Eurostar trains via a direct link between the two systems. The announcement says passengers can even submit the details required for border checks as part of the booking process. [S10](#source-S10)

On page 3 of a security paper published in 2023, Spotnana identified AWS as the host for the servers behind its service. That tells us about its setup at the time. It leaves the whereabouts of any particular booking in December 2026 open. Two applications can run on the same cloud provider’s infrastructure while keeping their records entirely separate. [S11](#source-S11)

“Direct” describes how the seller connects to the train operator. To find out who works behind the scenes for the seller, we had to turn to the contract. **None of the evidence about the incident implicates any of the suppliers named in these examples.**

## Who gets to choose the next supplier?

Spotnana’s processing terms, updated in January 2026, say it keeps a current list of the companies it hires to process customer data. The list is available on request. Business customers can also sign up for at least 30 days’ notice before a new provider starts handling their data. [S12](#source-S12)

Under those terms, the customer entitled to object to a supplier is the business buying the service. The employee whose name appears on the ticket could be entirely unaware that another company is about to handle their information.

The EU’s General Data Protection Regulation (GDPR) gives [data processors](/en/glossary/sous-traitant-rgpd/) a specific role. They handle information on someone else’s behalf, following instructions. To delegate some of that work, a processor needs prior written authorisation. If the controller gives general permission, the processor must flag proposed additions or replacements and give the controller a chance to object. The first processor remains answerable to the controller for the obligations it passes on. [S13](#source-S13)

In October 2024, the European Data Protection Board spelled out how far along the chain the controller should be able to see. It should have names, addresses and a contact person **at every level** readily available at all times. How thoroughly it checks those firms can depend on the risk. First it has to know who they are. [S14](#source-S14)

Even a supplier that has dropped off the list can still have a copy. Ask Deezer. France’s data protection authority, the CNIL, found that former advertising contractor Mobius Solutions had kept records on more than 46 million users after its contract ended, despite an obligation to delete them. In December 2025 the regulator fined Mobius €1 million. We covered the case in our investigation into [the life of personal data after a contract ends](/en/analysis/personal-data-after-the-contract-ends/). [S15](#source-S15)

## A Thursday incident and a Saturday statement

The dates invite a quick look at the calendar. Companies are often said to have 72 hours to warn customers. Under EU law that figure applies to a different audience. [S01](#source-S01) [S13](#source-S13)

A processor that becomes aware of a personal data breach has to tell the controller without undue delay. Once the controller knows about the breach, it must alert the competent regulator without undue delay and, where feasible, within 72 hours. An exception applies if the breach is unlikely to pose a risk to people’s rights and freedoms. A controller reporting after the 72 hours must give reasons for the delay. [S13](#source-S13)

<figure class="infographic" id="figure-03" style="width:100%;max-width:436px;margin:2.1rem auto 2.45rem;padding-bottom:.4rem">
<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="est3t est3d" viewBox="0 0 400 288" style="display:block;width:100%;height:auto">
<title id="est3t">Who needs to know, and when?</title>
<desc id="est3d">The processor must promptly tell the controller. The 72-hour period concerns the regulator. A high risk normally calls for prompt notice to affected people.</desc>
<rect x="1" y="1" width="398" height="286" rx="14" stroke="var(--color-line-strong)" fill="var(--color-surface)"/>
<g font-family="var(--font-read,system-ui,sans-serif)" stroke-linejoin="round" stroke-linecap="round" font-weight="400">
<text x="200" y="27" text-anchor="middle" fill="var(--color-bright)" font-size="16">Who needs to know, and when?</text>
<path fill="none" stroke="var(--color-line-strong)" stroke-width="1" d="M18 41H382"/>
<g transform="translate(47 77)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-14 -12H14V-2H-14ZM-14 2H14V12H-14ZM-10 -7H-8M-10 7H-8M3 -7H10M3 7H10"/>
</g>
<text x="47" y="111" text-anchor="middle" fill="var(--color-bright)" font-size="13.5">Processor</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.65" d="M76 77H298M291 72L298 77L291 82"/>
<text x="186" y="65" text-anchor="middle" fill="var(--color-bright)" font-size="13.8">On becoming aware</text>
<text x="186" y="99" text-anchor="middle" fill="var(--color-signal)" font-size="13.5">Without undue delay</text>
<g transform="translate(340 77)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-15 10H15 M-12 10V-3H12V10 M-14 -3L0 -12L14 -3 M-7 1V6M7 1V6M-2 10V2H2V10"/>
</g>
<text x="340" y="111" text-anchor="middle" fill="var(--color-bright)" font-size="13.5">Controller</text>
<path fill="none" stroke="var(--color-signal)" stroke-width="1.5" d="M340 119V133Q340 143 330 143H104Q90 143 90 157V174 M302 143V174"/>
<circle cx="302" cy="143" r="3" stroke="var(--color-signal)" fill="var(--color-signal)" stroke-width="1.25"/>
<g transform="translate(90 174)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<g transform="translate(302 174)">
<path fill="none" stroke="var(--color-signal)" stroke-width="1.35" d="M-4 -5L0 0L4 -5"/>
</g>
<g transform="translate(90 197)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-15 10H15 M-12 10V-3H12V10 M-14 -3L0 -12L14 -3 M-7 1V6M7 1V6M-2 10V2H2V10"/>
</g>
<g transform="translate(302 197)">
<path fill="none" stroke="var(--color-bright)" stroke-width="1.35" d="M-5 -7A5 5 0 1 0 5 -7A5 5 0 1 0 -5 -7 M-10 10Q-10 1 0 1Q10 1 10 10"/>
</g>
<text x="90" y="229" text-anchor="middle" fill="var(--color-bright)" font-size="14">Regulator</text>
<text x="302" y="229" text-anchor="middle" fill="var(--color-bright)" font-size="14">Passengers</text>
<text x="90" y="252" text-anchor="middle" fill="var(--color-signal)" font-size="13.5">Within 72 h if feasible</text>
<text x="302" y="252" text-anchor="middle" fill="var(--color-signal)" font-size="13.5">Without undue delay</text>
<text x="90" y="272" text-anchor="middle" fill="var(--color-muted)" font-size="13.2">Unless risk is unlikely</text>
<text x="302" y="272" text-anchor="middle" fill="var(--color-muted)" font-size="13.2">If high risk is likely</text>
</g>
</svg>
<figcaption style="font-size:.86rem;line-height:1.55;margin-top:.7rem">EU rules, subject to statutory exceptions. Time for notifying the regulator runs from the moment the controller becomes aware of the breach. <a href="#source-S13">S13</a></figcaption>
</figure>

For passengers, the test is whether the breach is likely to pose a **high risk**. Subject to specific exceptions, they must then be warned without undue delay. If the first hint of a scam could be a phone call about tomorrow morning’s train, a few hours’ notice could make a difference. The dates on the press statement and the Reuters report tell us little about when each party became aware of the breach or any contact with regulators. [S13](#source-S13)

## Would a passenger have to sue everyone?

Suppose our imaginary caller persuades a passenger to pay a bogus rebooking fee. To recover damages under the GDPR, the passenger would have to establish a breach of the regulation, the harm suffered and a link between the two. A bank statement would help document the payment. Tracing the caller’s information to its source would be harder. The more widely the booking has circulated, the less the caller’s detailed knowledge tells us about where it came from. [S16](#source-S16) [S17](#source-S17)

In a case involving an attack on Bulgaria’s tax authority, the Court of Justice of the European Union held that the controller must be able to demonstrate that its safeguards were appropriate. An intrusion alone leaves that question open. The court also recognised that a well-founded fear of future misuse of personal data can itself amount to harm for which compensation is available. [S18](#source-S18)

A processor can be liable if it breaches its own duties under the regulation or acts outside or against lawful instructions. A party can escape liability by proving it was in no way responsible for the event that caused the damage. Where several parties involved in the same processing are liable for the same harm, **the passenger can seek full compensation from any one of them**. Whoever pays can then pursue the others for their share. [S16](#source-S16)

## Passengers can ask for names

In January 2019, a man identified as RW asked Austria’s postal service who had received his personal data. It told him about its telephone directory business and its commercial partners. He wanted names. He went to court. [S19](#source-S19)

On 12 January 2023, the EU’s highest court [upheld the principle behind his request](https://curia.europa.eu/site/upload/docs/application/pdf/2023-01/cp230004en.pdf). People exercising their right of access are entitled to the identities of the recipients to whom their data have been or will be disclosed. Categories can suffice if identifying the recipients is impossible or the controller shows the request is manifestly unfounded or excessive. [S19](#source-S19)

For a passenger holding a warning from Eurostar, there’s a practical use for that ruling. Eurostar accepts one request at a time through its [data request form](https://help.eurostar.com/faq/uk-en/question/How-does-the-online-data-request-form-work). If you booked through an agency, the seller can answer for the processing it controls. For data the two Eurostar companies control jointly, passengers can exercise their rights with either company. [S07](#source-S07) [S13](#source-S13) [S21](#source-S21)

Here’s how we would put the question, giving the date and booking reference in the official form.

> Under Article 15 of the GDPR, please identify the recipients to whom you disclosed my personal data for this booking.

The usual deadline is one month from receipt. The controller can take a further two months if the complexity or number of requests warrants it. It must explain the extension within the first month. [S20](#source-S20)

An access request can tell you who received your data in the course of business. Finding out who might have stolen it takes a separate investigation. Meanwhile, if a stranger reads your ticket back to you, hang up. Eurostar advises checking the booking directly on its official website or app. **Your seat number tells you where to sit. It can’t tell you who’s calling.** [S01](#source-S01)

## Limits

Reporting closed on 23 December 2026. We reconstructed possible routes from published manuals, notices and terms. The two passengers and the call are illustrative. We had no access to individual sales contracts, access logs or a list of recipients for any particular ticket. The legal analysis covers EU law. Spotnana’s published terms describe its relationship with business customers.

## Sources

<ol class="sources-list" role="list">
<li id="source-S01">
<span class="source-meta">S01 · Eurostar · Published: 2026-12-19 · Accessed: 2026-12-23</span>
<a href="https://press.eurostar.com/information-on-data-security-incident/?country=UK&amp;lang=eng" target="_blank" rel="noopener noreferrer">Statement and advice to passengers</a>
<details><summary>Passages and scope</summary><p>The operator’s account of the 17 December incident, exclusions, customer notification and advice on checking bookings.</p></details>
</li>
<li id="source-S02">
<span class="source-meta">S02 · Reuters · London South East · Published: 2026-12-20 · Accessed: 2026-12-23</span>
<a href="https://www.lse.co.uk/news/eurostar-reports-data-security-incident-involving-supplier-app-b2nniffsp6mvtbl.html" target="_blank" rel="noopener noreferrer">Eurostar’s Sunday statement to Reuters</a>
<details><summary>Passages and scope</summary><p>The 20 December wire, timed 21:29 by the publisher. This dates the news report.</p></details>
</li>
<li id="source-S03">
<span class="source-meta">S03 · FrenchBreaches · Published: 2026-12-20 · Accessed: 2026-12-23</span>
<a href="https://frenchbreaches.com/alertes/eurostar-cyberattaque-fuite-donnees-voyageurs-mxvu0jwi0nmwai30" target="_blank" rel="noopener noreferrer">The passenger notification</a>
<details><summary>Passages and scope</summary><p>Updated 21 December. The sections on operational use and potentially exposed fields describe a customer notice. We use Eurostar’s statement for the incident date.</p></details>
</li>
<li id="source-S04">
<span class="source-meta">S04 · The Record · Daryna Antoniuk · Published: 2026-12-21 · Accessed: 2026-12-23</span>
<a href="https://therecord.media/eurostar-cyberattack-europe-trains" target="_blank" rel="noopener noreferrer">Booking details listed in the warning</a>
<details><summary>Passages and scope</summary><p>Opening paragraphs. The report refers to the same notification as FrenchBreaches. It records no supplier name or number of passengers.</p></details>
</li>
<li id="source-S05">
<span class="source-meta">S05 · Eurostar for Agents · Publication date not stated · Accessed: 2026-12-23</span>
<a href="https://eurostarforagents.com/exclusif/disruption-comms-process/" target="_blank" rel="noopener noreferrer">How schedule changes are communicated</a>
<details><summary>Passages and scope</summary><p>Cancellations and retimings. The operator uses contact details from the booking for emails and texts.</p></details>
</li>
<li id="source-S06">
<span class="source-meta">S06 · Eurostar for Agents · Version: 2026-07 · Accessed: 2026-12-23</span>
<a href="https://eurostarforagents.com/wp-content/uploads/2026/02/Amadeus-Guide-2026-1.pdf#page=23" target="_blank" rel="noopener noreferrer">Booking seats and special meals via Amadeus</a>
<details><summary>Passages and scope</summary><p>July edition as dated on the cover. Printed pages 5, 15 and 19, PDF pages 7, 19 and 23. SRVGML/P1 example and confirmation check.</p></details>
</li>
<li id="source-S07">
<span class="source-meta">S07 · Eurostar · Publication date not stated · Accessed: 2026-12-23</span>
<a href="https://www.eurostar.com/us-en/privacy-policy" target="_blank" rel="noopener noreferrer">Who controls passenger information and how it is shared</a>
<details><summary>Passages and scope</summary><p>Group notice, sections 2–5, 7–9 and 12. Joint controllers, booking fields, catering, assistance and access. It covers several possible uses.</p></details>
</li>
<li id="source-S08">
<span class="source-meta">S08 · Sqills · Publication date not stated · Accessed: 2026-12-23</span>
<a href="https://www.sqills.com/cases/eurostar" target="_blank" rel="noopener noreferrer">The rollout of S3 Passenger at Eurostar</a>
<details><summary>Passages and scope</summary><p>Teamwork and Timeless technologies. The vendor describes its March 2020 launch and links to distribution systems.</p></details>
</li>
<li id="source-S09">
<span class="source-meta">S09 · Sqills · Publication date not stated · Accessed: 2026-12-23</span>
<a href="https://www.sqills.com/s3-passenger/" target="_blank" rel="noopener noreferrer">Hosting the booking software</a>
<details><summary>Passages and scope</summary><p>Product description, capacity and hosting on AWS. This is a general statement by the vendor.</p></details>
</li>
<li id="source-S10">
<span class="source-meta">S10 · Spotnana · Eurostar · Published: 2026-12-16 · Accessed: 2026-12-23</span>
<a href="https://press.eurostar.com/spotnana-announces-industry-first-direct-integration-with-eurostar-to-power-next-generation-rail-travelspotnana-expands-global-rail-offering-with-access-to-western-europes-largest-high-speed-rail-net/?country=UK&amp;lang=eng" target="_blank" rel="noopener noreferrer">A direct connection for business travel</a>
<details><summary>Passages and scope</summary><p>Announcement hosted by Eurostar. Booking and Advance Passenger Information in one flow. It makes no reference to the incident.</p></details>
</li>
<li id="source-S11">
<span class="source-meta">S11 · Spotnana · Version: 2023 · Accessed: 2026-12-23</span>
<a href="https://www.spotnana.com/wp-content/uploads/2023/04/spotnana-security-white-paper-2023.pdf#page=3" target="_blank" rel="noopener noreferrer">The cloud provider Spotnana named in 2023</a>
<details><summary>Passages and scope</summary><p>Security white paper, p. 3. This account of the 2023 architecture cannot locate a booking made in 2026.</p></details>
</li>
<li id="source-S12">
<span class="source-meta">S12 · Spotnana · Updated: 2026-01-22 · Accessed: 2026-12-23</span>
<a href="https://www.spotnana.com/legal/data-processing-addendum/" target="_blank" rel="noopener noreferrer">Access to the list of subprocessors</a>
<details><summary>Passages and scope</summary><p>Updated 22 January. Provisions on general authorisation, the list on request, opt-in notice and customer objections.</p></details>
</li>
<li id="source-S13">
<span class="source-meta">S13 · CNIL · GDPR · Publication date not stated · Accessed: 2026-12-23</span>
<a href="https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre4" target="_blank" rel="noopener noreferrer">Responsibilities and breach notification</a>
<details><summary>Passages and scope</summary><p>GDPR Articles 26, 28 and 32–34. Joint control, authorisation, security, deadlines and exceptions. Regulation text reproduced by the French regulator.</p></details>
</li>
<li id="source-S14">
<span class="source-meta">S14 · EDPB · European Data Protection Board · Published: 2024-10-07 · Accessed: 2026-12-23</span>
<a href="https://www.edpb.europa.eu/system/files/documents/2024-10/edpb_opinion_202422_relianceonprocessors-sub-processors_en.pdf#page=11" target="_blank" rel="noopener noreferrer">Opinion 22/2024 on chains of processors</a>
<details><summary>Passages and scope</summary><p>Adopted on 7 October 2024. Summary on p. 2 and discussion on pp. 9–11. Identity of processors and risk-based verification.</p></details>
</li>
<li id="source-S15">
<span class="source-meta">S15 · CNIL · Published: 2025-12-19 · Accessed: 2026-12-23</span>
<a href="https://www.cnil.fr/fr/violation-de-donnees-sanction-dun-million-deuros-lencontre-de-la-societe-mobius-solutions-ltd" target="_blank" rel="noopener noreferrer">Deezer and the copy retained by Mobius Solutions</a>
<details><summary>Passages and scope</summary><p>Decision on 11 December, announced on 19 December. Records of over 46 million users retained. A regulatory fine in an unrelated case.</p></details>
</li>
<li id="source-S16">
<span class="source-meta">S16 · CNIL · GDPR · Publication date not stated · Accessed: 2026-12-23</span>
<a href="https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre8" target="_blank" rel="noopener noreferrer">The right to compensation</a>
<details><summary>Passages and scope</summary><p>Article 82(1)–(5). Liability of each party, exemption, full compensation and recovery between liable parties.</p></details>
</li>
<li id="source-S17">
<span class="source-meta">S17 · CJEU · C-300/21 · Published: 2023-05-04 · Accessed: 2026-12-23</span>
<a href="https://curia.europa.eu/site/upload/docs/application/pdf/2023-05/cp230072en.pdf" target="_blank" rel="noopener noreferrer">Conditions for compensation</a>
<details><summary>Passages and scope</summary><p>Österreichische Post, court summary of the 4 May 2023 judgment. Infringement, damage and causation.</p></details>
</li>
<li id="source-S18">
<span class="source-meta">S18 · CJEU · C-340/21 · Published: 2023-12-14 · Accessed: 2026-12-23</span>
<a href="https://curia.europa.eu/site/upload/docs/application/pdf/2023-12/cp230191en.pdf" target="_blank" rel="noopener noreferrer">Fear of misuse after an attack</a>
<details><summary>Passages and scope</summary><p>Court summary of the Bulgarian tax authority case, p. 1. Safeguards, burden of proof and potential non-material damage.</p></details>
</li>
<li id="source-S19">
<span class="source-meta">S19 · CJEU · C-154/21 · Published: 2023-01-12 · Accessed: 2026-12-23</span>
<a href="https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62021CJ0154" target="_blank" rel="noopener noreferrer">RW v Österreichische Post, the right to know who received the data</a>
<details><summary>Passages and scope</summary><p>Judgment of 12 January 2023, paragraphs 17–20 and 51. The ruling sets out the rule and exceptions for identifying recipients.</p></details>
</li>
<li id="source-S20">
<span class="source-meta">S20 · CNIL · GDPR · Publication date not stated · Accessed: 2026-12-23</span>
<a href="https://www.cnil.fr/fr/reglement-europeen-protection-donnees/chapitre3" target="_blank" rel="noopener noreferrer">Exercising the right of access</a>
<details><summary>Passages and scope</summary><p>Articles 12 and 15. Time limits, recipients and the right to a copy, subject to statutory limitations.</p></details>
</li>
<li id="source-S21">
<span class="source-meta">S21 · Eurostar · Help Centre · Publication date not stated · Accessed: 2026-12-23</span>
<a href="https://help.eurostar.com/faq/uk-en/question/How-does-the-online-data-request-form-work" target="_blank" rel="noopener noreferrer">Submitting a request to Eurostar</a>
<details><summary>Passages and scope</summary><p>Instructions, identity checks and referral to the point of sale for information it holds.</p></details>
</li>
</ol>

---
title: "How to Read SEC Form 4: classify insider transactions"
description: "Read an SEC Form 4 on EDGAR, identify purchases, sales and grants, then check the trading plan date and the size of the transaction relative to prior holdings."
summary: "SEC Form 4 records reportable insider transactions, generally within two business days. The transaction code, remaining shares and adoption date of a trading plan help put a sale in context."
pubDate: 2026-06-21T11:00:00+02:00
updatedDate: 2026-12-31T14:55:13+01:00
sourceGuide: "analyser-form-4-sec"
sourceUpdatedDate: 2026-12-31T14:55:13+01:00
tags: ["markets", "regulation", "institutional flows", "methodology"]
category: marches
draft: false
---

*A director sells 1,000 shares and still owns 200,000. How much of the stake changed hands? Was the sale scheduled months earlier? The share counts and the footnotes in Form 4 help answer both questions.*

## How insiders report a trade

Insiders use [Form 4](https://www.sec.gov/files/form4.pdf#page=6) to report transactions to the [SEC](/en/glossary/sec/). The usual deadline is the end of the **second business day** after execution. General Instruction 1 sets out exceptions, including certain planned trades where the insider learns the execution date later.

Before the reform of Section 16(a) of the Securities Exchange Act of 1934, insiders generally had until ten days after month-end to file. The [2002 amendments](https://www.sec.gov/newsroom/press-releases/2002-121-sec-issues-supplemental-information-accelerated-deadline-insider-transaction-reports-under-sarbanes) tied the deadline to the trade. When reviewing a price move, distinguish the execution date from the date investors could read the filing.

## Who files, and when

For covered US issuers, directors, designated officers and beneficial owners of **more than 10%** of a registered equity class are subject to reporting. The [SEC’s guide to Forms 3, 4 and 5](https://www.sec.gov/files/forms-3-4-5.pdf) explains the sequence. Form 3 establishes initial holdings, Form 4 reports changes and Form 5 covers certain transactions eligible for deferred annual reporting, among other items.

Since [March 18, 2026](https://www.sec.gov/files/34-104903-fact-sheet.pdf), Section 16(a) has also covered directors and officers of foreign private issuers with a class of equity securities registered under Section 12. A stake above 10% alone does not trigger this obligation for those issuers. Check the [SEC’s exemptions and conditions](https://www.sec.gov/about/divisions-offices/division-corporation-finance/holding-foreign-insiders-accountable-act-section-16a-reporting-requirements) before treating an absent filing as an omission.

## Reading the transaction tables

The filing has two tables. **Table I** covers non-derivative securities, mainly common stock. **Table II** covers derivatives: options, warrants, convertibles. Each line includes the transaction date, a one-letter transaction code, the amount, an acquisition or disposition marker, the price, and the number of securities owned after the transaction. A final column tells whether ownership is direct or indirect, for example through a trust or family vehicle.

In the opening example, assume a single sale from a directly held position. The director started with 200,000 + 1,000 = 201,000 shares and sold **1,000 ÷ 201,000 = 0.50%** of that stake, rounded. Check the security class and the direct or indirect ownership column before combining rows.

## Transaction codes: filter before interpreting

The [transaction code table](https://www.sec.gov/files/form4.pdf#page=11) uses **P** for a purchase and **S** for a sale. Both include open-market and private transactions. A scheduled sale can carry the same code as a sale decided that morning.

Code **A** can indicate an award, **M** the exercise or conversion of a derivative and **F** shares delivered or withheld to cover an exercise price or tax. In the separate acquisition or disposition column, A and D simply show which way the shares moved.

<span id="why-insider-buying-weighs-more-than-selling"></span>

## Why insiders buy or sell

A sale can cover a tax bill or reduce exposure to a single employer. A purchase can reflect confidence in the business or a share ownership requirement. The filer’s notes may explain the decision.

Short-swing profit recovery and short-sale restrictions have their own scope. For foreign private issuers, the [SEC expressly retained exemptions](https://www.sec.gov/files/34-104903-fact-sheet.pdf) under Sections 16(b) and 16(c) while extending the reporting obligation under Section 16(a).

## The 10b5-1 checkbox

For filings from [April 1, 2023](https://www.sec.gov/files/33-11138-fact-sheet.pdf), [Instruction 10](https://www.sec.gov/files/form4.pdf#page=12) calls for a check mark when a transaction follows an arrangement intended to meet Rule 10b5-1(c) conditions. Look for the plan adoption date in the footnotes. The filer is indicating an intended legal defense, which depends on meeting the rule’s conditions.

For directors and officers, the [cooling-off period](https://www.sec.gov/files/33-11138-fact-sheet.pdf) ends on the **later** of two dates. One is 90 days after adoption or a modification that restarts the clock. The other is two business days after the issuer discloses results for that fiscal quarter in the required filing. The wait is capped at **120 days** from adoption or modification. Late reporting can therefore push the first trade past day 90.

## Classifying routine and opportunistic transactions

In [*Decoding Inside Information*](https://www.nber.org/papers/w16454), Cohen, Malloy and Pomorski classify insiders who traded in the same calendar month for at least three consecutive years as routine traders. In their sample, a value-weighted portfolio strategy based on trades by the remaining, opportunistic group earned **82 basis points per month** in abnormal returns. That 0.82 percentage point estimate is the historical monthly return above the portfolio’s benchmark. An individual filing tells you little about the return on a single stock.

## How to read it on EDGAR

Everything is public and free. Search the company on [EDGAR](/en/glossary/edgar/), then filter for filing type `4`. Open both the readable filing and the XML source.

Start with P and S entries. Read the notes and check the 10b5-1 box for purchases as well as sales. Scale each transaction to the opening stake and compare it with prior filings by the same person.

## Limits

A filer may hold shares directly and through a family vehicle. Read the indirect ownership notes and check for amendments before calculating the portion sold. A single option exercise can also produce several entries across the two tables.

## Confluence with 13F

[Form 13F](/en/guides/how-to-analyze-sec-13f-filings/) shows reported holdings at quarter-end. Form 4 dates a specific insider transaction. When comparing the two in <a href="https://13flow.eu" rel="noopener">13FLOW</a>, line up the holdings and trade dates before comparing filing dates.

## Methodology

These are the standard deadlines. Use the actual filing and any amendments to date a trade. The historical study classifies insiders using prior trading records.

---

**References.** [Form 4 instructions](https://www.sec.gov/files/form4.pdf), [Rule 10b5-1 amendments](https://www.sec.gov/files/33-11138-fact-sheet.pdf) and [Cohen, Malloy and Pomorski](https://www.nber.org/papers/w16454).

# HRD Audit & Improvement Plan

Review of the original portfolio PDF (`NEW PORTO VINA AYU MIRANDA_compressed.pdf`, 15 slides), read as a recruiter would.
Target roles: Social Media Specialist, Journalist, Copywriter, Content Writer, Public Relations (Humas).

## What already works

- Strong, relevant evidence: Portal JTV internship, IG Live host, PR podcast, two SINTA journal articles.
- Clean visual identity: monochrome, bold headline, consistent pill navigation.
- Real documentation: coverage photos, posters, certificates.

## Gaps and how the website fixes them

| # | Gap in the PDF | Fix on the website |
|---|---|---|
| 1 | "About Me" is one long paragraph. A recruiter scans for about six seconds. | Short lede with a drop cap, three titled strengths, and a "Key facts" strip (GPA 3.57, 2 SINTA papers, 6 certificates, EPT 450). |
| 2 | No direct link between the target roles and the evidence. | New **Role Fit** section: one card per target role, each with proof and evidence tags taken from the PDF. |
| 3 | Experience lists tasks, not results. No metrics (articles published, views, participants). | Each item shows role, period, location, summary, tasks with highlighted keywords, and a **Results** row. Results are placeholders until real numbers are provided. Nothing is invented. |
| 4 | Dates are vague (JTV shows only "2025"). The UPN Televisi slide says "2023" in the header and "2022" in the body. | Period kept as in the PDF. A placeholder asks for exact months. UPN Televisi uses 2022 (body text); confirm. |
| 5 | The Aula Media TV placement appears only as a certificate. | Added as a second experience entry: 16 July – 31 October 2021, "Best of the Best" (from the certificate). |
| 6 | The published Portal JTV article is only a screenshot. | Shown as a "Published article" card: headline, section, date, byline. A link slot is ready (`proof.href`). |
| 7 | The CV is reachable only through a QR code. | "Download CV" buttons in the hero and Skills section. The QR target was decoded: `https://qr.generatorqr.com/CQJNIIpSS`. It is a dynamic-QR redirect that can expire, so replace it with a direct link. |
| 8 | Typos: "Experince", "Teamwok", "Profiency", "Asisstant", "Lets's". | Fixed. |
| 9 | Skills have no context. | Each hard skill shows where it was used ("Used in: Portal JTV, student press"). |
| 10 | LinkedIn and Instagram are plain text, not links. | All contact channels are live links, with email and WhatsApp as the main calls to action. |
| 11 | "Communication Xperience Speaker": the certificate says *participant*. | Labelled neutrally as "Communication Xperience 2026" (SEAnergy conference, Surabaya, 17 June 2026). Confirm the role. |

## Data still needed (placeholders)

All placeholders live in `src/content/site.ts` and start with `[ISI:` (ID) / `[FILL:` (EN). They are outlined in `npm run dev` and hidden in production.

| Where | What to provide |
|---|---|
| `experiences[0].results` | Internship months at Portal JTV; number of articles/posts published; best result (views, engagement). |
| `experiences[0].proof.href` | URL of the article "Bank Indonesia Sosialisasikan QRIS di Kampung Ramadhan Sidoarjo". |
| `experiences[1].bullets` | Main tasks during the Aula Media TV placement. |
| `projects[*].result` | Number of students (SMAN 1 Gedangan, SDN Semambung); podcast link or view count. |
| `contact.cvUrl` | Direct CV link (Google Drive "anyone with link" or a PDF in `/public`). |
| `activities[0].year` | Confirm 2022 vs 2023 for UPN Televisi. |

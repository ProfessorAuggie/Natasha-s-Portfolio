# Portfolio design

Lead with Natasha Pandey’s name and role. Order the hero actions by priority.
Lead with Hire me in burnt orange, followed by View projects in ink or cream,
an outlined View resume button and a quieter Get in touch link. Keep all
four full-size above the availability link.
Use two columns for the buttons below 680px. Use Space Grotesk,
IBM Plex Mono and occasional serif italics. Keep the loose
underline. Preserve client artwork.

| Mode | Background | Text | Cards | Accent |
| --- | --- | --- | --- | --- |
| Dark (default) | #111111 | #F3EEE3 | #1F1F1E | #D9541E |
| Light | #F3EEE3 | #111111 | #EAE5DA | #D9541E |

Use burnt orange with ink black labels for Hire me and Email me. Adjust small orange text for contrast on each
background. Keep the theme variables in
`src/styles/globals.css`.

## Navigation and accessibility

- Keep the floating return arrow in the desktop gutter. At 1220px and
  below, show the arrow beside the name in the header after scrolling
  and provide a Back to top link after each case study.
- Reserve space for sticky dialog headers when scrolling to focused links.
- Offer a theme switch on the homepage and every case study. Restore the
  saved choice before first paint. Keep the résumé sheet white in both modes.
- The intro is skippable. Skip it for deep links and reduced motion. Keep the
  motion pause control. Audio controls belong only to video players.
- The header assistant, mobile menu and Ctrl/Command + V open the
  same searchable dialog. Preserve paste in text fields and dialogs.
  Keep keyboard focus visible and restore it on close.
- Open the email options from Hire me, Email me, the assistant and case studies.
  Show the selectable address inside the email dialog only in this flow.
  Keep the footer free of email text and duplicate contact actions.
- Use native disclosures for the career timeline and marketing insights.
  Start all entries closed. Keep section anchors and project slugs stable.

## Layout

- Apply typewriter parallax only in the two-column hero (780px and up).
  Keep the pixel cat inside the left margin on wide screens and below
  the footer links at 1280px and below. Limit Orvana thumbnail zoom to
  fine pointers with hover and motion enabled.
- Place a responsive three-stat Results number strip below Projects (217.8K,
  433, 5×) with the Grafiti and Ziply AI comparison triggers underneath.
  Each card links to its case study. Each question opens a comparison
  with a choice, a skip option, the actual figures and supporting evidence.
  Keep the New Delhi clock in the footer.
- Order the homepage: hero, projects, results, about, work samples,
  experience, marketing insights, skills, contact. Match the header nav order.
- Feature Ziply AI, Grafiti and Orvana immediately below the hero. Stack
  their large covers vertically on phones, use image-and-text rows on
  tablets and three columns on desktop. Place Traction Layer AI and Nykaa
  inside a native More projects disclosure, closed by default.
- Use a list of briefs on wide screens and a selector on phones for Work
  samples. Offer previous and next controls alongside touch gestures. Keep all
  samples available by format. On case pages show each post or video once and
  link to the evidence.
- Keep Ziply AI, Orvana Collection, Movers Technologies LLP and InterviewVector
  as native disclosures starting closed. Show earlier campus and internship
  roles as single-line rows with title, organisation and dates.
- Open the résumé as a scrollable white document with selectable text and
  persistent PDF and close controls. Use full width below 681px. Avoid
  browser PDF embeds, which can show a launch prompt on phones.

## Hero animation

An orange typewriter sets the published Grafiti question, then shows that
single Reddit post’s views and comments. Use the same data as the comparison.
Keep the two-post totals separate in Results. Run once in view after the intro.
Offer Replay and a static, complete illustration for paused or reduced motion.
Keep actions above the illustration on phones.

The typewriter switches between the Grafiti question, Ziply workshop
recap and Traction Layer newsletter headline. Allow horizontal swipes,
manual replay and a static channel switcher with reduced motion.
Each project links directly to the full case study. Keep the Nykaa proposal clearly identified.

Results use small ink illustrations. The envelope in Contact opens the
same email options as Email me. Keep its visible wording in the accessible
name. Highlight Contact when the visitor reaches the end of the page.

Buttons and primary or secondary action links depress on press and spring
back on release. Keep the inset feedback without movement when motion is
paused or reduced. Disabled controls stay still.

## Motion and reading controls

Keep the native cursor and add the orange marker on fine pointers only.
Use the existing controls and the labelled range inputs as alternatives to
dragging. Native disclosures stay readable without transition support.
Recalculate scroll positions when More projects opens or closes. Pause stops Lenis and
GSAP while leaving native scrolling and the full grid available. The header
returns on upward scroll or keyboard focus. Use the reader tools on each
case for copying its canonical URL. Retain the full text below
the campaign navigation and never add measured outcomes to proposals.

## Work sample transitions

Keep the current artwork and its controls interactive during the 540ms page
turn. Only the outgoing sheet rotates, hinged on the left for next and on
the right for previous. Use a poster when leaving video. Keep native player
gestures intact. Skip the sheet entirely when paused or motion is reduced.

## Homepage sharing

Use the existing portrait, a two-line name, a compact role and orange
ink marks on cream. Keep the preview description short, playful and in
Natasha’s voice. Save client names and metrics for the work itself.
Check the 1200 × 630 JPEG on a narrow
screen after changing the name, role or portrait. Keep project cards distinct.

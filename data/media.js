/* =========================================================
   MEDIA COVERAGE
   Newest first. Copy one block to add a new item.
   outlet:  who published it
   short:   a few letters shown on the placeholder tile when there is no photo
   image:   optional photo: a web address of the article's photo, or a file
            you uploaded, e.g. "images/media/wdr.jpg". Leave it "" to let the
            site fetch a preview picture from the article link automatically.
   credit:  photo credit shown under the photo, e.g. "Photo: WDR"
   links:   one button per version (language or outlet)
   ========================================================= */

/* Automatic previews: for entries with image:"", the site asks a free
   link-preview service (microlink.io) for the article's preview picture.
   Set to false to show the plain outlet tile instead. */
const MEDIA_AUTO_PREVIEW = true;

const MEDIA = [
    { date:"Dec 2026",
    short:"WDR", sub:"Lokalzeit Südwestfalen", tv:true, image:"", credit:"",
    outlet:"WDR Fernsehen · Lokalzeit Südwestfalen (TV)",
    title:"TV report on the AntiScam project in WDR Lokalzeit Südwestfalen",
    summary:"WDR’s regional evening news programme for Südwestfalen broadcast a TV report on our work against AI-voice scam calls on 7 December 2026; my research is featured from minute 3. The report shows how the AntiScam project develops an explainable detector that tells real from AI-generated voices, and how it aims to warn people before they fall for a fake call.",
    links:[
      {label:"Watch in ARD Mediathek (from 3:00)", url:"https://www.ardmediathek.de/video/lokalzeit-suedwestfalen/wdr-lokalzeit-suedwestfalen-oder-07-12-2026/wdr-siegen/Y3JpZDovL3dkci5kZS9CZWl0cmFnLXNvcGhvcmEtYmNiNzc0MGUtYjk0My00MWE1LWEwNDMtMGIxNDU3ZDYzMmRm"}
    ] },

  { date:"Dec 2026",
    short:"WDR", sub:"wdr.de", image:"", credit:"",
    outlet:"WDR (Westdeutscher Rundfunk) · online news",
    title:"KI gegen KI: Uni Siegen sagt Schockanrufen mit Hilfe von künstlicher Intelligenz den Kampf an",
    summary:"Germany’s largest regional public broadcaster reported online on the AntiScam project’s defence against AI-voice scam calls. The article explains how our detector, trained on many thousands of real and synthetic speech samples, picks up cues that often separate AI voices from human ones, such as monotony, emotional tone, breathing and pauses. It also describes the goal: an app that recognises AI calls on a phone and warns the user, alongside helping people learn to spot artificial voices by ear.",
    links:[
      {label:"Read on wdr.de (German)", url:"https://www1.wdr.de/nrw/sauerland-siegerland/kreis-siegen-wittgenstein/ki-betrug-antiscam-schockanrufe-uni-100.html"}
    ] },

  { date:"Sep 2026",
    short:"Uni Siegen", image:"https://www.uni-siegen.de/files/default/styles/col_xs_12/public/media/image/2026-09/shajlal.jpg?itok=2AF4W3cC", credit:"Photo: University of Siegen",
    outlet:"University of Siegen",
    title:"Md Shajalal Receives Best Paper Award",
    summary:"Reports the Best Paper Award in the AI in HCI category at HCI International 2026 in Montréal for our paper on human-centered explanations for audio deepfakes, written with Mahedi Hasan Riday, Sima Amirkhani and Gunnar Stevens. The article explains the core idea: instead of only labelling a recording as real or fake, the detector’s reasoning is translated into voice traits that listeners can perceive themselves. The work comes from the AntiScam project.",
    links:[
      {label:"English", url:"https://www.uni-siegen.de/en/news/md-shajalal-receives-best-paper-award"}
    ] },

  { date:"Jun 2026",
    short:"idw", image:"https://www.uni-siegen.de/files/default/styles/col_xs_12/public/media/image/2026-06/foto_forschende.jpg?itok=0DG5ag5e", credit:"Photo: University of Siegen",
    outlet:"University of Siegen · idw",
    title:"Artificial Voices, Real Threat (Künstliche Stimmen, echte Gefahr)",
    summary:"A feature on the AntiScam project, quoting me as project lead. It describes how scammers use cloned voices of relatives, banks or authorities, and one of our early findings: people often rely on their gut feeling to tell a human from an AI voice, and are often wrong. It also presents our explainable detection model, trained on thousands of human and AI-generated recordings, which looks for cues people rarely notice, such as missing breathing sounds or unnatural uniformity. The release was distributed nationally through the science news service idw.",
    links:[
      {label:"English", url:"https://www.uni-siegen.de/en/news/artificial-voices-real-threat"},
      {label:"German (idw)", url:"https://nachrichten.idw-online.de/2026/06/24/kuenstliche-stimmen-echte-gefahr"}
    ] },

  { date:"May 2026",
    short:"idw", image:"https://www.uni-siegen.de/files/default/styles/col_xs_12/public/media/image/2026-05/ihk_preis.jpg?itok=eSNUmyKd", credit:"Photo: University of Siegen",
    outlet:"University of Siegen · idw",
    title:"Md Shajalal researches explainable AI (Md Shajalal forscht zu erklärbarer KI)",
    summary:"A researcher portrait following my path from Bangladesh, via the University of Chittagong and Toyohashi University of Technology in Japan, to a Marie Skłodowska-Curie doctorate in Siegen and at Fraunhofer FIT. It presents my dissertation, graded summa cum laude and awarded the IHK Prize for the best dissertation of 2025, and my research on making AI decisions understandable, with applications in deepfake detection, smart homes, business analytics and language processing.",
    links:[
      {label:"English", url:"https://www.uni-siegen.de/en/news/md-shajalal-researches-explainable-ai"},
      {label:"German", url:"https://www.uni-siegen.de/news/md-shajalal-forscht-zu-erklaerbarer-ki"},
      {label:"idw (English)", url:"https://idw-online.de/de/news?id=870803"},
      {label:"idw (German)", url:"https://idw-online.de/en/news870807"}
    ] },

  { date:"Dec 2025",
    short:"Uni Siegen", image:"https://www.uni-siegen.de/files/default/styles/col_xs_12/public/media/image/2025-12/1_uni_stipendien_und_foerderpreis-.jpg?itok=TeSt5WiL", credit:"Photo: University of Siegen",
    outlet:"University of Siegen",
    title:"University of Siegen celebrates Young Talent Day 2025",
    summary:"A report on the university’s annual awards ceremony, which names me among the prize winners: the IHK Siegen Prize for my dissertation, Towards Human-Centered Actionable Explainable AI-enabled Systems, by Walter Viegener of IHK Siegen giving the laudation.",
    links:[
      {label:"English", url:"https://www.uni-siegen.de/en/news/university-of-siegen-celebrates-young-talent-day-2025"}
    ] }
];

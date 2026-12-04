// BrainQuest Question Bank — 400 FET Questions across 4 Tracks & 6 SkillRack-style Tiers
// Tiers: Primer | Starter | Very Easy | Easy | Average | Hard

const DIFFICULTY_TIERS = ["Primer", "Starter", "Very Easy", "Easy", "Average", "Hard"];

const QUIZ_TOPICS = [
  {
    id: "html5",
    code: "TRACK 01",
    title: "HTML5 & Semantic Web",
    description: "Document structure, tables, forms, media tags, and semantic accessibility.",
    questions: [
      // --- PRIMER (17) ---
      {
        difficulty: "Primer",
        question: "What does HTML stand for?",
        options: [
          "HyperText Markup Language",
          "HighText Machine Language",
          "Hyperlink and Text Management Language",
          "Home Tool Markup Language"
        ],
        correctIndex: 0,
        explanation: "HTML stands for HyperText Markup Language, the standard markup language for web pages."
      },
      {
        difficulty: "Primer",
        question: "Which declaration must appear at the very top of an HTML5 document?",
        options: ["<!HTML5>", "<!DOCTYPE html>", "<doctype html5>", "<meta html>"],
        correctIndex: 1,
        explanation: "<!DOCTYPE html> tells the browser to render the document in HTML5 standards mode."
      },
      {
        difficulty: "Primer",
        question: "Which tag is the root container of every HTML page?",
        options: ["<head>", "<body>", "<html>", "<root>"],
        correctIndex: 2,
        explanation: "The <html> element wraps all other elements on the page."
      },
      {
        difficulty: "Primer",
        question: "Where should the <title> element be placed in an HTML document?",
        options: ["Inside <body>", "Inside <head>", "Inside <footer>", "Before <!DOCTYPE html>"],
        correctIndex: 1,
        explanation: "<title> belongs inside <head> and sets the browser tab title."
      },
      {
        difficulty: "Primer",
        question: "Which heading tag represents the highest-level (most important) heading?",
        options: ["<h6>", "<h3>", "<h1>", "<head>"],
        correctIndex: 2,
        explanation: "<h1> is the top-level heading, with <h2> through <h6> representing subheadings."
      },
      {
        difficulty: "Primer",
        question: "Which tag creates a paragraph of text in HTML?",
        options: ["<para>", "<p>", "<text>", "<pg>"],
        correctIndex: 1,
        explanation: "The <p> tag defines a paragraph."
      },
      {
        difficulty: "Primer",
        question: "Which tag is used to insert a line break without starting a new paragraph?",
        options: ["<break>", "<lb>", "<br>", "<hr>"],
        correctIndex: 2,
        explanation: "<br> inserts a single line break."
      },
      {
        difficulty: "Primer",
        question: "Which tag creates a horizontal thematic break (divider line)?",
        options: ["<line>", "<hr>", "<br>", "<divider>"],
        correctIndex: 1,
        explanation: "<hr> represents a thematic break between paragraph-level elements."
      },
      {
        difficulty: "Primer",
        question: "Which tag creates a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correctIndex: 1,
        explanation: "The <a> (anchor) tag defines a hyperlink using its href attribute."
      },
      {
        difficulty: "Primer",
        question: "Which attribute specifies the destination URL of an <a> tag?",
        options: ["src", "link", "href", "url"],
        correctIndex: 2,
        explanation: "href (Hypertext Reference) specifies the URL of the linked resource."
      },
      {
        difficulty: "Primer",
        question: "Which tag embeds an image in an HTML page?",
        options: ["<image>", "<img>", "<pic>", "<src>"],
        correctIndex: 1,
        explanation: "<img> embeds an image into the document."
      },
      {
        difficulty: "Primer",
        question: "Which attribute on <img> specifies the path to the image file?",
        options: ["href", "path", "src", "data"],
        correctIndex: 2,
        explanation: "The src attribute specifies the URL or relative path of the image."
      },
      {
        difficulty: "Primer",
        question: "Which tag creates an unordered (bulleted) list?",
        options: ["<ol>", "<ul>", "<li>", "<list>"],
        correctIndex: 1,
        explanation: "<ul> defines an unordered list, while <ol> defines an ordered list."
      },
      {
        difficulty: "Primer",
        question: "Which tag represents each individual item inside <ul> or <ol>?",
        options: ["<item>", "<li>", "<dt>", "<ul>"],
        correctIndex: 1,
        explanation: "<li> stands for list item."
      },
      {
        difficulty: "Primer",
        question: "How are comments written in HTML?",
        options: ["// comment", "/* comment */", "<!-- comment -->", "# comment"],
        correctIndex: 2,
        explanation: "HTML comments are enclosed between <!-- and -->."
      },
      {
        difficulty: "Primer",
        question: "Which tag contains all visible content rendered on the web page?",
        options: ["<head>", "<meta>", "<body>", "<title>"],
        correctIndex: 2,
        explanation: "Everything visible to the user in the viewport lives inside <body>."
      },
      {
        difficulty: "Primer",
        question: "Which HTML tag creates a clickable button?",
        options: ["<click>", "<button>", "<btn>", "<press>"],
        correctIndex: 1,
        explanation: "<button> creates a clickable button element."
      },

      // --- STARTER (17) ---
      {
        difficulty: "Starter",
        question: "Which attribute on <img> provides fallback text for accessibility and broken images?",
        options: ["title", "alt", "caption", "aria-text"],
        correctIndex: 1,
        explanation: "The alt attribute supplies alternative text for screen readers and failed image loads."
      },
      {
        difficulty: "Starter",
        question: "Which attribute opens a hyperlink in a new browser tab or window?",
        options: ["open='_blank'", "target='_blank'", "newtab='true'", "rel='tab'"],
        correctIndex: 1,
        explanation: "target='_blank' instructs the browser to open the linked document in a new tab."
      },
      {
        difficulty: "Starter",
        question: "Which HTML tag defines a table?",
        options: ["<grid>", "<table>", "<tab>", "<tbl>"],
        correctIndex: 1,
        explanation: "<table> is the container element for tabular data."
      },
      {
        difficulty: "Starter",
        question: "Which tag defines a single row inside an HTML <table>?",
        options: ["<td>", "<th>", "<tr>", "<row>"],
        correctIndex: 2,
        explanation: "<tr> stands for table row."
      },
      {
        difficulty: "Starter",
        question: "Which tag defines a header cell inside a table row?",
        options: ["<td>", "<th>", "<thead>", "<header>"],
        correctIndex: 1,
        explanation: "<th> defines a table header cell, typically bold and centered by default."
      },
      {
        difficulty: "Starter",
        question: "Which tag defines a standard data cell inside a table row?",
        options: ["<td>", "<th>", "<tc>", "<cell>"],
        correctIndex: 0,
        explanation: "<td> stands for table data cell."
      },
      {
        difficulty: "Starter",
        question: "Which tag creates an HTML form for user input?",
        options: ["<input>", "<form>", "<fieldset>", "<submit>"],
        correctIndex: 1,
        explanation: "<form> wraps form controls and handles submission."
      },
      {
        difficulty: "Starter",
        question: "Which <input> type masks characters as dots for passwords?",
        options: ["type='hidden'", "type='secret'", "type='password'", "type='text'"],
        correctIndex: 2,
        explanation: "type='password' obscures the entered characters."
      },
      {
        difficulty: "Starter",
        question: "Which <input> type allows selecting one option from a mutually exclusive group?",
        options: ["checkbox", "radio", "select", "toggle"],
        correctIndex: 1,
        explanation: "Radio buttons sharing the same name attribute allow only one selection."
      },
      {
        difficulty: "Starter",
        question: "Which <input> type allows selecting multiple independent options?",
        options: ["radio", "checkbox", "multi", "option"],
        correctIndex: 1,
        explanation: "Checkboxes can be toggled independently."
      },
      {
        difficulty: "Starter",
        question: "Which tag creates a multi-line text input area?",
        options: ["<input type='textarea'>", "<textarea>", "<textbox>", "<multiline>"],
        correctIndex: 1,
        explanation: "<textarea> provides a multi-line plain-text editing control."
      },
      {
        difficulty: "Starter",
        question: "Which tag creates a dropdown menu in an HTML form?",
        options: ["<dropdown>", "<list>", "<select>", "<option>"],
        correctIndex: 2,
        explanation: "<select> creates a dropdown list containing <option> elements."
      },
      {
        difficulty: "Starter",
        question: "Which tag defines a caption or label for an <input> element?",
        options: ["<caption>", "<label>", "<title>", "<legend>"],
        correctIndex: 1,
        explanation: "<label> improves usability and accessibility by associating text with a form control."
      },
      {
        difficulty: "Starter",
        question: "Which HTML5 tag embeds audio content with playback support?",
        options: ["<sound>", "<mp3>", "<audio>", "<media>"],
        correctIndex: 2,
        explanation: "<audio> embeds sound content in documents."
      },
      {
        difficulty: "Starter",
        question: "Which HTML5 tag embeds a video player?",
        options: ["<movie>", "<video>", "<media>", "<clip>"],
        correctIndex: 1,
        explanation: "<video> embeds a media player for video playback."
      },
      {
        difficulty: "Starter",
        question: "Which attribute on <audio> or <video> displays default play/pause controls?",
        options: ["player", "ui", "controls", "buttons"],
        correctIndex: 2,
        explanation: "The boolean controls attribute tells the browser to show built-in playback controls."
      },
      {
        difficulty: "Starter",
        question: "Which tag emphasizes text with semantic importance (usually rendered bold)?",
        options: ["<b>", "<strong>", "<em>", "<mark>"],
        correctIndex: 1,
        explanation: "<strong> indicates strong importance, whereas <b> is purely stylistic."
      },

      // --- VERY EASY (17) ---
      {
        difficulty: "Very Easy",
        question: "Which HTML5 tag represents the introductory header of a page or section?",
        options: ["<top>", "<head>", "<header>", "<banner>"],
        correctIndex: 2,
        explanation: "<header> contains introductory content or navigational aids."
      },
      {
        difficulty: "Very Easy",
        question: "Which HTML5 tag wraps the primary navigation links of a site?",
        options: ["<menu>", "<nav>", "<links>", "<aside>"],
        correctIndex: 1,
        explanation: "<nav> marks a section of major navigation links."
      },
      {
        difficulty: "Very Easy",
        question: "Which HTML5 tag represents the dominant, unique content of the document <body>?",
        options: ["<main>", "<section>", "<article>", "<content>"],
        correctIndex: 0,
        explanation: "<main> holds the central content unique to the page (there should be only one visible <main>)."
      },
      {
        difficulty: "Very Easy",
        question: "Which HTML5 tag represents the footer of a page or section?",
        options: ["<bottom>", "<end>", "<footer>", "<aside>"],
        correctIndex: 2,
        explanation: "<footer> typically contains authorship, copyright, or related links."
      },
      {
        difficulty: "Very Easy",
        question: "Which HTML5 tag is used for self-contained content such as a blog post or forum entry?",
        options: ["<div>", "<article>", "<span>", "<aside>"],
        correctIndex: 1,
        explanation: "<article> represents independent, distributable content."
      },
      {
        difficulty: "Very Easy",
        question: "Which HTML5 tag groups related thematic content, usually with a heading?",
        options: ["<section>", "<span>", "<group>", "<fieldset>"],
        correctIndex: 0,
        explanation: "<section> represents a generic standalone thematic section of a document."
      },
      {
        difficulty: "Very Easy",
        question: "Which HTML5 tag is used for tangentially related content like a sidebar?",
        options: ["<sidebar>", "<aside>", "<extra>", "<nav>"],
        correctIndex: 1,
        explanation: "<aside> represents content indirectly related to the main content."
      },
      {
        difficulty: "Very Easy",
        question: "Which pair of tags wraps an illustration or photo together with its caption?",
        options: [
          "<img> and <label>",
          "<figure> and <figcaption>",
          "<picture> and <caption>",
          "<media> and <summary>"
        ],
        correctIndex: 1,
        explanation: "<figure> and <figcaption> semantically associate visual media with a caption."
      },
      {
        difficulty: "Very Easy",
        question: "Which <meta> tag inside <head> ensures proper scaling on mobile viewports?",
        options: [
          "<meta name='mobile' content='true'>",
          "<meta name='viewport' content='width=device-width, initial-scale=1.0'>",
          "<meta charset='UTF-8'>",
          "<meta http-equiv='responsive'>"
        ],
        correctIndex: 1,
        explanation: "The viewport meta tag sets the layout width to the device width at 1:1 scale."
      },
      {
        difficulty: "Very Easy",
        question: "Which <meta> tag declares UTF-8 character encoding?",
        options: [
          "<meta encoding='UTF-8'>",
          "<meta charset='UTF-8'>",
          "<meta type='UTF-8'>",
          "<charset>UTF-8</charset>"
        ],
        correctIndex: 1,
        explanation: "<meta charset='UTF-8'> ensures universal character rendering."
      },
      {
        difficulty: "Very Easy",
        question: "Which attribute makes a form field mandatory before submission?",
        options: ["mandatory", "validate", "required", "mustfill"],
        correctIndex: 2,
        explanation: "The boolean required attribute triggers native HTML5 validation if left empty."
      },
      {
        difficulty: "Very Easy",
        question: "Which attribute displays hint text inside an empty <input> field?",
        options: ["hint", "placeholder", "value", "tooltip"],
        correctIndex: 1,
        explanation: "placeholder shows temporary example text until the user types."
      },
      {
        difficulty: "Very Easy",
        question: "Which <input> type validates that the entered text resembles an email address?",
        options: ["type='mail'", "type='email'", "type='address'", "type='text'"],
        correctIndex: 1,
        explanation: "type='email' provides built-in email format validation and mobile keyboard optimization."
      },
      {
        difficulty: "Very Easy",
        question: "Which <input> type lets users pick a file from their device?",
        options: ["type='upload'", "type='file'", "type='browse'", "type='attach'"],
        correctIndex: 1,
        explanation: "type='file' renders a file picker control."
      },
      {
        difficulty: "Very Easy",
        question: "Which <input> type displays a native date picker?",
        options: ["type='calendar'", "type='date'", "type='day'", "type='time'"],
        correctIndex: 1,
        explanation: "type='date' creates a date input control (YYYY-MM-DD)."
      },
      {
        difficulty: "Very Easy",
        question: "Which attribute on <label> binds it to an <input> with a matching id?",
        options: ["name", "for", "target", "bind"],
        correctIndex: 1,
        explanation: "The for attribute on <label> must match the id attribute of the target input."
      },
      {
        difficulty: "Very Easy",
        question: "Which generic inline container has no semantic meaning?",
        options: ["<div>", "<span>", "<p>", "<section>"],
        correctIndex: 1,
        explanation: "<span> is a generic inline container, whereas <div> is a generic block container."
      },

      // --- EASY (17) ---
      {
        difficulty: "Easy",
        question: "Which table section tags group header, body, and footer rows semantically?",
        options: [
          "<thead>, <tbody>, <tfoot>",
          "<thgroup>, <tbgroup>, <tfgroup>",
          "<header>, <main>, <footer>",
          "<top>, <mid>, <bottom>"
        ],
        correctIndex: 0,
        explanation: "<thead>, <tbody>, and <tfoot> structure table rows for styling, scrolling, and printing."
      },
      {
        difficulty: "Easy",
        question: "Which attribute merges a table cell across multiple columns?",
        options: ["rowspan", "colspan", "merge", "span"],
        correctIndex: 1,
        explanation: "colspan specifies how many columns a <td> or <th> should span."
      },
      {
        difficulty: "Easy",
        question: "Which attribute merges a table cell across multiple rows?",
        options: ["colspan", "rowspan", "vspan", "heightspan"],
        correctIndex: 1,
        explanation: "rowspan specifies how many rows a cell should span vertically."
      },
      {
        difficulty: "Easy",
        question: "Which tag provides a title or description directly for a <table>?",
        options: ["<figcaption>", "<caption>", "<legend>", "<title>"],
        correctIndex: 1,
        explanation: "<caption> must be placed immediately after the opening <table> tag."
      },
      {
        difficulty: "Easy",
        question: "Which tags group related form inputs together with a visible title?",
        options: [
          "<group> and <title>",
          "<fieldset> and <legend>",
          "<section> and <caption>",
          "<form> and <label>"
        ],
        correctIndex: 1,
        explanation: "<fieldset> groups related controls, and <legend> captions the group."
      },
      {
        difficulty: "Easy",
        question: "Which attribute restricts accepted file types in <input type='file'>?",
        options: ["filter", "accept", "types", "allow"],
        correctIndex: 1,
        explanation: "For example, accept='image/png, image/jpeg' hints to the file picker which formats to allow."
      },
      {
        difficulty: "Easy",
        question: "Which attribute on <input type='file'> allows selecting more than one file?",
        options: ["multi", "multiple", "many", "array"],
        correctIndex: 1,
        explanation: "The boolean multiple attribute lets users select multiple files."
      },
      {
        difficulty: "Easy",
        question: "Which <input> type restricts input to numeric values and supports min/max/step?",
        options: ["type='int'", "type='number'", "type='digit'", "type='decimal'"],
        correctIndex: 1,
        explanation: "type='number' validates numeric input and provides min, max, and step attributes."
      },
      {
        difficulty: "Easy",
        question: "Which attribute sets a regular expression that an <input> value must match?",
        options: ["regex", "match", "pattern", "format"],
        correctIndex: 2,
        explanation: "pattern='...' validates the input against a JavaScript-style regular expression on submit."
      },
      {
        difficulty: "Easy",
        question: "What is the default type of a <button> inside a <form> if no type attribute is specified?",
        options: ["button", "reset", "submit", "none"],
        correctIndex: 2,
        explanation: "A <button> without a type defaults to type='submit', which submits the enclosing form."
      },
      {
        difficulty: "Easy",
        question: "Which <script> attribute downloads the script in parallel and executes it after HTML parsing finishes?",
        options: ["async", "defer", "lazy", "preload"],
        correctIndex: 1,
        explanation: "defer downloads non-blocking and executes scripts in document order after HTML parsing."
      },
      {
        difficulty: "Easy",
        question: "Which tag links an external CSS stylesheet to an HTML document?",
        options: [
          "<style src='styles.css'>",
          "<link rel='stylesheet' href='styles.css'>",
          "<css href='styles.css'>",
          "<import src='styles.css'>"
        ],
        correctIndex: 1,
        explanation: "<link rel='stylesheet' href='...'> inside <head> loads external CSS."
      },
      {
        difficulty: "Easy",
        question: "Which HTML5 element creates a native disclosure widget that users can expand or collapse?",
        options: [
          "<accordion> and <panel>",
          "<details> and <summary>",
          "<dialog> and <header>",
          "<toggle> and <label>"
        ],
        correctIndex: 1,
        explanation: "<details> with <summary> creates an interactive expand/collapse widget without JavaScript."
      },
      {
        difficulty: "Easy",
        question: "Which attribute on <html> specifies the primary language of the document for screen readers and SEO?",
        options: ["language='en'", "lang='en'", "locale='en'", "xml:lang='en'"],
        correctIndex: 1,
        explanation: "<html lang='en'> helps screen readers select the correct pronunciation rules."
      },
      {
        difficulty: "Easy",
        question: "Which tag represents a scalar measurement within a known range, such as disk usage?",
        options: ["<progress>", "<meter>", "<range>", "<gauge>"],
        correctIndex: 1,
        explanation: "<meter> represents a known scalar range, whereas <progress> represents task completion."
      },
      {
        difficulty: "Easy",
        question: "Which attribute makes a text input uneditable while still submitting its value with the form?",
        options: ["disabled", "readonly", "locked", "static"],
        correctIndex: 1,
        explanation: "readonly prevents editing but includes the value on submit; disabled excludes it from submission."
      },
      {
        difficulty: "Easy",
        question: "Which tag provides a list of predefined autocomplete suggestions for an <input>?",
        options: ["<select>", "<datalist>", "<options>", "<autocomplete>"],
        correctIndex: 1,
        explanation: "<datalist> paired with input list='id' offers native autocomplete suggestions."
      },

      // --- AVERAGE (16) ---
      {
        difficulty: "Average",
        question: "Why should rel='noopener noreferrer' be considered when using target='_blank'?",
        options: [
          "It speeds up DNS resolution",
          "It prevents the opened page from accessing window.opener and leaking referrer data",
          "It forces the link to open in an iframe",
          "It enables CORS on the destination"
        ],
        correctIndex: 1,
        explanation: "noopener blocks reverse tabnabbing via window.opener (modern browsers imply noopener, but explicit usage is safe)."
      },
      {
        difficulty: "Average",
        question: "What is the difference between <script async> and <script defer>?",
        options: [
          "async executes immediately when downloaded (possibly out of order); defer waits until HTML parsing completes and preserves order",
          "defer blocks HTML parsing; async does not",
          "async only works for inline scripts",
          "There is no behavioral difference"
        ],
        correctIndex: 0,
        explanation: "defer guarantees execution order after DOM parsing; async runs as soon as the fetch finishes."
      },
      {
        difficulty: "Average",
        question: "Which attribute on <th> explicitly tells screen readers whether a header applies to a column or a row?",
        options: ["axis", "scope", "role", "headers"],
        correctIndex: 1,
        explanation: "scope='col' or scope='row' clarifies table header associations for assistive technologies."
      },
      {
        difficulty: "Average",
        question: "What happens when a <form> contains an <input disabled> and the form is submitted?",
        options: [
          "Its value is submitted as an empty string",
          "Its value is excluded from the form submission payload",
          "The browser throws a validation error",
          "It submits the placeholder text"
        ],
        correctIndex: 1,
        explanation: "Disabled form controls are neither focusable nor included in form submission."
      },
      {
        difficulty: "Average",
        question: "Which HTML5 element renders a native modal or non-modal dialog box controlled via .showModal()?",
        options: ["<modal>", "<popup>", "<dialog>", "<overlay>"],
        correctIndex: 2,
        explanation: "<dialog> provides built-in top-layer modal stacking, backdrop, and Escape-key dismissal."
      },
      {
        difficulty: "Average",
        question: "How does <picture> differ from a simple <img> tag?",
        options: [
          "<picture> supports multiple <source> elements for art direction and modern formats like WebP/AVIF",
          "<picture> automatically crops images with CSS",
          "<picture> is only for vector graphics",
          "<picture> replaces the alt attribute"
        ],
        correctIndex: 0,
        explanation: "<picture> lets the browser pick the best <source> based on media queries or MIME type."
      },
      {
        difficulty: "Average",
        question: "What does loading='lazy' on an <img> element do?",
        options: [
          "Compresses the image on the client",
          "Defers fetching off-screen images until the user scrolls near them",
          "Loads a low-resolution SVG placeholder automatically",
          "Disables browser caching"
        ],
        correctIndex: 1,
        explanation: "Native lazy loading improves initial page load by deferring off-screen image requests."
      },
      {
        difficulty: "Average",
        question: "Which ARIA attribute announces dynamic DOM updates (like quiz feedback) to screen readers?",
        options: ["aria-hidden", "aria-live", "aria-label", "aria-controls"],
        correctIndex: 1,
        explanation: "aria-live='polite' or 'assertive' notifies assistive technologies when region text changes."
      },
      {
        difficulty: "Average",
        question: "Why should you avoid skipping heading levels (e.g., jumping from <h1> directly to <h4>)?",
        options: [
          "Browsers refuse to render <h4> without <h2>",
          "Screen reader users rely on sequential heading levels to navigate document outlines",
          "CSS font-size fails to inherit",
          "HTML5 validators treat it as a fatal syntax error"
        ],
        correctIndex: 1,
        explanation: "Logical heading hierarchy (h1 -> h2 -> h3) is essential for accessible navigation."
      },
      {
        difficulty: "Average",
        question: "Which attribute on <input> controls the virtual keyboard layout on mobile devices without changing validation?",
        options: ["keyboard", "inputmode", "type", "autocapitalize"],
        correctIndex: 1,
        explanation: "inputmode='numeric' or 'decimal' hints which virtual keyboard to show while keeping text input flexibility."
      },
      {
        difficulty: "Average",
        question: "What does the novalidate attribute on a <form> element do?",
        options: [
          "Disables JavaScript event listeners on the form",
          "Skips the browser's built-in HTML5 constraint validation on submit",
          "Clears all required attributes from inputs",
          "Submits the form via GET instead of POST"
        ],
        correctIndex: 1,
        explanation: "novalidate allows custom JavaScript validation to run without browser popups."
      },
      {
        difficulty: "Average",
        question: "Which <source> setup inside <video> is best practice?",
        options: [
          "Putting src on <video> and omitting <source>",
          "Listing multiple <source> formats (e.g., WebM, MP4) with fallback text inside <video>",
          "Using <a href> inside <video>",
          "Wrapping <video> inside <img>"
        ],
        correctIndex: 1,
        explanation: "Multiple <source> elements let browsers choose the first codec they support."
      },
      {
        difficulty: "Average",
        question: "What is the purpose of the <template> HTML element?",
        options: [
          "It defines a reusable CSS theme",
          "It holds inert HTML markup that is not rendered until cloned and inserted by JavaScript",
          "It imports an external HTML page",
          "It creates a server-side partial"
        ],
        correctIndex: 1,
        explanation: "Content inside <template> is parsed but inactive until activated via JS."
      },
      {
        difficulty: "Average",
        question: "Which attribute on <form> is required when uploading binary files via <input type='file'>?",
        options: [
          "enctype='application/json'",
          "enctype='multipart/form-data'",
          "method='GET'",
          "accept='multipart'"
        ],
        correctIndex: 1,
        explanation: "POST forms uploading files must use enctype='multipart/form-data'."
      },
      {
        difficulty: "Average",
        question: "What does aria-hidden='true' do on an element?",
        options: [
          "Hides the element visually like display: none",
          "Removes the element and its descendants from the accessibility tree while keeping it visible",
          "Disables pointer clicks on the element",
          "Prevents search engines from indexing the page"
        ],
        correctIndex: 1,
        explanation: "aria-hidden='true' hides decorative icons/elements from screen readers without hiding them visually."
      },
      {
        difficulty: "Average",
        question: "Which attribute pairs a custom error/description element with an input for screen readers?",
        options: ["aria-describedby", "aria-tooltip", "aria-error", "data-describe"],
        correctIndex: 0,
        explanation: "aria-describedby points to the ID of helper or error text associated with the control."
      },

      // --- HARD (16) ---
      {
        difficulty: "Hard",
        question: "What happens if you omit width and height attributes on an <img> that uses CSS max-width: 100%; height: auto?",
        options: [
          "The image fails to load",
          "The browser cannot reserve aspect-ratio space before download, causing Cumulative Layout Shift (CLS)",
          "The image renders at 0px height permanently",
          "The browser ignores max-width"
        ],
        correctIndex: 1,
        explanation: "Modern browsers use HTML width/height attributes to compute intrinsic aspect ratio and prevent CLS."
      },
      {
        difficulty: "Hard",
        question: "Why is using tabindex='5' (positive integer) generally an anti-pattern?",
        options: [
          "It breaks CSS :hover",
          "It overrides natural DOM tab order and creates confusing keyboard navigation jumps",
          "It disables Enter-key submission",
          "It is invalid in HTML5"
        ],
        correctIndex: 1,
        explanation: "Use tabindex='0' to include elements in natural DOM order or '-1' for programmatic focus only."
      },
      {
        difficulty: "Hard",
        question: "In HTML5, what is the difference between <section> and <div>?",
        options: [
          "<section> creates a flexbox container by default",
          "<section> conveys a thematic grouping in the accessibility tree (especially when labelled), whereas <div> has no semantic role",
          "<div> cannot contain headings",
          "<section> is an inline element"
        ],
        correctIndex: 1,
        explanation: "<section> with an accessible name (heading/aria-label) maps to a region landmark."
      },
      {
        difficulty: "Hard",
        question: "When an <input> is wrapped inside its <label>, what happens when a user clicks the label text?",
        options: [
          "Nothing unless the for attribute is also present",
          "The browser implicitly focuses or toggles the wrapped input",
          "It submits the parent form",
          "It triggers a console warning"
        ],
        correctIndex: 1,
        explanation: "Implicit label association works when the control is nested inside <label>, though explicit for/id is still widely recommended."
      },
      {
        difficulty: "Hard",
        question: "What is the security risk of inserting untrusted user input into the DOM using innerHTML instead of textContent?",
        options: [
          "Memory leak in CSSOM",
          "Cross-Site Scripting (XSS) if the string contains executable HTML/event attributes",
          "Slow network requests",
          "Broken form encoding"
        ],
        correctIndex: 1,
        explanation: "innerHTML parses HTML and can execute injected handlers like <img onerror=...>; textContent is XSS-safe."
      },
      {
        difficulty: "Hard",
        question: "Which attribute on <link rel='preload'> is mandatory to tell the browser the type of resource being preloaded?",
        options: ["type", "as", "for", "kind"],
        correctIndex: 1,
        explanation: "The 'as' attribute (e.g., as='style', as='font', as='script') sets request priority and CSP matching."
      },
      {
        difficulty: "Hard",
        question: "What does the inert HTML attribute do to a subtree (e.g., background content behind a custom modal)?",
        options: [
          "Applies opacity: 0.5 automatically",
          "Makes all descendants non-interactive, unfocusable, and hidden from assistive technology and find-in-page",
          "Freezes CSS transitions only",
          "Removes the subtree from the DOM"
        ],
        correctIndex: 1,
        explanation: "inert disables user input events, tab focus, and accessibility exposure for an entire subtree."
      },
      {
        difficulty: "Hard",
        question: "In a custom radio group built with <div> elements, which ARIA role and attribute are required for accessibility?",
        options: [
          "role='list' and aria-selected",
          "role='radiogroup' on the container, role='radio' and aria-checked on options",
          "role='button' and aria-pressed",
          "role='menu' and aria-expanded"
        ],
        correctIndex: 1,
        explanation: "Custom controls must replicate native semantics (or better yet, use native <input type='radio'> / <button>)."
      },
      {
        difficulty: "Hard",
        question: "Why does <img decoding='async'> help perceived performance on heavy pages?",
        options: [
          "It skips downloading the image until clicked",
          "It allows the browser to decode image pixels off the main thread before painting",
          "It converts PNGs to WebP in the browser",
          "It caches images in IndexedDB"
        ],
        correctIndex: 1,
        explanation: "decoding='async' hints that image decoding shouldn't block presentation of other content."
      },
      {
        difficulty: "Hard",
        question: "What happens if two <input type='radio'> elements have different name attributes?",
        options: [
          "They still behave as one group",
          "They act as independent groups and can both be selected simultaneously",
          "The browser ignores the second radio button",
          "Form submission fails"
        ],
        correctIndex: 1,
        explanation: "Radio buttons are grouped exclusively by matching name attributes within the same form."
      },
      {
        difficulty: "Hard",
        question: "Which HTML attribute on <script> prevents a script from running if its hash does not match a known value?",
        options: ["crossorigin", "integrity", "nonce", "verify"],
        correctIndex: 1,
        explanation: "Subresource Integrity (integrity='sha384-...') protects against compromised CDN scripts."
      },
      {
        difficulty: "Hard",
        question: "What is the role of the <base href='...'> tag in <head>?",
        options: [
          "Sets the CSS root font size",
          "Specifies the base URL for all relative URLs in the document",
          "Redirects the user to another domain",
          "Defines the canonical SEO URL"
        ],
        correctIndex: 1,
        explanation: "<base> alters how every relative href and src in the document is resolved."
      },
      {
        difficulty: "Hard",
        question: "Which attribute on <button> overrides the parent <form>'s action URL for that specific submit button?",
        options: ["action", "formaction", "targetaction", "submiturl"],
        correctIndex: 1,
        explanation: "formaction (along with formmethod and formnovalidate) overrides form-level settings per button."
      },
      {
        difficulty: "Hard",
        question: "Why is <button type='button'> preferred over <div onclick='...'> for interactive actions?",
        options: [
          "<button> automatically gets keyboard focusability, Enter/Space activation, and button role semantics",
          "<div> cannot receive click events in HTML5",
          "<button> is faster to parse in CSS",
          "<div> cannot be styled with border-radius"
        ],
        correctIndex: 0,
        explanation: "Native <button> provides built-in keyboard accessibility and screen-reader semantics for free."
      },
      {
        difficulty: "Hard",
        question: "What does autocomplete='off' NOT reliably prevent in modern browsers on login forms?",
        options: [
          "Form submission",
          "Password managers offering to save or autofill credentials",
          "Placeholder rendering",
          "Required field validation"
        ],
        correctIndex: 1,
        explanation: "Modern browsers ignore autocomplete='off' on password fields to protect users' ability to use password managers."
      },
      {
        difficulty: "Hard",
        question: "Which element provides machine-readable dates/times alongside human-readable text?",
        options: ["<date>", "<time datetime='...'>", "<data>", "<meta time='...'>"],
        correctIndex: 1,
        explanation: "<time datetime='2026-12-04'> pairs human text with an ISO-8601 machine-readable timestamp."
      },
      // --- EXTRA 50 QUESTIONS FOR HTML5 (150 TOTAL) ---
      { difficulty: "Primer", question: "Which tag makes text appear italicized with semantic emphasis?", options: ["<i>", "<em>", "<italic>", "<mark>"], correctIndex: 1, explanation: "<em> conveys stress emphasis, whereas <i> is purely visual/idiomatic." },
      { difficulty: "Primer", question: "Which tag creates an ordered (numbered) list?", options: ["<ul>", "<ol>", "<li>", "<dl>"], correctIndex: 1, explanation: "<ol> creates a numbered ordered list." },
      { difficulty: "Primer", question: "Which tag highlights text with a yellow marker background by default?", options: ["<highlight>", "<mark>", "<bg>", "<strong>"], correctIndex: 1, explanation: "<mark> highlights relevant text in a reference." },
      { difficulty: "Primer", question: "Which tag displays subscript text such as H2O?", options: ["<sup>", "<sub>", "<small>", "<low>"], correctIndex: 1, explanation: "<sub> renders subscript characters below the baseline." },
      { difficulty: "Primer", question: "Which tag displays superscript text such as x^2?", options: ["<sub>", "<sup>", "<up>", "<high>"], correctIndex: 1, explanation: "<sup> renders superscript characters above the baseline." },
      { difficulty: "Primer", question: "Which tag represents a piece of inline computer code?", options: ["<kbd>", "<code>", "<samp>", "<var>"], correctIndex: 1, explanation: "<code> formats inline code snippets in monospace." },
      { difficulty: "Primer", question: "Which tag preserves both spaces and line breaks exactly as written?", options: ["<p>", "<pre>", "<br>", "<code>"], correctIndex: 1, explanation: "<pre> renders preformatted text preserving whitespace." },
      { difficulty: "Primer", question: "Which tag creates a generic block-level container?", options: ["<span>", "<div>", "<section>", "<block>"], correctIndex: 1, explanation: "<div> is a generic block container with no inherent semantic meaning." },
      { difficulty: "Starter", question: "Which attribute on <ol> starts numbering from a custom integer (e.g., 5)?", options: ["begin='5'", "start='5'", "index='5'", "from='5'"], correctIndex: 1, explanation: "The start attribute sets the starting integer for <ol>." },
      { difficulty: "Starter", question: "Which tag defines a term inside a description list <dl>?", options: ["<dd>", "<dt>", "<li>", "<term>"], correctIndex: 1, explanation: "<dl> contains <dt> (term) and <dd> (description) pairs." },
      { difficulty: "Starter", question: "Which <input> type creates a slider control for selecting a numeric value?", options: ["type='slider'", "type='range'", "type='number'", "type='scale'"], correctIndex: 1, explanation: "type='range' renders a horizontal slider between min and max." },
      { difficulty: "Starter", question: "Which <input> type opens a native color picker dialog?", options: ["type='palette'", "type='color'", "type='rgb'", "type='hex'"], correctIndex: 1, explanation: "type='color' lets users pick a hexadecimal color value." },
      { difficulty: "Starter", question: "Which <input> type is optimized for entering website URLs?", options: ["type='link'", "type='url'", "type='web'", "type='href'"], correctIndex: 1, explanation: "type='url' validates URL structure on form submit." },
      { difficulty: "Starter", question: "Which attribute on <input> limits the maximum number of characters a user can type?", options: ["max", "maxlength", "limit", "size"], correctIndex: 1, explanation: "maxlength caps character length for text inputs." },
      { difficulty: "Starter", question: "Which attribute on <textarea> sets its visible height in text lines?", options: ["height", "rows", "lines", "cols"], correctIndex: 1, explanation: "rows sets visible lines, while cols sets visible character width." },
      { difficulty: "Starter", question: "Which tag represents a button that resets all form fields to their initial values?", options: ["<button type='clear'>", "<button type='reset'>", "<input type='undo'>", "<button type='default'>"], correctIndex: 1, explanation: "type='reset' restores all controls in the form to default values." },
      { difficulty: "Very Easy", question: "Which tag groups related <option> items inside a <select> dropdown?", options: ["<group>", "<optgroup>", "<optiongroup>", "<fieldset>"], correctIndex: 1, explanation: "<optgroup label='...'> organizes long dropdown lists into labeled sections." },
      { difficulty: "Very Easy", question: "Which attribute pre-selects an <option> inside a <select> menu?", options: ["checked", "selected", "active", "default"], correctIndex: 1, explanation: "Use selected on <option> and checked on checkboxes/radios." },
      { difficulty: "Very Easy", question: "Which attribute pre-checks a checkbox or radio button on page load?", options: ["selected", "checked", "on", "active"], correctIndex: 1, explanation: "The boolean checked attribute sets initial selection state." },
      { difficulty: "Very Easy", question: "Which HTML5 tag embeds an external webpage inside the current page?", options: ["<embed>", "<iframe>", "<frame>", "<portal>"], correctIndex: 1, explanation: "<iframe> embeds another HTML document in an inline frame." },
      { difficulty: "Very Easy", question: "Which attribute on <iframe> restricts permissions (scripts, forms, popups) for security?", options: ["lock", "sandbox", "restrict", "safe"], correctIndex: 1, explanation: "sandbox applies strict origin and execution restrictions to untrusted iframes." },
      { difficulty: "Very Easy", question: "Which tag indicates keyboard input such as Ctrl+C?", options: ["<code>", "<kbd>", "<key>", "<samp>"], correctIndex: 1, explanation: "<kbd> semantically represents user keyboard or voice input." },
      { difficulty: "Very Easy", question: "Which tag displays a longer quotation from another source as an indented block?", options: ["<q>", "<blockquote>", "<cite>", "<quote>"], correctIndex: 1, explanation: "<blockquote> is for block-level quotes, while <q> is for short inline quotes." },
      { difficulty: "Very Easy", question: "Which tag defines an abbreviation and shows its full expansion on hover via title?", options: ["<acronym>", "<abbr title='...'>", "<short>", "<def>"], correctIndex: 1, explanation: "<abbr title='HyperText Markup Language'>HTML</abbr> is the standard HTML5 tag." },
      { difficulty: "Easy", question: "Which attribute on <a> triggers a file download instead of navigating to the URL?", options: ["save", "download", "attachment", "file"], correctIndex: 1, explanation: "The download attribute prompts the browser to save same-origin resources." },
      { difficulty: "Easy", question: "Which attribute on <video> displays a preview image before playback begins?", options: ["preview", "poster", "thumbnail", "cover"], correctIndex: 1, explanation: "poster='thumb.jpg' sets the placeholder frame shown before the video plays." },
      { difficulty: "Easy", question: "Which two attributes are required on <video> for reliable autoplay across modern browsers?",
        options: ["autoplay and controls", "autoplay and muted", "loop and poster", "preload and controls"],
        correctIndex: 1,
        explanation: "Browsers block unmuted autoplay; muted autoplay is permitted."
      },
      { difficulty: "Easy", question: "Which tag adds captions or subtitles to a <video> element?", options: ["<subtitle>", "<track kind='subtitles' src='...'>", "<caption src='...'>", "<text>"], correctIndex: 1, explanation: "<track> loads WebVTT (.vtt) subtitle or caption files." },
      { difficulty: "Easy", question: "Which attribute on <input> automatically places cursor focus in that field when the page loads?", options: ["focus", "autofocus", "selected", "active"], correctIndex: 1, explanation: "autofocus focuses one control on page load (use sparingly for accessibility)." },
      { difficulty: "Easy", question: "Which tag represents a group of introductory or navigational aids, NOT to be confused with <head>?", options: ["<header>", "<nav>", "<main>", "<top>"], correctIndex: 0, explanation: "<header> is visible semantic content inside <body>; <head> holds metadata." },
      { difficulty: "Easy", question: "Which tag represents deleted or struck-through text in a document revision?", options: ["<strike>", "<del>", "<remove>", "<cut>"], correctIndex: 1, explanation: "<del> pairs with <ins> to mark document edits semantically." },
      { difficulty: "Easy", question: "Which attribute on <meta> defines the favicon icon in <head>?", options: ["<meta rel='icon'>", "<link rel='icon' href='favicon.ico'>", "<icon src='favicon.ico'>", "<img rel='icon'>"], correctIndex: 1, explanation: "Favicons are declared using <link rel='icon' ...> inside <head>." },
      { difficulty: "Average", question: "What does <input autocomplete='email'> help browsers do?", options: ["Validate regex", "Offer saved email autofill suggestions accurately", "Encrypt the form", "Disable spellcheck"], correctIndex: 1, explanation: "Explicit autocomplete tokens improve form completion speed and accessibility." },
      { difficulty: "Average", question: "Why should a <button> that opens a modal or menu NOT be a <div> or <a> without href?", options: ["<a> without href is not keyboard-focusable and lacks button semantics", "<div> cannot have background colors", "Buttons are smaller in bytes", "Screen readers ignore <button>"], correctIndex: 0, explanation: "Use <button type='button'> for in-page actions and <a href='...'> for navigation." },
      { difficulty: "Average", question: "What does aria-expanded='false' communicate on an accordion or dropdown toggle button?", options: ["The button is disabled", "The controlled panel is currently collapsed", "The text is hidden", "The form is invalid"], correctIndex: 1, explanation: "aria-expanded informs screen readers whether a collapsible region is open or closed." },
      { difficulty: "Average", question: "Which attribute prevents the browser from auto-correcting or underlining technical terms in a code <textarea>?", options: ["spellcheck='false'", "autocorrect='none'", "grammar='off'", "raw='true'"], correctIndex: 0, explanation: "spellcheck='false' disables red squiggly spellcheck underlines." },
      { difficulty: "Average", question: "What is the role of <colgroup> and <col> inside a <table>?", options: ["Sorting rows", "Applying styles (like column widths) to entire columns without repeating classes on every <td>", "Merging cells", "Adding pagination"], correctIndex: 1, explanation: "<colgroup> lets you style columns cleanly at the table level." },
      { difficulty: "Average", question: "What does the 'open' boolean attribute on <details open> do?", options: ["Locks the widget open permanently", "Renders the <details> disclosure expanded on initial page load", "Opens a new tab", "Submits the form"], correctIndex: 1, explanation: "Adding open expands <details> by default; users can still toggle it." },
      { difficulty: "Average", question: "Why is it important to include an accessible name (like aria-label) on an icon-only <button>?", options: ["To change the icon color", "Because screen readers otherwise announce only 'button' with no action description", "To enable :hover", "To make it clickable"], correctIndex: 1, explanation: "Icon-only buttons need aria-label or visually hidden text for screen readers." },
      { difficulty: "Average", question: "What does <output name='result'></output> represent in HTML5 forms?", options: ["A debug console", "The result of a calculation or user action inside a form", "A hidden input", "A submit button"], correctIndex: 1, explanation: "<output> is a semantic live-region-friendly element for form calculation results." },
      { difficulty: "Average", question: "Which <meta> property controls how a link preview card appears when shared on LinkedIn, WhatsApp, or X?", options: ["Open Graph tags (og:title, og:description, og:image)", "viewport meta", "charset meta", "http-equiv refresh"], correctIndex: 0, explanation: "Open Graph (og:*) metadata powers rich social link previews." },
      { difficulty: "Hard", question: "What does the popover='auto' HTML attribute enable without writing modal JavaScript?", options: ["Automatic tooltips", "Native top-layer popovers with light-dismiss (clicking outside or pressing Escape closes them)", "Push notifications", "CSS grid snapping"], correctIndex: 1, explanation: "The HTML Popover API provides native top-layer overlays controlled declaratively via popovertarget." },
      { difficulty: "Hard", question: "What is the difference between aria-label and aria-labelledby?", options: ["aria-label takes a literal string; aria-labelledby references the ID(s) of visible DOM elements", "aria-labelledby only works on images", "aria-label is deprecated", "They are identical"], correctIndex: 0, explanation: "Prefer aria-labelledby when visible heading/label text already exists in the DOM." },
      { difficulty: "Hard", question: "Why should <img srcset='...' sizes='...'> be used for hero photography?", options: ["It adds CSS filters", "It lets the browser download the appropriately sized image file for the user's screen width and DPR", "It converts JPEG to SVG", "It disables caching"], correctIndex: 1, explanation: "Responsive srcset/sizes avoids sending 4K desktop images to mobile phones." },
      { difficulty: "Hard", question: "What does fetchpriority='high' on a hero <img> tell the browser?", options: ["Skip lazy loading", "Prioritize downloading this LCP image ahead of lower-priority assets", "Decode synchronously", "Bypass CORS"], correctIndex: 1, explanation: "fetchpriority='high' boosts Largest Contentful Paint (LCP) discovery." },
      { difficulty: "Hard", question: "Why does placing <svg> inline in HTML differ from <img src='icon.svg'>?", options: ["Inline <svg> elements can be styled with CSS (currentColor, hover transitions) and animated per path", "<img> SVGs cannot scale", "Inline SVG cannot be cached", "<img> SVGs run scripts"], correctIndex: 0, explanation: "Inline SVGs expose their DOM nodes to CSS and JS, while <img> SVGs are isolated." },
      { difficulty: "Hard", question: "What is the accessibility risk of using placeholder text INSTEAD of a <label>?", options: ["Placeholders disappear as soon as the user starts typing and have lower contrast", "Placeholders prevent form submission", "Placeholders disable autocomplete", "There is no risk"], correctIndex: 0, explanation: "Always provide a persistent <label> alongside optional placeholder hints." },
      { difficulty: "Hard", question: "In HTML5, what happens if a <dialog> is opened with .show() vs .showModal()?", options: [".showModal() places it in the top layer with a ::backdrop and traps focus/blocks background interaction; .show() renders it non-modally", ".show() blocks scrolling", ".showModal() cannot be closed", "They are identical"], correctIndex: 0, explanation: "showModal() provides true modal behavior including Escape-to-close and background inertness." },
      { difficulty: "Hard", question: "What does <link rel='canonical' href='...'> prevent for multi-URL pages?", options: ["CSS conflicts", "Duplicate content penalties in search engines by declaring the authoritative URL", "404 errors", "CORS blocks"], correctIndex: 1, explanation: "Canonical tags consolidate SEO signals when query params create duplicate URLs." },
      { difficulty: "Hard", question: "Why should decorative icons inside a labelled button have aria-hidden='true'?", options: ["To hide them visually", "To stop screen readers from reading out Unicode symbols or SVG paths alongside the button text", "To improve FPS", "To remove padding"], correctIndex: 1, explanation: "aria-hidden='true' keeps screen-reader announcements clean and concise." }
    ]
  },
  {
    id: "css3",
    code: "TRACK 02",
    title: "CSS3 & Responsive Layout",
    description: "Selectors, box model, Flexbox, Grid, 3D transforms, and responsive media queries.",
    questions: [
      // --- PRIMER (17) ---
      {
        difficulty: "Primer",
        question: "What does CSS stand for?",
        options: [
          "Creative Style System",
          "Cascading Style Sheets",
          "Computer Style Syntax",
          "Colorful Sheet Styling"
        ],
        correctIndex: 1,
        explanation: "CSS stands for Cascading Style Sheets."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property changes the text color of an element?",
        options: ["font-color", "text-color", "color", "fg-color"],
        correctIndex: 2,
        explanation: "The color property sets the foreground text color."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property sets the background color of an element?",
        options: ["bg-color", "background-color", "color-bg", "surface"],
        correctIndex: 1,
        explanation: "background-color sets the background fill color."
      },
      {
        difficulty: "Primer",
        question: "Which symbol prefixes a class selector in CSS?",
        options: ["#", ".", "@", "$"],
        correctIndex: 1,
        explanation: "A period (.) targets elements by class name (e.g., .card)."
      },
      {
        difficulty: "Primer",
        question: "Which symbol prefixes an ID selector in CSS?",
        options: [".", "#", "*", "&"],
        correctIndex: 1,
        explanation: "A hash (#) targets a unique element by its id attribute."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property controls the size of text?",
        options: ["text-size", "font-size", "size", "font-height"],
        correctIndex: 1,
        explanation: "font-size specifies the size of the font."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property makes text bold?",
        options: ["font-style: bold", "font-weight: bold", "text-weight: heavy", "bold: true"],
        correctIndex: 1,
        explanation: "font-weight controls boldness (e.g., bold or 700)."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property adds space INSIDE an element's border?",
        options: ["margin", "padding", "gap", "spacing"],
        correctIndex: 1,
        explanation: "padding creates space between the content and the border."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property adds space OUTSIDE an element's border?",
        options: ["padding", "margin", "indent", "offset"],
        correctIndex: 1,
        explanation: "margin creates space outside the element's border."
      },
      {
        difficulty: "Primer",
        question: "How do you write a comment in CSS?",
        options: ["// comment", "<!-- comment -->", "/* comment */", "# comment"],
        correctIndex: 2,
        explanation: "CSS comments are wrapped in /* and */."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property rounds the corners of an element?",
        options: ["corner-radius", "border-round", "border-radius", "roundness"],
        correctIndex: 2,
        explanation: "border-radius rounds the corners of an element's outer border edge."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property aligns text horizontally to the center?",
        options: ["align: center", "text-align: center", "font-align: center", "justify: center"],
        correctIndex: 1,
        explanation: "text-align: center centers inline content horizontally."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property hides an element completely and removes it from document flow?",
        options: ["visibility: hidden", "opacity: 0", "display: none", "hidden: true"],
        correctIndex: 2,
        explanation: "display: none removes the element from layout flow; visibility: hidden keeps its space."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property changes the mouse cursor to a pointer hand on hover?",
        options: ["mouse: pointer", "cursor: pointer", "hover: hand", "pointer: true"],
        correctIndex: 1,
        explanation: "cursor: pointer indicates a clickable link or control."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property controls the thickness, style, and color of an element's outline border?",
        options: ["frame", "border", "stroke", "edge"],
        correctIndex: 1,
        explanation: "border is shorthand for border-width, border-style, and border-color."
      },
      {
        difficulty: "Primer",
        question: "Which selector targets every element on the page?",
        options: ["all", "*", "body", ":root"],
        correctIndex: 1,
        explanation: "The universal selector (*) matches all elements."
      },
      {
        difficulty: "Primer",
        question: "Which CSS property removes the default underline from <a> links?",
        options: ["underline: none", "text-decoration: none", "font-decoration: none", "link-style: plain"],
        correctIndex: 1,
        explanation: "text-decoration: none removes underlines on anchor tags."
      },

      // --- STARTER (17) ---
      {
        difficulty: "Starter",
        question: "Which display value turns a container into a Flex container?",
        options: ["display: flexbox", "display: flex", "layout: flex", "flex: 1"],
        correctIndex: 1,
        explanation: "display: flex enables Flexbox layout for direct children."
      },
      {
        difficulty: "Starter",
        question: "Which display value turns a container into a CSS Grid container?",
        options: ["display: grid", "display: table-grid", "layout: grid", "grid: auto"],
        correctIndex: 0,
        explanation: "display: grid establishes a grid formatting context."
      },
      {
        difficulty: "Starter",
        question: "Which pseudo-class applies styles when the user moves their mouse over an element?",
        options: [":focus", ":active", ":hover", ":visited"],
        correctIndex: 2,
        explanation: ":hover matches when the user points at an element with a pointing device."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property sets the font family of text?",
        options: ["font-type", "font-family", "typeface", "text-font"],
        correctIndex: 1,
        explanation: "font-family specifies a prioritized list of font names."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property controls vertical spacing between lines of text?",
        options: ["line-spacing", "line-height", "text-height", "leading"],
        correctIndex: 1,
        explanation: "line-height sets the height of a line box (unitless values like 1.5 are recommended)."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property adds a drop shadow behind a box?",
        options: ["shadow", "box-shadow", "drop-shadow", "element-shadow"],
        correctIndex: 1,
        explanation: "box-shadow attaches one or more shadows to an element's frame."
      },
      {
        difficulty: "Starter",
        question: "What does 'margin: 0 auto;' do on a block element with a defined width?",
        options: [
          "Centers it vertically",
          "Centers it horizontally within its parent",
          "Removes all padding",
          "Stretches it to 100% width"
        ],
        correctIndex: 1,
        explanation: "auto left and right margins split remaining horizontal space equally."
      },
      {
        difficulty: "Starter",
        question: "Which CSS unit is relative to the root <html> element's font-size?",
        options: ["em", "rem", "px", "vw"],
        correctIndex: 1,
        explanation: "rem stands for Root Em."
      },
      {
        difficulty: "Starter",
        question: "Which CSS unit equals 1% of the viewport width?",
        options: ["vh", "vw", "vmin", "pct"],
        correctIndex: 1,
        explanation: "1vw equals 1% of the viewport's width."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property sets the transparency level of an entire element (0 to 1)?",
        options: ["visibility", "alpha", "opacity", "transparent"],
        correctIndex: 2,
        explanation: "opacity takes a value from 0 (transparent) to 1 (opaque)."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property controls what happens when content exceeds an element's box?",
        options: ["clip", "overflow", "wrap", "scroll"],
        correctIndex: 1,
        explanation: "overflow (visible, hidden, scroll, auto) manages overflowing content."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property sets the spacing between Flexbox or Grid items?",
        options: ["spacing", "gap", "gutter", "margin-items"],
        correctIndex: 1,
        explanation: "gap (formerly grid-gap) adds space only between adjacent items."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property prevents an element from growing wider than a set limit?",
        options: ["width-limit", "max-width", "min-width", "limit-width"],
        correctIndex: 1,
        explanation: "max-width caps the element's width while allowing it to shrink on smaller screens."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property turns bullet points off on a <ul> list?",
        options: ["bullet: none", "list-style: none", "list-type: empty", "marker: off"],
        correctIndex: 1,
        explanation: "list-style: none removes default list markers."
      },
      {
        difficulty: "Starter",
        question: "Which rule defines responsive breakpoints in CSS?",
        options: ["@responsive", "@screen", "@media", "@breakpoint"],
        correctIndex: 2,
        explanation: "@media queries apply CSS rules conditionally based on viewport size or device features."
      },
      {
        difficulty: "Starter",
        question: "Which CSS property smoothly animates property changes over time?",
        options: ["animate", "transition", "motion", "tween"],
        correctIndex: 1,
        explanation: "transition smoothly interpolates between old and new property values."
      },
      {
        difficulty: "Starter",
        question: "Which CSS function calculates values dynamically, such as calc(100% - 2rem)?",
        options: ["math()", "calc()", "eval()", "compute()"],
        correctIndex: 1,
        explanation: "calc() lets you mix units like percentages and pixels/rem."
      },

      // --- VERY EASY (17) ---
      {
        difficulty: "Very Easy",
        question: "In Flexbox, which property aligns items along the main axis?",
        options: ["align-items", "justify-content", "flex-wrap", "align-content"],
        correctIndex: 1,
        explanation: "justify-content distributes space along the main axis (horizontal by default)."
      },
      {
        difficulty: "Very Easy",
        question: "In Flexbox, which property aligns items along the cross axis?",
        options: ["justify-content", "align-items", "flex-direction", "order"],
        correctIndex: 1,
        explanation: "align-items aligns flex items along the perpendicular cross axis."
      },
      {
        difficulty: "Very Easy",
        question: "Which Flexbox property allows items to wrap onto multiple lines instead of shrinking into one row?",
        options: ["flex-flow: single", "flex-wrap: wrap", "flex-break: auto", "wrap: multi"],
        correctIndex: 1,
        explanation: "flex-wrap: wrap lets flex items flow onto new lines when space runs out."
      },
      {
        difficulty: "Very Easy",
        question: "Which Flexbox property stacks flex items vertically?",
        options: [
          "flex-direction: vertical",
          "flex-direction: column",
          "flex-axis: y",
          "align-direction: column"
        ],
        correctIndex: 1,
        explanation: "flex-direction: column switches the main axis from horizontal to vertical."
      },
      {
        difficulty: "Very Easy",
        question: "In CSS Grid, what does the '1fr' unit represent?",
        options: [
          "1 fixed pixel",
          "1 fraction of the available space in the grid container",
          "1% of font size",
          "1 frame per second"
        ],
        correctIndex: 1,
        explanation: "fr stands for fractional unit of remaining free space."
      },
      {
        difficulty: "Very Easy",
        question: "Which CSS property ensures padding and border are included inside an element's declared width?",
        options: ["box-sizing: content-box", "box-sizing: border-box", "box-model: inner", "sizing: full"],
        correctIndex: 1,
        explanation: "box-sizing: border-box makes width/height include content, padding, and border."
      },
      {
        difficulty: "Very Easy",
        question: "Which CSS position value keeps an element fixed relative to the browser viewport during scroll?",
        options: ["relative", "absolute", "fixed", "static"],
        correctIndex: 2,
        explanation: "position: fixed stays anchored to the viewport."
      },
      {
        difficulty: "Very Easy",
        question: "Which CSS position value acts like relative until a scroll threshold is reached, then sticks?",
        options: ["fixed", "sticky", "pin", "float"],
        correctIndex: 1,
        explanation: "position: sticky toggles between relative and fixed behavior based on scroll offset."
      },
      {
        difficulty: "Very Easy",
        question: "How are CSS custom properties (variables) declared?",
        options: ["$primary: #222;", "@primary: #222;", "--primary: #222;", "var primary = #222;"],
        correctIndex: 2,
        explanation: "CSS variables start with -- and are read using var(--primary)."
      },
      {
        difficulty: "Very Easy",
        question: "Which pseudo-class is commonly used inside :root to define global CSS variables?",
        options: ["html", ":root", "body", "*"],
        correctIndex: 1,
        explanation: ":root matches the document root (<html>) with higher specificity than html."
      },
      {
        difficulty: "Very Easy",
        question: "Which CSS transform function moves an element along X and Y without affecting surrounding layout?",
        options: ["move()", "translate()", "shift()", "offset()"],
        correctIndex: 1,
        explanation: "transform: translate(x, y) shifts an element visually on the GPU composite layer."
      },
      {
        difficulty: "Very Easy",
        question: "Which CSS transform function enlarges or shrinks an element?",
        options: ["zoom()", "scale()", "resize()", "grow()"],
        correctIndex: 1,
        explanation: "transform: scale(1.05) scales an element smoothly."
      },
      {
        difficulty: "Very Easy",
        question: "Which CSS rule defines named keyframes for multi-step animations?",
        options: ["@animation", "@keyframes", "@motion", "@steps"],
        correctIndex: 1,
        explanation: "@keyframes defines intermediate animation stages from 0% to 100%."
      },
      {
        difficulty: "Very Easy",
        question: "Which CSS property controls how an <img> fills its container without distortion?",
        options: ["image-fit: cover", "object-fit: cover", "background-size: cover", "aspect-fit: fill"],
        correctIndex: 1,
        explanation: "object-fit: cover crops and scales replaced elements like <img> and <video> cleanly."
      },
      {
        difficulty: "Very Easy",
        question: "Which CSS property controls the stacking order of overlapping positioned elements?",
        options: ["layer", "stack-order", "z-index", "depth"],
        correctIndex: 2,
        explanation: "Higher z-index values render in front of lower ones within the same stacking context."
      },
      {
        difficulty: "Very Easy",
        question: "Which selector targets direct children only (e.g., ul > li)?",
        options: ["Descendant combinator (space)", "Child combinator (>)", "Adjacent sibling (+)", "General sibling (~)"],
        correctIndex: 1,
        explanation: "The > combinator matches only direct children, not deeper descendants."
      },
      {
        difficulty: "Very Easy",
        question: "Which pseudo-element inserts decorative content before an element's actual content?",
        options: ["::first", "::before", "::prepend", "::start"],
        correctIndex: 1,
        explanation: "::before (with content: '') creates a virtual first child inside the element."
      },

      // --- EASY (17) ---
      {
        difficulty: "Easy",
        question: "Which selector has the HIGHEST specificity among the following?",
        options: ["div.card p", "#header .nav a", ".btn.btn-primary:hover", "body main section h2"],
        correctIndex: 1,
        explanation: "An ID selector (#header) contributes 100 in specificity, outweighing any number of classes or tags."
      },
      {
        difficulty: "Easy",
        question: "What does 'grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))' achieve?",
        options: [
          "Always renders exactly 240 columns",
          "Creates a responsive grid that automatically wraps columns without media queries",
          "Fixes every item height to 240px",
          "Disables grid gaps"
        ],
        correctIndex: 1,
        explanation: "auto-fit + minmax() automatically fits as many 240px+ columns as the container allows."
      },
      {
        difficulty: "Easy",
        question: "In CSS, what is the order of the Box Model from inside to outside?",
        options: [
          "Content -> Margin -> Border -> Padding",
          "Content -> Padding -> Border -> Margin",
          "Padding -> Content -> Border -> Margin",
          "Content -> Border -> Padding -> Margin"
        ],
        correctIndex: 1,
        explanation: "Content is surrounded by Padding, then Border, then Margin."
      },
      {
        difficulty: "Easy",
        question: "When two vertical margins meet (e.g., bottom margin 20px and top margin 30px), what is the resulting gap?",
        options: ["50px", "30px (margin collapse)", "20px", "25px"],
        correctIndex: 1,
        explanation: "Adjacent vertical block margins collapse to the larger of the two (30px)."
      },
      {
        difficulty: "Easy",
        question: "Which CSS property enables smooth scrolling when clicking anchor links like #overview?",
        options: ["scroll-snap: smooth", "scroll-behavior: smooth", "overflow-scroll: smooth", "transition: scroll"],
        correctIndex: 1,
        explanation: "Setting scroll-behavior: smooth on html animates in-page anchor jumps."
      },
      {
        difficulty: "Easy",
        question: "Which CSS function clamps a value between a minimum, preferred, and maximum (e.g., fluid typography)?",
        options: ["minmax()", "clamp()", "range()", "bound()"],
        correctIndex: 1,
        explanation: "clamp(1.5rem, 3vw, 2.5rem) scales smoothly without exceeding min or max bounds."
      },
      {
        difficulty: "Easy",
        question: "What does 'position: absolute' position an element relative to?",
        options: [
          "Always the browser viewport",
          "Its nearest positioned ancestor (or the initial containing block if none)",
          "Its immediate parent regardless of position",
          "The <footer> element"
        ],
        correctIndex: 1,
        explanation: "Absolute elements anchor to the nearest ancestor with position other than static."
      },
      {
        difficulty: "Easy",
        question: "Which CSS property creates a frosted-glass blur effect behind a translucent header?",
        options: ["filter: blur(10px)", "backdrop-filter: blur(10px)", "glass-blur: 10px", "opacity-blur: 10px"],
        correctIndex: 1,
        explanation: "backdrop-filter applies graphical effects like blur to the area behind an element."
      },
      {
        difficulty: "Easy",
        question: "Which pseudo-class matches every even row in a table (tr:nth-child(...))?",
        options: ["tr:nth-child(2)", "tr:nth-child(even)", "tr:even-row", "tr:alt"],
        correctIndex: 1,
        explanation: ":nth-child(even) or :nth-child(2n) styles alternating zebra rows."
      },
      {
        difficulty: "Easy",
        question: "What does 'pointer-events: none' do to an overlay element?",
        options: [
          "Hides the cursor globally",
          "Allows mouse clicks and hovers to pass straight through to elements underneath",
          "Disables keyboard Tab navigation",
          "Removes the element from the DOM"
        ],
        correctIndex: 1,
        explanation: "pointer-events: none makes the element transparent to mouse/touch hit-testing."
      },
      {
        difficulty: "Easy",
        question: "Which CSS property preserves an element's width-to-height ratio (e.g., 16 / 9)?",
        options: ["ratio", "aspect-ratio", "proportion", "box-ratio"],
        correctIndex: 1,
        explanation: "aspect-ratio: 16 / 9 automatically computes height from width (or vice versa)."
      },
      {
        difficulty: "Easy",
        question: "What is the default flex-direction of a display: flex container?",
        options: ["column", "row", "row-reverse", "wrap"],
        correctIndex: 1,
        explanation: "flex-direction defaults to row (left-to-right in LTR languages)."
      },
      {
        difficulty: "Easy",
        question: "Which CSS property prevents flex items from shrinking below their content size?",
        options: ["flex-grow: 0", "flex-shrink: 0", "flex-wrap: nowrap", "min-content: lock"],
        correctIndex: 1,
        explanation: "flex-shrink: 0 stops an item (like an icon or badge) from being squished."
      },
      {
        difficulty: "Easy",
        question: "Which media query respects users who disable OS-level animations?",
        options: [
          "@media (no-animation)",
          "@media (prefers-reduced-motion: reduce)",
          "@media (motion: off)",
          "@media (accessibility: low-motion)"
        ],
        correctIndex: 1,
        explanation: "prefers-reduced-motion: reduce lets you tone down or disable animations for motion-sensitive users."
      },
      {
        difficulty: "Easy",
        question: "Which CSS property controls how text wraps or truncates with an ellipsis (...) on a single line?",
        options: [
          "text-truncate: ellipsis",
          "white-space: nowrap; overflow: hidden; text-overflow: ellipsis;",
          "overflow: ellipsis",
          "line-clamp: 1"
        ],
        correctIndex: 1,
        explanation: "All three properties work together to clip single-line text with an ellipsis."
      },
      {
        difficulty: "Easy",
        question: "Which CSS property gives a 3D perspective depth to child transforms?",
        options: ["depth: 1000px", "perspective: 1000px", "z-distance: 1000px", "view-3d: 1000px"],
        correctIndex: 1,
        explanation: "perspective defines the distance between the z=0 plane and the viewer."
      },
      {
        difficulty: "Easy",
        question: "Which CSS property is required on a 3D parent so nested children retain their own 3D space?",
        options: [
          "transform-mode: 3d",
          "transform-style: preserve-3d",
          "perspective-origin: 3d",
          "backface-visibility: visible"
        ],
        correctIndex: 1,
        explanation: "Without transform-style: preserve-3d, child elements flatten into the parent's 2D plane."
      },

      // --- AVERAGE (16) ---
      {
        difficulty: "Average",
        question: "Why does 'em' compound in nested elements while 'rem' does not?",
        options: [
          "em is relative to the parent's font-size; rem is always relative to the root <html> font-size",
          "rem only works on padding",
          "em is fixed to 16px",
          "rem recalculates on every div"
        ],
        correctIndex: 0,
        explanation: "Nested 1.2em elements multiply (1.2 * 1.2 = 1.44), whereas 1.2rem stays constant."
      },
      {
        difficulty: "Average",
        question: "Why are 'transform' and 'opacity' preferred for 60fps CSS animations over 'top' or 'width'?",
        options: [
          "top and width cannot be animated",
          "transform and opacity can be handled by the GPU compositor without triggering layout or paint",
          "transform uses less CSS syntax",
          "opacity disables reflows permanently"
        ],
        correctIndex: 1,
        explanation: "Animating layout properties (width, top, margin) forces expensive reflows on every frame."
      },
      {
        difficulty: "Average",
        question: "What does 'backface-visibility: hidden' do on a 3D-flipped card?",
        options: [
          "Hides the entire card on mobile",
          "Hides the reverse side of an element when rotated away from the viewer",
          "Disables box-shadow",
          "Flips text upside down"
        ],
        correctIndex: 1,
        explanation: "backface-visibility: hidden is essential for two-sided 3D card flip effects."
      },
      {
        difficulty: "Average",
        question: "What happens when an ancestor of a 'position: sticky' element has 'overflow: hidden'?",
        options: [
          "Sticky works faster",
          "Sticky positioning breaks and stops sticking",
          "The sticky element turns into position: absolute",
          "The page cannot scroll"
        ],
        correctIndex: 1,
        explanation: "overflow: hidden on an ancestor prevents sticky from sticking to the outer scrollport (use overflow: clip instead)."
      },
      {
        difficulty: "Average",
        question: "In CSS Grid, what is the difference between 'auto-fit' and 'auto-fill'?",
        options: [
          "auto-fit collapses empty tracks to 0 so items stretch; auto-fill keeps empty tracks reserved",
          "auto-fill only works with rows",
          "auto-fit requires JavaScript",
          "They are identical aliases"
        ],
        correctIndex: 0,
        explanation: "When fewer items exist than columns, auto-fit expands existing items to fill the row."
      },
      {
        difficulty: "Average",
        question: "Which CSS selector matches an element only when it contains a specific child (e.g., .card:has(img))?",
        options: [":contains()", ":has()", ":with()", ":parent()"],
        correctIndex: 1,
        explanation: "The :has() relational pseudo-class lets you style a parent based on its descendants."
      },
      {
        difficulty: "Average",
        question: "What does 'isolation: isolate' do on a container?",
        options: [
          "Prevents CSS inheritance",
          "Creates a new stacking context so child z-index values cannot escape",
          "Blocks media queries inside the container",
          "Center-aligns all children"
        ],
        correctIndex: 1,
        explanation: "isolation: isolate cleanly scopes z-index stacking without needing transform or opacity hacks."
      },
      {
        difficulty: "Average",
        question: "Why does 'height: 100vh' sometimes clip content on mobile browsers?",
        options: [
          "Mobile browsers ignore vh",
          "Dynamic address bars shrink the visible viewport; 100dvh adapts dynamically",
          "vh only measures width",
          "100vh excludes borders"
        ],
        correctIndex: 1,
        explanation: "100dvh (dynamic viewport height) adjusts as mobile browser toolbars expand or collapse."
      },
      {
        difficulty: "Average",
        question: "What is the specificity of the :where() pseudo-class?",
        options: ["0 (zero specificity)", "10 (class specificity)", "100 (ID specificity)", "Inherits highest argument"],
        correctIndex: 0,
        explanation: ":where() always contributes 0 specificity, making default styles easy to override (unlike :is())."
      },
      {
        difficulty: "Average",
        question: "What does 'place-items: center' do inside a display: grid container?",
        options: [
          "Centers text only",
          "Shorthand for align-items: center and justify-items: center",
          "Centers the grid container itself",
          "Sets grid-auto-flow: dense"
        ],
        correctIndex: 1,
        explanation: "place-items: center is the fastest way to center items both vertically and horizontally in Grid."
      },
      {
        difficulty: "Average",
        question: "What does 'min-width: 0' fix on a Flexbox or Grid child containing long unbroken text or code?",
        options: [
          "Prevents the child from overflowing its flex/grid track",
          "Hides the scrollbar",
          "Forces text to uppercase",
          "Removes padding"
        ],
        correctIndex: 0,
        explanation: "Flex/Grid items default to min-width: auto, which can prevent shrinking below content width."
      },
      {
        difficulty: "Average",
        question: "How does 'display: contents' affect an element?",
        options: [
          "Hides the element",
          "Removes the element's own box while letting its children participate directly in the parent's flex/grid layout",
          "Renders raw HTML text",
          "Copies the parent's background"
        ],
        correctIndex: 1,
        explanation: "display: contents makes a wrapper invisible to layout so its children become direct flex/grid items."
      },
      {
        difficulty: "Average",
        question: "Which CSS property prevents layout shift when a scrollbar appears or disappears?",
        options: ["overflow: stable", "scrollbar-gutter: stable", "scroll-lock: auto", "margin-right: auto"],
        correctIndex: 1,
        explanation: "scrollbar-gutter: stable reserves space for the scrollbar consistently."
      },
      {
        difficulty: "Average",
        question: "Which CSS property defines how a scroll container snaps to child sections?",
        options: ["scroll-snap-type", "scroll-behavior", "overscroll-behavior", "scroll-margin"],
        correctIndex: 0,
        explanation: "scroll-snap-type on the container paired with scroll-snap-align on children creates snap points."
      },
      {
        difficulty: "Average",
        question: "What does 'overscroll-behavior: contain' on a modal or scrollable list prevent?",
        options: [
          "Scrolling inside the list",
          "Scroll chaining (scrolling the outer page when reaching the top/bottom of the inner list)",
          "Mouse wheel events",
          "Touch gestures"
        ],
        correctIndex: 1,
        explanation: "overscroll-behavior: contain traps scroll momentum inside the scrollable container."
      },
      {
        difficulty: "Average",
        question: "Which CSS property adjusts the anchor offset when jumping to a #section under a sticky header?",
        options: ["scroll-margin-top", "padding-top", "top-offset", "sticky-gap"],
        correctIndex: 0,
        explanation: "scroll-margin-top gives anchor targets breathing room below a fixed/sticky navbar."
      },

      // --- HARD (16) ---
      {
        difficulty: "Hard",
        question: "Which of the following creates a NEW stacking context in CSS?",
        options: [
          "display: block",
          "Any element with transform other than none (e.g., transform: translateZ(0))",
          "margin: 0 auto",
          "color: inherit"
        ],
        correctIndex: 1,
        explanation: "Non-none transform, filter, opacity < 1, or position + z-index all create a new stacking context."
      },
      {
        difficulty: "Hard",
        question: "Why does 'position: fixed' inside an ancestor with 'transform: translateY(0)' stop sticking to the viewport?",
        options: [
          "transform creates a new containing block for fixed-position descendants",
          "fixed elements cannot have parent divs",
          "translateY(0) disables position",
          "It is a JavaScript event conflict"
        ],
        correctIndex: 0,
        explanation: "An ancestor with transform, filter, or perspective becomes the containing block for fixed children."
      },
      {
        difficulty: "Hard",
        question: "What is the key difference between @media queries and @container queries?",
        options: [
          "@container queries respond to the size/style of a specific parent container rather than the entire browser viewport",
          "@container queries only work on <table>",
          "@media queries cannot check width",
          "@container queries require CSS-in-JS"
        ],
        correctIndex: 0,
        explanation: "Container queries (container-type: inline-size) make components truly modular regardless of where they are placed."
      },
      {
        difficulty: "Hard",
        question: "In CSS Cascade Layers (@layer base, components, utilities;), how is precedence decided?",
        options: [
          "By selector specificity first, then layer order",
          "Unlayered styles override all @layer rules; later layers override earlier layers regardless of selector specificity",
          "Earlier layers always win",
          "@layer only affects CSS variables"
        ],
        correctIndex: 1,
        explanation: "@layer order takes priority over selector specificity, and unlayered rules beat layered ones."
      },
      {
        difficulty: "Hard",
        question: "What does 'will-change: transform' do, and why should it be used sparingly?",
        options: [
          "It hints the browser to promote the element to a compositor layer; overusing it wastes GPU memory",
          "It automatically writes @keyframes",
          "It locks the element's position",
          "It disables transitions"
        ],
        correctIndex: 0,
        explanation: "Each promoted layer consumes GPU texture memory, so apply will-change only to actively animating elements."
      },
      {
        difficulty: "Hard",
        question: "What does 'contain: layout paint' tell the browser rendering engine?",
        options: [
          "The element's internal layout and painting are independent of the rest of the page, limiting reflow scope",
          "The element cannot contain images",
          "CSS variables cannot enter the element",
          "Borders are clipped"
        ],
        correctIndex: 0,
        explanation: "CSS containment lets the browser skip recalculating layout outside the isolated subtree."
      },
      {
        difficulty: "Hard",
        question: "In 'cubic-bezier(0.22, 1, 0.36, 1)', what do the 4 numbers represent?",
        options: [
          "Red, Green, Blue, Alpha",
          "x1, y1, x2, y2 control points of the easing curve",
          "Delay, duration, iterations, direction",
          "Top, right, bottom, left offsets"
        ],
        correctIndex: 1,
        explanation: "The two control points (x1, y1) and (x2, y2) shape the acceleration curve of a transition or animation."
      },
      {
        difficulty: "Hard",
        question: "Why does 'transition: height 0.3s' fail when transitioning from height: 0 to height: auto?",
        options: [
          "CSS transitions cannot interpolate to intrinsic keyword values like auto (unless using interpolate-size or grid-template-rows 0fr->1fr)",
          "height cannot be transitioned at all",
          "0 is an invalid height",
          "auto requires !important"
        ],
        correctIndex: 0,
        explanation: "Traditionally, CSS requires numeric endpoints (or max-height / grid-template-rows: 0fr to 1fr)."
      },
      {
        difficulty: "Hard",
        question: "In CSS Grid, how do you animate an accordion open smoothly without knowing its exact pixel height?",
        options: [
          "Transition grid-template-rows from 0fr to 1fr on the wrapper with overflow: hidden on the inner child",
          "Use display: none to display: block",
          "Transition flex-wrap",
          "Use z-index"
        ],
        correctIndex: 0,
        explanation: "Animating grid-template-rows: 0fr -> 1fr smoothly reveals intrinsic height."
      },
      {
        difficulty: "Hard",
        question: "What happens if a CSS custom property is defined with an invalid value like '--size: red;' and used in 'font-size: var(--size, 16px);'?",
        options: [
          "The fallback 16px is used",
          "Because --size is defined, var() substitutes 'red', making font-size invalid at computed-value time (falling back to inherited/initial, NOT 16px)",
          "The browser throws a syntax error",
          "The page turns red"
        ],
        correctIndex: 1,
        explanation: "The var() fallback only triggers if the custom property is undefined, not if its value is invalid for the target property."
      },
      {
        difficulty: "Hard",
        question: "What does '@property --angle { syntax: \"<angle>\"; inherits: false; initial-value: 0deg; }' enable?",
        options: [
          "Type-checked custom properties that CSS can smoothly interpolate in transitions and @keyframes",
          "JavaScript-only variables",
          "Automatic dark mode",
          "3D perspective"
        ],
        correctIndex: 0,
        explanation: "CSS Houdini @property registers typed variables so gradients and transforms can animate custom properties."
      },
      {
        difficulty: "Hard",
        question: "Why can 'font-display: swap' cause a slight visual shift (FOUT) on slow networks?",
        options: [
          "It renders fallback system font immediately, then swaps to the custom web font once downloaded",
          "It hides all text until the font loads",
          "It disables caching",
          "It forces serif fonts"
        ],
        correctIndex: 0,
        explanation: "swap prioritizes immediate text readability over waiting for the web font."
      },
      {
        difficulty: "Hard",
        question: "What is the difference between 'align-items' and 'align-content' in a multi-line Flexbox container?",
        options: [
          "align-items aligns items within each individual flex line; align-content distributes space between the wrapped lines themselves",
          "align-content only works on single-line flex containers",
          "align-items is for Grid only",
          "They are identical"
        ],
        correctIndex: 0,
        explanation: "align-content has no effect unless flex-wrap: wrap produces multiple lines."
      },
      {
        difficulty: "Hard",
        question: "What does 'touch-action: manipulation' improve on mobile buttons?",
        options: [
          "Enables pinch-to-zoom",
          "Eliminates the legacy double-tap-to-zoom delay while preserving panning",
          "Disables all touch events",
          "Adds haptic feedback"
        ],
        correctIndex: 1,
        explanation: "touch-action: manipulation makes taps feel instant on mobile browsers."
      },
      {
        difficulty: "Hard",
        question: "What does 'all: unset' do on a <button>?",
        options: [
          "Deletes the button",
          "Resets all CSS properties to inherited (if inheritable) or initial values, stripping default browser button styling",
          "Removes HTML attributes",
          "Disables :hover"
        ],
        correctIndex: 1,
        explanation: "all: unset (or revert) clears user-agent styles cleanly before applying custom styles."
      },
      {
        difficulty: "Hard",
        question: "Which CSS property prevents a 3D cube's faces from flickering when rotated in Chromium/WebKit?",
        options: [
          "Using transform-style: preserve-3d and explicit translateZ(half-size) without overlapping coplanar faces",
          "Setting z-index: 9999 on all faces",
          "Using display: inline",
          "Removing border-radius"
        ],
        correctIndex: 0,
        explanation: "Proper 3D plane separation (translateZ) avoids z-fighting between coplanar faces."
      },
      // --- EXTRA 50 QUESTIONS FOR CSS3 (150 TOTAL) ---
      { difficulty: "Primer", question: "Which CSS property makes text italic?", options: ["font-weight: italic", "font-style: italic", "text-style: italic", "italic: true"], correctIndex: 1, explanation: "font-style: italic italicizes text." },
      { difficulty: "Primer", question: "Which CSS property converts text to all uppercase letters?", options: ["text-case: upper", "text-transform: uppercase", "font-case: upper", "caps: all"], correctIndex: 1, explanation: "text-transform: uppercase transforms text visually without changing HTML." },
      { difficulty: "Primer", question: "Which CSS property sets the width of an element?", options: ["size", "width", "length", "span"], correctIndex: 1, explanation: "width sets the horizontal dimension of a box." },
      { difficulty: "Primer", question: "Which CSS property sets the height of an element?", options: ["tall", "height", "vertical", "size-y"], correctIndex: 1, explanation: "height sets the vertical dimension of a box." },
      { difficulty: "Primer", question: "Which CSS property adds space between individual letters?", options: ["word-spacing", "letter-spacing", "char-gap", "kerning"], correctIndex: 1, explanation: "letter-spacing adjusts tracking between characters." },
      { difficulty: "Primer", question: "Which color format uses 6 hexadecimal digits like #171716?", options: ["RGB", "Hex", "HSL", "CMYK"], correctIndex: 1, explanation: "Hex colors use #RRGGBB notation." },
      { difficulty: "Primer", question: "Which CSS property sets a background image on an element?", options: ["img-src", "background-image", "bg-url", "surface-image"], correctIndex: 1, explanation: "background-image: url('...') sets a CSS background image." },
      { difficulty: "Primer", question: "Which display value makes an element start on a new line and take full available width?", options: ["inline", "block", "inline-block", "none"], correctIndex: 1, explanation: "Block elements stack vertically and span 100% of their parent's width by default." },
      { difficulty: "Starter", question: "What is the difference between display: inline and display: inline-block?", options: ["inline-block allows setting width, height, and vertical margins/padding while staying inline", "inline allows width and height", "inline-block starts on a new line", "There is no difference"], correctIndex: 0, explanation: "inline-block flows inline like text while respecting box dimensions." },
      { difficulty: "Starter", question: "Which CSS property prevents a background image from tiling/repeating?", options: ["background-tile: none", "background-repeat: no-repeat", "repeat: false", "bg-repeat: off"], correctIndex: 1, explanation: "background-repeat: no-repeat draws the image once." },
      { difficulty: "Starter", question: "Which CSS property scales a background image to cover the entire container?", options: ["background-fit: full", "background-size: cover", "object-fit: cover", "bg-scale: 100%"], correctIndex: 1, explanation: "background-size: cover fills the box while preserving aspect ratio." },
      { difficulty: "Starter", question: "Which CSS function creates a smooth color transition between two or more colors?", options: ["color-fade()", "linear-gradient()", "blend()", "gradient-box()"], correctIndex: 1, explanation: "linear-gradient() generates a smooth directional gradient image." },
      { difficulty: "Starter", question: "Which pseudo-class styles a form input when it is currently selected/focused?", options: [":hover", ":focus", ":active", ":target"], correctIndex: 1, explanation: ":focus matches when an element receives keyboard or click focus." },
      { difficulty: "Starter", question: "Which pseudo-class styles a link that the user has already visited?", options: [":hover", ":visited", ":active", ":seen"], correctIndex: 1, explanation: ":visited targets previously visited anchor links." },
      { difficulty: "Starter", question: "Which CSS property controls the outline shown around focused elements?", options: ["border", "outline", "ring", "focus-line"], correctIndex: 1, explanation: "outline draws outside the border without shifting layout." },
      { difficulty: "Starter", question: "Which CSS unit equals 1% of the viewport height?", options: ["vw", "vh", "em", "rem"], correctIndex: 1, explanation: "1vh equals 1% of the viewport height." },
      { difficulty: "Very Easy", question: "Which CSS property prevents an element from shrinking smaller than a minimum width?", options: ["width", "min-width", "max-width", "base-width"], correctIndex: 1, explanation: "min-width guarantees a lower bound on width." },
      { difficulty: "Very Easy", question: "Which CSS property adds a shadow directly to text characters?", options: ["box-shadow", "text-shadow", "font-shadow", "drop-shadow"], correctIndex: 1, explanation: "text-shadow offsets and blurs a shadow behind text." },
      { difficulty: "Very Easy", question: "Which CSS property prevents text selection by the mouse (useful on UI buttons)?", options: ["select: none", "user-select: none", "text-lock: true", "cursor: default"], correctIndex: 1, explanation: "user-select: none stops accidental text highlighting on rapid clicks." },
      { difficulty: "Very Easy", question: "Which CSS transform function rotates an element in 2D space (e.g., 45deg)?", options: ["spin(45deg)", "rotate(45deg)", "turn(45deg)", "angle(45deg)"], correctIndex: 1, explanation: "transform: rotate(45deg) rotates clockwise around the transform-origin." },
      { difficulty: "Very Easy", question: "Which CSS property changes the pivot point of a transform (e.g., top left)?", options: ["pivot", "transform-origin", "anchor-point", "rotate-center"], correctIndex: 1, explanation: "transform-origin defaults to 50% 50% (center)." },
      { difficulty: "Very Easy", question: "Which Flexbox property overrides align-items for ONE specific child?", options: ["justify-self", "align-self", "flex-self", "item-align"], correctIndex: 1, explanation: "align-self lets an individual flex item align differently from siblings." },
      { difficulty: "Very Easy", question: "Which Flexbox property reorders a flex item visually without changing HTML?", options: ["z-index", "order", "flex-index", "sort"], correctIndex: 1, explanation: "order defaults to 0; negative or positive integers reorder flex/grid items visually." },
      { difficulty: "Very Easy", question: "Which CSS pseudo-class matches the very first child element inside its parent?", options: [":first", ":first-child", ":nth-child(0)", "::first-line"], correctIndex: 1, explanation: ":first-child matches an element that is the first child of its parent." },
      { difficulty: "Easy", question: "What does `flex: 1` expand to in Flexbox?", options: ["flex-grow: 1; flex-shrink: 1; flex-basis: 0%;", "flex-grow: 1; flex-shrink: 0; flex-basis: auto;", "width: 100%", "flex-order: 1"], correctIndex: 0, explanation: "flex: 1 lets items share remaining space equally starting from 0% basis." },
      { difficulty: "Easy", question: "Which CSS Grid property lets an item span from column line 1 to column line 3?", options: ["grid-column: 1 / 3;", "column-span: 3;", "grid-span: 1-3;", "col-range: 1 3;"], correctIndex: 0, explanation: "grid-column: 1 / 3 (or span 2) spans across two grid tracks." },
      { difficulty: "Easy", question: "Which CSS property applies visual effects like grayscale(100%) or blur(4px) to an element?", options: ["backdrop-filter", "filter", "effect", "blend"], correctIndex: 1, explanation: "filter applies graphical effects to the element itself." },
      { difficulty: "Easy", question: "Which CSS property styles disabled buttons using a pseudo-class?", options: ["button:off", "button:disabled", "button[inactive]", "button::disabled"], correctIndex: 1, explanation: ":disabled matches form controls with the disabled attribute." },
      { difficulty: "Easy", question: "Which CSS combinator targets ONLY the element immediately following another (e.g., h2 + p)?", options: ["h2 > p", "h2 + p", "h2 ~ p", "h2 p"], correctIndex: 1, explanation: "+ is the adjacent sibling combinator." },
      { difficulty: "Easy", question: "Which CSS property sets the speed curve of a transition (e.g., ease-in-out)?", options: ["transition-curve", "transition-timing-function", "transition-speed", "easing"], correctIndex: 1, explanation: "transition-timing-function controls acceleration over the duration." },
      { difficulty: "Easy", question: "Which CSS property forces an animation to keep its final 100% keyframe styles after finishing?", options: ["animation-stay: end", "animation-fill-mode: forwards", "animation-loop: once", "animation-hold: true"], correctIndex: 1, explanation: "forwards retains the final keyframe's computed values." },
      { difficulty: "Easy", question: "Which CSS property sets the cursor to 'not-allowed' on disabled controls?", options: ["cursor: blocked", "cursor: not-allowed", "pointer: disabled", "cursor: stop"], correctIndex: 1, explanation: "cursor: not-allowed gives clear visual feedback on disabled buttons." },
      { difficulty: "Average", question: "What does `gap: 1rem 2rem;` set in CSS Grid or Flexbox?", options: ["row-gap: 1rem and column-gap: 2rem", "top/bottom 1rem, left/right 2rem margin", "column-gap: 1rem and row-gap: 2rem", "padding 1rem 2rem"], correctIndex: 0, explanation: "In gap shorthand, the first value is row-gap and the second is column-gap." },
      { difficulty: "Average", question: "What is the difference between `visibility: hidden` and `opacity: 0`?", options: ["visibility: hidden also disables pointer events and removes it from tab order/screen readers; opacity: 0 keeps it interactive unless pointer-events: none is added", "opacity: 0 removes layout space", "visibility: hidden collapses height to 0", "They are identical"], correctIndex: 0, explanation: "Elements with opacity: 0 are still clickable and focusable unless also hidden or inert." },
      { difficulty: "Average", question: "Which CSS rule allows styling elements based on an attribute substring (e.g., a[href^='https'])?", options: ["Prefix attribute selector ^=", "Wildcard *=", "Suffix $=", "All of these"], correctIndex: 3, explanation: "^= (starts with), $= (ends with), and *= (contains) are standard CSS attribute selectors." },
      { difficulty: "Average", question: "What does `scroll-padding-top: 80px;` on `html` fix?", options: ["Prevents sticky headers from covering anchor-linked section headings", "Adds 80px margin to body", "Disables mouse wheel", "Speeds up scrolling"], correctIndex: 0, explanation: "scroll-padding-top offsets scroll-into-view targets beneath fixed/sticky headers." },
      { difficulty: "Average", question: "How does `minmax(0, 1fr)` differ from `1fr` in CSS Grid?", options: ["minmax(0, 1fr) allows the column to shrink to 0 even if a child has wide content, preventing grid blowout", "1fr is always 100px", "minmax(0, 1fr) disables gaps", "They are identical"], correctIndex: 0, explanation: "1fr defaults to minmax(auto, 1fr), which can expand unexpectedly on long pre/code blocks." },
      { difficulty: "Average", question: "What does `clip-path: inset(0 0 0 0 round 12px)` or `polygon(...)` do?", options: ["Masks an element to a custom geometric shape without affecting layout", "Crops the HTML file", "Adds a border", "Rotates in 3D"], correctIndex: 0, explanation: "clip-path creates crisp geometric reveals and custom shapes." },
      { difficulty: "Average", question: "Why is `accent-color: #232321;` useful in modern CSS?", options: ["It tints native checkboxes, radio buttons, and range sliders in one line without custom SVG hacks", "It changes page background", "It styles scrollbars", "It sets link colors"], correctIndex: 0, explanation: "accent-color styles native form controls cleanly while keeping full native accessibility." },
      { difficulty: "Average", question: "What does `text-wrap: balance;` do on multi-line headings?", options: ["Distributes words evenly across lines to avoid awkward single-word orphans", "Centers all text", "Forces single-line truncation", "Adds letter spacing"], correctIndex: 0, explanation: "text-wrap: balance improves typographic symmetry on headlines." },
      { difficulty: "Average", question: "What does `mix-blend-mode: multiply;` do when two layers overlap?", options: ["Blends the element's colors with the backdrop pixels underneath", "Doubles opacity", "Creates a 3D shadow", "Locks z-index"], correctIndex: 0, explanation: "mix-blend-mode enables Photoshop-like blending modes directly in CSS." },
      { difficulty: "Hard", question: "Why can `rotateX()` and `rotateY()` on a child fail to look 3D even when `perspective` is set?", options: ["If perspective is set on an element that doesn't match the transform hierarchy, or transform-style: preserve-3d is missing on intermediate wrappers", "3D only works on <canvas>", "rotateX requires z-index", "deg units are invalid"], correctIndex: 0, explanation: "Intermediate wrappers without preserve-3d flatten the 3D scene." },
      { difficulty: "Hard", question: "What is the difference between `perspective: 1000px` on a parent vs `transform: perspective(1000px)` on a child?", options: ["Parent perspective gives all children a shared vanishing point; transform: perspective() gives each child its own independent vanishing point", "Child perspective is 2D", "Parent perspective disables z-index", "They are identical"], correctIndex: 0, explanation: "Use parent perspective for cohesive multi-card 3D grids, and transform: perspective() for isolated cards." },
      { difficulty: "Hard", question: "What does `subgrid` (`grid-template-columns: subgrid`) solve in nested CSS Grids?", options: ["Allows a nested card's internal rows/columns (e.g., title, description, footer) to align directly with the outer parent grid tracks", "Replaces Flexbox", "Creates 3D cubes", "Disables responsive wrapping"], correctIndex: 0, explanation: "subgrid aligns sibling card internals across rows automatically." },
      { difficulty: "Hard", question: "Why does `content-visibility: auto;` dramatically speed up long pages?", options: ["The browser skips layout and painting for off-screen sections until they approach the viewport", "It deletes off-screen HTML", "It compresses images", "It disables JavaScript"], correctIndex: 0, explanation: "Paired with contain-intrinsic-size, content-visibility: auto cuts initial rendering work." },
      { difficulty: "Hard", question: "What does `:focus-within` on a form group container match?", options: ["When the container itself OR any descendant inside it has focus", "Only when the container is hovered", "Only when an input is valid", "Only on mobile"], correctIndex: 0, explanation: ":focus-within lets you highlight an entire card or input wrapper when a child input is focused." },
      { difficulty: "Hard", question: "How does `color-mix(in srgb, var(--ink) 15%, transparent)` work in modern CSS?", options: ["Dynamically mixes two colors in CSS without needing separate RGB/hex alpha variables", "Only works in Sass", "Inverts dark mode", "Blurs borders"], correctIndex: 0, explanation: "color-mix() lets you derive translucent tints from any CSS variable natively." },
      { difficulty: "Hard", question: "What is the '1px' mobile hairline border trick vs standard CSS `border: 1px solid`?", options: ["On high-DPR screens, 1px CSS is multiple physical pixels; transform scaling or 0.5px borders can render true hairlines", "1px is invalid on mobile", "Borders require rem units", "There is no difference"], correctIndex: 0, explanation: "High-DPI screens map 1 CSS px to 2–3 device pixels." },
      { difficulty: "Hard", question: "Why does `overflow: clip` behave better than `overflow: hidden` in modern layouts?", options: ["overflow: clip clips visual overflow without creating a scroll container, so position: sticky continues to work inside", "overflow: clip adds scrollbars", "overflow: hidden disables CSS Grid", "They are identical"], correctIndex: 0, explanation: "overflow: clip is the modern sticky-safe way to clip overflowing decorations." },
      { difficulty: "Hard", question: "What does `scroll-timeline` / `animation-timeline: scroll()` enable in modern CSS?", options: ["Driving CSS @keyframes progress directly from scroll position with zero JavaScript scroll listeners", "Disabling smooth scroll", "Auto-scrolling the page", "Replacing IntersectionObserver for network requests"], correctIndex: 0, explanation: "CSS Scroll-Driven Animations run off the main thread on the compositor." }
    ]
  },
  {
    id: "javascript",
    code: "TRACK 03",
    title: "JavaScript & DOM",
    description: "Variables, arrays, functions, DOM manipulation, events, form validation, and async JS.",
    questions: [
      // --- PRIMER (17) ---
      {
        difficulty: "Primer",
        question: "Which keyword declares a variable whose value cannot be reassigned?",
        options: ["var", "let", "const", "fixed"],
        correctIndex: 2,
        explanation: "const creates a read-only reference to a value."
      },
      {
        difficulty: "Primer",
        question: "Which keyword declares a block-scoped variable that can be reassigned?",
        options: ["const", "let", "var", "static"],
        correctIndex: 1,
        explanation: "let declares a mutable block-scoped variable."
      },
      {
        difficulty: "Primer",
        question: "How do you write a single-line comment in JavaScript?",
        options: ["<!-- comment -->", "/* comment */", "// comment", "# comment"],
        correctIndex: 2,
        explanation: "// starts a single-line comment in JavaScript."
      },
      {
        difficulty: "Primer",
        question: "Which method prints output to the browser's developer console?",
        options: ["print()", "console.log()", "document.write()", "alert.log()"],
        correctIndex: 1,
        explanation: "console.log() outputs messages to the browser DevTools console."
      },
      {
        difficulty: "Primer",
        question: "Which operator checks strict equality (both value AND data type)?",
        options: ["=", "==", "===", "!="],
        correctIndex: 2,
        explanation: "=== checks both value and type without implicit coercion."
      },
      {
        difficulty: "Primer",
        question: "Which data type represents true or false?",
        options: ["String", "Number", "Boolean", "Object"],
        correctIndex: 2,
        explanation: "Booleans have two values: true and false."
      },
      {
        difficulty: "Primer",
        question: "How do you create an empty array in JavaScript?",
        options: ["const arr = {};", "const arr = [];", "const arr = ();", "const arr = <>;"],
        correctIndex: 1,
        explanation: "Square brackets [] denote an array literal."
      },
      {
        difficulty: "Primer",
        question: "What is the index of the FIRST element in a JavaScript array?",
        options: ["1", "0", "-1", "null"],
        correctIndex: 1,
        explanation: "JavaScript arrays are zero-indexed."
      },
      {
        difficulty: "Primer",
        question: "Which property returns the number of elements in an array?",
        options: [".size", ".count", ".length", ".total"],
        correctIndex: 2,
        explanation: "array.length returns the number of elements."
      },
      {
        difficulty: "Primer",
        question: "Which keyword defines a reusable block of code that can be called?",
        options: ["method", "function", "def", "proc"],
        correctIndex: 1,
        explanation: "function declares a function in JavaScript."
      },
      {
        difficulty: "Primer",
        question: "Which statement exits a function and sends back a value?",
        options: ["break", "return", "yield", "exit"],
        correctIndex: 1,
        explanation: "return stops function execution and returns a value to the caller."
      },
      {
        difficulty: "Primer",
        question: "What does DOM stand for?",
        options: [
          "Data Object Model",
          "Document Object Model",
          "Dynamic Output Manager",
          "Document Order Map"
        ],
        correctIndex: 1,
        explanation: "The Document Object Model represents the HTML page as a tree of objects."
      },
      {
        difficulty: "Primer",
        question: "Which global object represents the loaded HTML document?",
        options: ["window", "document", "page", "html"],
        correctIndex: 1,
        explanation: "document is the entry point to the DOM tree."
      },
      {
        difficulty: "Primer",
        question: "Which method selects a single HTML element by its unique id attribute?",
        options: [
          "document.getElement('id')",
          "document.getElementById('id')",
          "document.selectId('id')",
          "document.find('#id')"
        ],
        correctIndex: 1,
        explanation: "document.getElementById('myId') returns the element with id='myId'."
      },
      {
        difficulty: "Primer",
        question: "Which operator joins two strings together (concatenation)?",
        options: ["&", "+", ".", "*"],
        correctIndex: 1,
        explanation: "+ concatenates strings (e.g., 'Hello ' + 'World')."
      },
      {
        difficulty: "Primer",
        question: "Which quotes allow embedding expressions like `${name}` directly inside a string?",
        options: ["Single quotes ''", "Double quotes \"\"", "Backticks ``", "Angle brackets <>"],
        correctIndex: 2,
        explanation: "Template literals use backticks (`...`) and ${...} interpolation."
      },
      {
        difficulty: "Primer",
        question: "Which keyword handles the false branch of an if statement?",
        options: ["otherwise", "else", "elif", "default"],
        correctIndex: 1,
        explanation: "if (...) { ... } else { ... } runs the else block when the condition is falsy."
      },

      // --- STARTER (17) ---
      {
        difficulty: "Starter",
        question: "Which method adds one or more elements to the END of an array?",
        options: ["pop()", "push()", "shift()", "unshift()"],
        correctIndex: 1,
        explanation: "push() appends elements to the end of an array and returns the new length."
      },
      {
        difficulty: "Starter",
        question: "Which method removes the LAST element from an array?",
        options: ["pop()", "push()", "shift()", "slice()"],
        correctIndex: 0,
        explanation: "pop() removes and returns the last element."
      },
      {
        difficulty: "Starter",
        question: "Which method selects the FIRST element matching any CSS selector?",
        options: [
          "document.querySelector()",
          "document.querySelectorAll()",
          "document.getElementsByClassName()",
          "document.findSelector()"
        ],
        correctIndex: 0,
        explanation: "querySelector('.card') returns the first matching Element or null."
      },
      {
        difficulty: "Starter",
        question: "Which method returns ALL elements matching a CSS selector as a NodeList?",
        options: [
          "document.querySelector()",
          "document.querySelectorAll()",
          "document.getAll()",
          "document.selectAll()"
        ],
        correctIndex: 1,
        explanation: "querySelectorAll() returns a static NodeList of all matching elements."
      },
      {
        difficulty: "Starter",
        question: "Which method attaches an event handler (like 'click') to a DOM element?",
        options: [
          "el.onEvent('click', fn)",
          "el.addEventListener('click', fn)",
          "el.listen('click', fn)",
          "el.bind('click', fn)"
        ],
        correctIndex: 1,
        explanation: "addEventListener() registers an event listener without overwriting existing ones."
      },
      {
        difficulty: "Starter",
        question: "Which property safely sets or reads plain text inside an element?",
        options: ["innerHTML", "textContent", "value", "outerHTML"],
        correctIndex: 1,
        explanation: "textContent sets plain text without parsing HTML tags."
      },
      {
        difficulty: "Starter",
        question: "Which property reads the current text typed inside an <input> or <textarea>?",
        options: ["el.textContent", "el.innerHTML", "el.value", "el.text"],
        correctIndex: 2,
        explanation: "Form controls store their current input in the .value property."
      },
      {
        difficulty: "Starter",
        question: "Which method creates a new DOM element in memory (e.g., a <li>)?",
        options: [
          "document.newElement('li')",
          "document.createElement('li')",
          "document.make('li')",
          "document.addNode('li')"
        ],
        correctIndex: 1,
        explanation: "document.createElement('li') creates an element node ready to be appended."
      },
      {
        difficulty: "Starter",
        question: "Which method inserts a child node at the end of a parent element?",
        options: ["parent.appendChild(child)", "parent.push(child)", "parent.insert(child)", "parent.add(child)"],
        correctIndex: 0,
        explanation: "appendChild() (or append()) attaches a child node to the parent."
      },
      {
        difficulty: "Starter",
        question: "Which property manages CSS classes cleanly (add, remove, toggle, contains)?",
        options: ["el.className", "el.classList", "el.classes", "el.styleClass"],
        correctIndex: 1,
        explanation: "el.classList provides .add(), .remove(), .toggle(), and .contains()."
      },
      {
        difficulty: "Starter",
        question: "Which function converts a numeric string like '42' into an integer?",
        options: ["Number.toInt('42')", "parseInt('42', 10)", "int('42')", "String.toNumber('42')"],
        correctIndex: 1,
        explanation: "parseInt(str, 10) parses a string in base 10 into an integer."
      },
      {
        difficulty: "Starter",
        question: "What does isNaN('hello') evaluate to?",
        options: ["false", "true", "undefined", "0"],
        correctIndex: 1,
        explanation: "'hello' cannot be coerced to a valid number, so isNaN('hello') is true."
      },
      {
        difficulty: "Starter",
        question: "Which arrow function syntax correctly doubles a number x?",
        options: ["x => x * 2", "x -> x * 2", "=> (x) { x * 2 }", "func(x) => x * 2"],
        correctIndex: 0,
        explanation: "x => x * 2 is a concise arrow function with implicit return."
      },
      {
        difficulty: "Starter",
        question: "Which logical operator represents AND in JavaScript?",
        options: ["||", "&&", "!", "&"],
        correctIndex: 1,
        explanation: "&& returns true only if both operands are truthy."
      },
      {
        difficulty: "Starter",
        question: "Which logical operator represents OR in JavaScript?",
        options: ["&&", "||", "|", "??"],
        correctIndex: 1,
        explanation: "|| evaluates to the first truthy operand (or the last operand)."
      },
      {
        difficulty: "Starter",
        question: "Which loop is best for iterating a known number of times with an index?",
        options: ["for (let i = 0; i < n; i++)", "do...while", "switch", "try...catch"],
        correctIndex: 0,
        explanation: "A standard for loop tracks an index counter cleanly."
      },
      {
        difficulty: "Starter",
        question: "Which method removes whitespace from both ends of a string?",
        options: [".strip()", ".trim()", ".clean()", ".cut()"],
        correctIndex: 1,
        explanation: "str.trim() removes leading and trailing whitespace (great for form validation)."
      },

      // --- VERY EASY (17) ---
      {
        difficulty: "Very Easy",
        question: "Which Array method runs a callback for each element without returning a new array?",
        options: ["map()", "forEach()", "filter()", "reduce()"],
        correctIndex: 1,
        explanation: "forEach() executes a side-effect callback per item and returns undefined."
      },
      {
        difficulty: "Very Easy",
        question: "Which Array method returns a NEW array with transformed elements?",
        options: ["forEach()", "map()", "push()", "splice()"],
        correctIndex: 1,
        explanation: "map() transforms each item and returns a new array of the same length."
      },
      {
        difficulty: "Very Easy",
        question: "Which Array method returns a NEW array containing only elements that pass a test?",
        options: ["map()", "filter()", "find()", "every()"],
        correctIndex: 1,
        explanation: "filter() keeps only elements where the callback returns truthy."
      },
      {
        difficulty: "Very Easy",
        question: "Which Array method checks whether an array contains a specific primitive value?",
        options: ["has()", "contains()", "includes()", "exists()"],
        correctIndex: 2,
        explanation: "arr.includes(item) returns true or false."
      },
      {
        difficulty: "Very Easy",
        question: "What does typeof [] return in JavaScript?",
        options: ["'array'", "'object'", "'list'", "'undefined'"],
        correctIndex: 1,
        explanation: "Arrays are objects; use Array.isArray(arr) to check for an array."
      },
      {
        difficulty: "Very Easy",
        question: "Which event fires when a user submits an HTML <form>?",
        options: ["click", "change", "submit", "input"],
        correctIndex: 2,
        explanation: "Listen for 'submit' on the <form> element to validate before submission."
      },
      {
        difficulty: "Very Easy",
        question: "Which method stops a <form> submit event from reloading the page?",
        options: ["event.stop()", "event.preventDefault()", "event.cancel()", "return null"],
        correctIndex: 1,
        explanation: "event.preventDefault() cancels the browser's default form submission."
      },
      {
        difficulty: "Very Easy",
        question: "Which event fires immediately on every keystroke inside an <input>?",
        options: ["blur", "submit", "input", "focus"],
        correctIndex: 2,
        explanation: "The 'input' event fires synchronously whenever the value changes."
      },
      {
        difficulty: "Very Easy",
        question: "Which Web API reads the contents of a user-selected file (e.g., for image preview)?",
        options: ["FileWriter()", "FileReader()", "BlobParser()", "ImageLoader()"],
        correctIndex: 1,
        explanation: "FileReader.readAsDataURL(file) converts an uploaded image into a previewable data URL."
      },
      {
        difficulty: "Very Easy",
        question: "Which method saves a key-value string pair persistently in the browser?",
        options: [
          "session.save(k, v)",
          "localStorage.setItem(k, v)",
          "document.store(k, v)",
          "window.cache(k, v)"
        ],
        correctIndex: 1,
        explanation: "localStorage persists string data across browser reloads."
      },
      {
        difficulty: "Very Easy",
        question: "Which method parses a JSON string back into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.decode()", "Object.fromJSON()"],
        correctIndex: 1,
        explanation: "JSON.parse() converts a valid JSON string into a JS value."
      },
      {
        difficulty: "Very Easy",
        question: "Which method converts a JavaScript object or array into a JSON string?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.encode()", "String(obj)"],
        correctIndex: 1,
        explanation: "JSON.stringify() serializes data for localStorage or network requests."
      },
      {
        difficulty: "Very Easy",
        question: "Which function rounds 4.7 down to the nearest integer (4)?",
        options: ["Math.round(4.7)", "Math.floor(4.7)", "Math.ceil(4.7)", "Math.trunc(4.7)"],
        correctIndex: 1,
        explanation: "Math.floor() always rounds down; Math.round() rounds to nearest (5)."
      },
      {
        difficulty: "Very Easy",
        question: "What range of numbers does Math.random() return?",
        options: ["0 to 100", "0 (inclusive) to 1 (exclusive)", "1 to 10", "-1 to 1"],
        correctIndex: 1,
        explanation: "Math.random() returns a floating-point number in [0, 1)."
      },
      {
        difficulty: "Very Easy",
        question: "Which ternary expression returns 'Pass' if score >= 50 else 'Fail'?",
        options: [
          "score >= 50 ? 'Pass' : 'Fail'",
          "score >= 50 : 'Pass' ? 'Fail'",
          "if score >= 50 then 'Pass' else 'Fail'",
          "score >= 50 ?? 'Pass' : 'Fail'"
        ],
        correctIndex: 0,
        explanation: "condition ? exprIfTrue : exprIfFalse is the ternary conditional operator."
      },
      {
        difficulty: "Very Easy",
        question: "Which method schedules a function to run ONCE after a delay in milliseconds?",
        options: ["setInterval()", "setTimeout()", "requestFrame()", "wait()"],
        correctIndex: 1,
        explanation: "setTimeout(fn, 1000) runs fn once after ~1000ms."
      },
      {
        difficulty: "Very Easy",
        question: "Which method schedules a function to run repeatedly at a fixed interval (e.g., countdown timer)?",
        options: ["setTimeout()", "setInterval()", "repeat()", "loopTimer()"],
        correctIndex: 1,
        explanation: "setInterval(fn, 1000) runs fn every ~1000ms until clearInterval() is called."
      },

      // --- EASY (17) ---
      {
        difficulty: "Easy",
        question: "Which Array method reduces all elements into a single accumulated value (such as total cart cost)?",
        options: ["map()", "filter()", "reduce()", "concat()"],
        correctIndex: 2,
        explanation: "arr.reduce((sum, item) => sum + item.price, 0) computes totals cleanly."
      },
      {
        difficulty: "Easy",
        question: "What does the spread syntax `[...arr1, ...arr2]` do?",
        options: [
          "Mutates arr1 in place",
          "Creates a new shallow array combining elements of arr1 and arr2",
          "Deletes duplicate items",
          "Sorts both arrays"
        ],
        correctIndex: 1,
        explanation: "Spread (...) expands iterable elements into a new array literal."
      },
      {
        difficulty: "Easy",
        question: "What does object destructuring `const { title, score } = state;` do?",
        options: [
          "Deletes title and score from state",
          "Extracts state.title and state.score into local constants",
          "Creates an array",
          "Freezes the state object"
        ],
        correctIndex: 1,
        explanation: "Destructuring unpacks properties from objects or elements from arrays."
      },
      {
        difficulty: "Easy",
        question: "How do you read a custom HTML attribute `data-index='2'` from a button element `btn`?",
        options: ["btn.data.index", "btn.dataset.index", "btn.attributes.index", "btn.getData('index')"],
        correctIndex: 1,
        explanation: "The dataset property exposes all data-* attributes as strings."
      },
      {
        difficulty: "Easy",
        question: "What is the difference between `slice()` and `splice()` on an Array?",
        options: [
          "slice() returns a shallow copy without mutating; splice() mutates the original array",
          "splice() never mutates the array",
          "slice() only works on strings",
          "They are identical"
        ],
        correctIndex: 0,
        explanation: "slice() is non-mutating; splice() adds/removes elements in place."
      },
      {
        difficulty: "Easy",
        question: "Which values are ALL 'falsy' in JavaScript?",
        options: [
          "0, '', null, undefined, NaN, false",
          "[], {}, '0', 'false'",
          "-1, ' ', true",
          "null, [], ''"
        ],
        correctIndex: 0,
        explanation: "Empty arrays [] and empty objects {} are truthy; 0, '', null, undefined, NaN, and false are falsy."
      },
      {
        difficulty: "Easy",
        question: "What does the nullish coalescing operator `a ?? b` return?",
        options: [
          "b whenever a is falsy (including 0 or '')",
          "b ONLY when a is null or undefined",
          "Always a",
          "Boolean true or false"
        ],
        correctIndex: 1,
        explanation: "?? preserves 0 and '' and only falls back on null or undefined."
      },
      {
        difficulty: "Easy",
        question: "What does optional chaining `user?.profile?.email` prevent?",
        options: [
          "Syntax errors",
          "TypeError when an intermediate property is null or undefined",
          "Network timeouts",
          "CSS reflows"
        ],
        correctIndex: 1,
        explanation: "?. short-circuits and evaluates to undefined instead of throwing."
      },
      {
        difficulty: "Easy",
        question: "Which DOM method replaces `parent.innerHTML = ''` cleanly when clearing child elements?",
        options: ["parent.clear()", "parent.replaceChildren()", "parent.empty()", "parent.reset()"],
        correctIndex: 1,
        explanation: "replaceChildren() with no arguments removes all child nodes cleanly."
      },
      {
        difficulty: "Easy",
        question: "Which method checks whether at least ONE element in an array passes a condition?",
        options: ["every()", "some()", "all()", "any()"],
        correctIndex: 1,
        explanation: "some() returns true as soon as one element passes; every() requires all to pass."
      },
      {
        difficulty: "Easy",
        question: "What does `Array.from(document.querySelectorAll('.btn'))` do?",
        options: [
          "Deletes all .btn elements",
          "Converts the NodeList into a true Array so methods like map/filter can be used",
          "Clicks every button",
          "Clones the buttons"
        ],
        correctIndex: 1,
        explanation: "NodeList lacks map/filter/reduce; Array.from() or [...nodeList] converts it to an Array."
      },
      {
        difficulty: "Easy",
        question: "What does `IntersectionObserver` detect efficiently without scroll-event polling?",
        options: [
          "Mouse speed",
          "When an element enters or leaves the viewport (or an ancestor container)",
          "Keyboard shortcuts",
          "Network bandwidth"
        ],
        correctIndex: 1,
        explanation: "IntersectionObserver powers scroll-triggered reveals and lazy loading with minimal main-thread cost."
      },
      {
        difficulty: "Easy",
        question: "Which property on a click event gives the exact child element that was clicked vs the element with the listener?",
        options: [
          "event.target vs event.currentTarget",
          "event.src vs event.owner",
          "event.child vs event.parent",
          "event.origin vs event.host"
        ],
        correctIndex: 0,
        explanation: "event.target is the deepest clicked element; event.currentTarget is the element running the handler."
      },
      {
        difficulty: "Easy",
        question: "What does `event.stopPropagation()` do?",
        options: [
          "Cancels default form submission",
          "Stops the event from bubbling up to parent elements",
          "Deletes the event listener",
          "Reloads the page"
        ],
        correctIndex: 1,
        explanation: "stopPropagation() halts bubbling/capturing further along the DOM tree."
      },
      {
        difficulty: "Easy",
        question: "What is `NaN === NaN` in JavaScript?",
        options: ["true", "false", "undefined", "Throws TypeError"],
        correctIndex: 1,
        explanation: "By IEEE-754 spec, NaN is not equal to itself; use Number.isNaN(val) to check."
      },
      {
        difficulty: "Easy",
        question: "What does `arr.sort((a, b) => a - b)` do that plain `arr.sort()` does NOT?",
        options: [
          "Sorts numbers numerically instead of lexicographically (alphabetically as strings)",
          "Sorts in descending order",
          "Removes duplicates",
          "Creates a new array without mutating"
        ],
        correctIndex: 0,
        explanation: "Without a comparator, [10, 2].sort() becomes [10, 2] because '10' < '2' as strings."
      },
      {
        difficulty: "Easy",
        question: "Which Web API creates an in-memory object URL for a Blob/File without base64 overhead?",
        options: ["URL.createObjectURL(file)", "FileReader.toURL(file)", "window.blobURL(file)", "Blob.url(file)"],
        correctIndex: 0,
        explanation: "URL.createObjectURL() is fast for previews (remember to call URL.revokeObjectURL() when done)."
      },

      // --- AVERAGE (16) ---
      {
        difficulty: "Average",
        question: "What is 'event delegation' in DOM programming?",
        options: [
          "Attaching one listener on a parent container and using event.target.closest() to handle clicks on dynamic children",
          "Attaching a separate listener to every single list item",
          "Moving all events to window.onload",
          "Using inline onclick attributes"
        ],
        correctIndex: 0,
        explanation: "Event delegation reduces memory usage and automatically works for dynamically added DOM nodes."
      },
      {
        difficulty: "Average",
        question: "Why does `const user = { name: 'A' }; user.name = 'B';` succeed without error?",
        options: [
          "const only prevents reassigning the variable binding, not mutating properties inside the object",
          "Objects ignore const in strict mode",
          "It silently fails",
          "user.name is actually unchanged"
        ],
        correctIndex: 0,
        explanation: "const locks the reference, not object mutability (use Object.freeze() for shallow immutability)."
      },
      {
        difficulty: "Average",
        question: "What is a 'closure' in JavaScript?",
        options: [
          "Closing a browser tab via JS",
          "A function bundled with references to its surrounding lexical scope even after the outer function returns",
          "A try/catch/finally block",
          "An immediately invoked script tag"
        ],
        correctIndex: 1,
        explanation: "Closures allow inner functions to remember and access outer variables."
      },
      {
        difficulty: "Average",
        question: "Why does `void el.offsetWidth;` before re-adding a CSS animation class restart the animation?",
        options: [
          "It clears localStorage",
          "Reading offsetWidth forces a synchronous reflow so the browser sees the class removal before re-adding it",
          "It pauses setTimeout",
          "It resets all CSS variables"
        ],
        correctIndex: 1,
        explanation: "Forcing reflow ensures the browser doesn't batch remove+add into a no-op."
      },
      {
        difficulty: "Average",
        question: "What does `{ passive: true }` in `window.addEventListener('scroll', fn, { passive: true })` tell the browser?",
        options: [
          "The listener will only run once",
          "The listener will never call preventDefault(), allowing smooth scrolling without waiting for JS",
          "The listener runs in a Web Worker",
          "The listener is disabled on mobile"
        ],
        correctIndex: 1,
        explanation: "Passive scroll/touch listeners eliminate scroll jank."
      },
      {
        difficulty: "Average",
        question: "What does `fetch(url)` return?",
        options: [
          "The parsed JSON directly",
          "A Promise that resolves to a Response object",
          "An XMLHttpRequest string",
          "A boolean status"
        ],
        correctIndex: 1,
        explanation: "fetch() returns a Promise<Response>; you then call response.json() or response.text()."
      },
      {
        difficulty: "Average",
        question: "When does a `fetch()` Promise reject?",
        options: [
          "On HTTP 404 or 500 responses",
          "Only on network failure or aborted requests (HTTP 404/500 still resolve with response.ok === false)",
          "Whenever the response is empty",
          "On any CORS header"
        ],
        correctIndex: 1,
        explanation: "Always check `if (!response.ok) throw new Error(...)` after awaiting fetch()."
      },
      {
        difficulty: "Average",
        question: "What is the purpose of `async` and `await` in JavaScript?",
        options: [
          "They create multi-threaded OS processes",
          "They provide cleaner synchronous-looking syntax over Promises",
          "They block the UI thread until data arrives",
          "They replace event listeners"
        ],
        correctIndex: 1,
        explanation: "async/await suspends the async function without blocking the main event loop."
      },
      {
        difficulty: "Average",
        question: "What is 'debouncing' an input event handler?",
        options: [
          "Running the handler on every pixel scrolled",
          "Delaying execution until a pause of N milliseconds after the last event",
          "Running the handler twice",
          "Canceling all future events"
        ],
        correctIndex: 1,
        explanation: "Debouncing avoids firing expensive search/validation work on every single keystroke."
      },
      {
        difficulty: "Average",
        question: "How does 'throttling' differ from 'debouncing'?",
        options: [
          "Throttling guarantees execution at most once every N ms during continuous events; debouncing waits until events stop",
          "Throttling only runs once ever",
          "Debouncing runs on every frame",
          "They are identical"
        ],
        correctIndex: 0,
        explanation: "Throttling is ideal for scroll/resize; debouncing is ideal for search-as-you-type."
      },
      {
        difficulty: "Average",
        question: "What does `DocumentFragment` help optimize when inserting 100 list items?",
        options: [
          "It batches DOM insertions in memory so only one live DOM append occurs",
          "It compresses HTML strings",
          "It saves items to localStorage",
          "It runs CSS animations"
        ],
        correctIndex: 0,
        explanation: "Building nodes in a DocumentFragment (or appending once) minimizes DOM mutations."
      },
      {
        difficulty: "Average",
        question: "What is the difference between `localStorage` and `sessionStorage`?",
        options: [
          "localStorage persists after closing the browser; sessionStorage clears when the tab/session closes",
          "sessionStorage is shared across all browser tabs",
          "localStorage stores JavaScript functions",
          "sessionStorage has unlimited capacity"
        ],
        correctIndex: 0,
        explanation: "Both share the same API, differing in lifetime and tab scope."
      },
      {
        difficulty: "Average",
        question: "What does `Object.keys(obj)` return?",
        options: [
          "An array of the object's own enumerable property names (strings)",
          "An array of values",
          "The prototype chain",
          "A JSON string"
        ],
        correctIndex: 0,
        explanation: "Object.keys(), Object.values(), and Object.entries() convert objects into iterable arrays."
      },
      {
        difficulty: "Average",
        question: "What does `new Set(arr)` accomplish in one line when combined with spread `[...new Set(arr)]`?",
        options: [
          "Sorts the array",
          "Removes duplicate primitive values from the array",
          "Reverses the array",
          "Flattens nested arrays"
        ],
        correctIndex: 1,
        explanation: "A Set only stores unique values."
      },
      {
        difficulty: "Average",
        question: "What does `requestAnimationFrame(callback)` do?",
        options: [
          "Runs callback on a fixed 10ms timer",
          "Schedules callback right before the browser's next visual repaint (~60/120Hz)",
          "Pauses CSS transitions",
          "Fetches an animated GIF"
        ],
        correctIndex: 1,
        explanation: "requestAnimationFrame syncs JS visual updates with the display refresh rate."
      },
      {
        difficulty: "Average",
        question: "In strict mode ('use strict'), what happens if you assign to an undeclared variable `x = 10;`?",
        options: [
          "It creates a global window.x",
          "It throws a ReferenceError",
          "It evaluates to undefined",
          "It logs a warning only"
        ],
        correctIndex: 1,
        explanation: "Strict mode catches accidental global variable leaks by throwing a ReferenceError."
      },

      // --- HARD (16) ---
      {
        difficulty: "Hard",
        question: "In the JavaScript Event Loop, which runs FIRST after the call stack clears: a Promise `.then()` microtask or a `setTimeout(fn, 0)` macrotask?",
        options: [
          "setTimeout(fn, 0)",
          "Promise .then() microtask",
          "Whichever was registered first",
          "They run in parallel"
        ],
        correctIndex: 1,
        explanation: "All microtasks (Promises, queueMicrotask) drain completely before the next macrotask (setTimeout) runs."
      },
      {
        difficulty: "Hard",
        question: "What is the Temporal Dead Zone (TDZ) in JavaScript?",
        options: [
          "Time spent waiting for fetch()",
          "The region from the start of a block until a let/const declaration is reached, where accessing it throws ReferenceError",
          "A garbage collection pause",
          "An expired setTimeout"
        ],
        correctIndex: 1,
        explanation: "let and const are hoisted but uninitialized until their declaration line, creating the TDZ."
      },
      {
        difficulty: "Hard",
        question: "How does `this` behave inside an arrow function compared to a regular function?",
        options: [
          "Arrow functions bind `this` to the clicked DOM element",
          "Arrow functions have no own `this`; they lexically inherit `this` from the enclosing scope",
          "Arrow functions always set `this` to null",
          "There is no difference"
        ],
        correctIndex: 1,
        explanation: "Because arrow functions inherit `this` lexically, `.bind()` cannot rebind them."
      },
      {
        difficulty: "Hard",
        question: "What is a 'shallow copy' pitfall when using `{ ...obj }` on nested objects?",
        options: [
          "Top-level primitives fail to copy",
          "Nested objects/arrays still share the same memory references with the original",
          "Functions are converted to strings",
          "It throws on arrays"
        ],
        correctIndex: 1,
        explanation: "Use structuredClone(obj) for a native deep clone of data objects."
      },
      {
        difficulty: "Hard",
        question: "What does `Promise.allSettled(promises)` return compared to `Promise.all(promises)`?",
        options: [
          "allSettled rejects on the first error",
          "allSettled waits for all promises and returns an array of { status: 'fulfilled' | 'rejected', ... } objects",
          "allSettled only runs the fastest promise",
          "They are identical"
        ],
        correctIndex: 1,
        explanation: "Promise.allSettled never short-circuits on a single rejection."
      },
      {
        difficulty: "Hard",
        question: "How do you cancel an in-flight `fetch()` request cleanly in modern JavaScript?",
        options: [
          "fetch.cancel()",
          "Pass an AbortController's signal to fetch(url, { signal }) and call controller.abort()",
          "Set timeout = 0",
          "Return false from .then()"
        ],
        correctIndex: 1,
        explanation: "AbortController lets you abort stale requests (e.g., when a user types a new query)."
      },
      {
        difficulty: "Hard",
        question: "Why does `NodeList` from `querySelectorAll` differ from `HTMLCollection` returned by `getElementsByClassName`?",
        options: [
          "querySelectorAll returns a static snapshot; getElementsByClassName returns a live collection that mutates as the DOM changes",
          "HTMLCollection supports .forEach() natively in all specs",
          "NodeList is always live",
          "There is no difference"
        ],
        correctIndex: 0,
        explanation: "Live HTMLCollections can cause infinite loops if you append matching elements while iterating by length."
      },
      {
        difficulty: "Hard",
        question: "What is a memory leak risk when removing DOM elements that still have external references or uncleaned `window` listeners?",
        options: [
          "Detached DOM trees remain retained in heap memory and cannot be garbage-collected",
          "CSS files reload",
          "localStorage is wiped",
          "The browser switches to quirks mode"
        ],
        correctIndex: 0,
        explanation: "Detached nodes referenced by closures or global listeners stay alive; remove listeners or use WeakMap/AbortController."
      },
      {
        difficulty: "Hard",
        question: "What does `WeakMap` offer over a regular `Map` when associating metadata with DOM elements?",
        options: [
          "WeakMap keys are held weakly, allowing garbage collection once the DOM element is removed",
          "WeakMap can be serialized directly with JSON.stringify",
          "WeakMap has a .length property",
          "WeakMap accepts primitive string keys"
        ],
        correctIndex: 0,
        explanation: "WeakMap prevents memory leaks when caching data keyed by object/DOM references."
      },
      {
        difficulty: "Hard",
        question: "What does `Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(12500)` provide?",
        options: [
          "Manual regex formatting",
          "Locale-aware currency formatting (₹12,500.00) built natively into the browser",
          "A network currency converter",
          "Rounded integer division"
        ],
        correctIndex: 1,
        explanation: "The Intl API handles dates, numbers, and currencies cleanly without third-party libraries."
      },
      {
        difficulty: "Hard",
        question: "What happens if an `async` function throws an error without a `try/catch` inside it?",
        options: [
          "It crashes the entire browser tab",
          "It returns a rejected Promise with that error",
          "It returns undefined silently",
          "It retries 3 times"
        ],
        correctIndex: 1,
        explanation: "Every async function wraps its return/throw in a Promise."
      },
      {
        difficulty: "Hard",
        question: "Why should `localStorage.getItem()` / `JSON.parse()` calls be wrapped in `try/catch` in production?",
        options: [
          "localStorage is asynchronous",
          "Corrupted JSON or disabled storage in private/sandboxed contexts can throw exceptions",
          "JSON.parse only accepts arrays",
          "localStorage expires every 5 minutes"
        ],
        correctIndex: 1,
        explanation: "Defensive try/catch prevents corrupted client storage from breaking app startup."
      },
      {
        difficulty: "Hard",
        question: "In `el.addEventListener('click', fn, { once: true })`, what does `{ once: true }` do?",
        options: [
          "Runs fn only on double-click",
          "Automatically removes the listener after it fires one time",
          "Prevents other elements from being clicked",
          "Delays execution by 1 second"
        ],
        correctIndex: 1,
        explanation: "{ once: true } avoids manual removeEventListener() for one-shot interactions."
      },
      {
        difficulty: "Hard",
        question: "What is 'layout thrashing' in DOM JavaScript?",
        options: [
          "Using CSS Grid inside Flexbox",
          "Interleaving DOM style writes and layout reads (like offsetHeight) inside a loop, forcing repeated synchronous reflows",
          "Animating opacity with CSS",
          "Loading external fonts"
        ],
        correctIndex: 1,
        explanation: "Batch all DOM reads first, then perform DOM writes (or use requestAnimationFrame)."
      },
      {
        difficulty: "Hard",
        question: "What does `crypto.randomUUID()` generate in modern secure browser contexts?",
        options: [
          "A predictable sequential integer",
          "A cryptographically strong v4 UUID string",
          "An MD5 hash of the URL",
          "A JWT token"
        ],
        correctIndex: 1,
        explanation: "crypto.randomUUID() produces collision-resistant IDs natively without libraries."
      },
      {
        difficulty: "Hard",
        question: "Why does `0.1 + 0.2 === 0.3` evaluate to `false` in JavaScript?",
        options: [
          "JavaScript uses 64-bit IEEE-754 binary floating-point numbers where 0.1 and 0.2 cannot be represented exactly",
          "The === operator ignores decimals",
          "0.3 is treated as a string",
          "It is a browser bug"
        ],
        correctIndex: 0,
        explanation: "Use integer cents for currency math or compare within Number.EPSILON."
      },
      // --- EXTRA 50 QUESTIONS FOR JAVASCRIPT (150 TOTAL) ---
      { difficulty: "Primer", question: "Which operator returns the remainder of integer division (e.g., 7 % 2 === 1)?", options: ["/", "%", "//", "**"], correctIndex: 1, explanation: "% is the modulo/remainder operator." },
      { difficulty: "Primer", question: "Which operator raises a number to a power (e.g., 2 ** 3 === 8)?", options: ["^", "**", "pow", "*"], correctIndex: 1, explanation: "** is the exponentiation operator." },
      { difficulty: "Primer", question: "Which value represents the intentional absence of any object value?", options: ["0", "null", "false", "NaN"], correctIndex: 1, explanation: "null is an explicit assignment representing 'no value'." },
      { difficulty: "Primer", question: "What value does a declared `let x;` variable hold before any assignment?", options: ["null", "undefined", "0", "''"], correctIndex: 1, explanation: "Uninitialized variables default to undefined." },
      { difficulty: "Primer", question: "Which keyword exits a loop immediately?", options: ["continue", "break", "return", "stop"], correctIndex: 1, explanation: "break terminates the enclosing loop." },
      { difficulty: "Primer", question: "Which keyword skips the rest of the current loop iteration and jumps to the next one?", options: ["break", "continue", "skip", "next"], correctIndex: 1, explanation: "continue advances to the next iteration of the loop." },
      { difficulty: "Primer", question: "How do you convert a string 'hello' to uppercase in JavaScript?", options: ["'hello'.upper()", "'hello'.toUpperCase()", "uppercase('hello')", "'hello'.toCaps()"], correctIndex: 1, explanation: "toUpperCase() returns a new uppercase string." },
      { difficulty: "Primer", question: "Which operator negates a boolean value (!true === false)?", options: ["~", "!", "not", "!="], correctIndex: 1, explanation: "! is the logical NOT operator." },
      { difficulty: "Starter", question: "Which Array method removes the FIRST element from an array?", options: ["pop()", "shift()", "unshift()", "slice()"], correctIndex: 1, explanation: "shift() removes and returns the first element." },
      { difficulty: "Starter", question: "Which Array method adds an element to the BEGINNING of an array?", options: ["push()", "unshift()", "prepend()", "shift()"], correctIndex: 1, explanation: "unshift() inserts at index 0." },
      { difficulty: "Starter", question: "Which Array method joins all elements into a single string with a separator?", options: ["concat()", "join(', ')", "split()", "merge()"], correctIndex: 1, explanation: "arr.join(', ') produces a comma-separated string." },
      { difficulty: "Starter", question: "Which String method splits 'a,b,c' into ['a', 'b', 'c']?", options: ["join(',')", "split(',')", "slice(',')", "explode(',')"], correctIndex: 1, explanation: "str.split(',') divides a string into an array of substrings." },
      { difficulty: "Starter", question: "Which String method checks if a string starts with 'https://'?", options: ["beginsWith()", "startsWith()", "hasPrefix()", "indexOf()"], correctIndex: 1, explanation: "str.startsWith('https://') returns a boolean." },
      { difficulty: "Starter", question: "Which Math method returns the largest number from a list of arguments?", options: ["Math.top()", "Math.max()", "Math.high()", "Math.ceil()"], correctIndex: 1, explanation: "Math.max(10, 25, 4) returns 25." },
      { difficulty: "Starter", question: "Which method removes a specific child element directly in modern DOM?", options: ["el.delete()", "el.remove()", "el.destroy()", "el.detach()"], correctIndex: 1, explanation: "el.remove() detaches the element from its parent node." },
      { difficulty: "Starter", question: "Which method clears an active setInterval(id) timer?", options: ["stopInterval(id)", "clearInterval(id)", "cancelTimer(id)", "resetInterval(id)"], correctIndex: 1, explanation: "clearInterval(timerId) stops a repeating interval." },
      { difficulty: "Very Easy", question: "Which `switch` keyword handles any case that does not match earlier `case` clauses?", options: ["else", "default", "fallback", "otherwise"], correctIndex: 1, explanation: "default runs when none of the case labels match." },
      { difficulty: "Very Easy", question: "Which loop iterates directly over the VALUES of an array (`for (const item of arr)`)?", options: ["for...in", "for...of", "for...each", "while...in"], correctIndex: 1, explanation: "for...of iterates over iterable values; for...in iterates over object property keys." },
      { difficulty: "Very Easy", question: "Which method navigates the browser to another page URL (e.g., confirmation.html)?", options: ["window.location.href = 'confirmation.html'", "document.redirect('confirmation.html')", "window.openTab()", "history.push()"], correctIndex: 0, explanation: "Setting window.location.href redirects the current tab." },
      { difficulty: "Very Easy", question: "Which property returns the number of keys/entries in a `Map` or `Set`?", options: [".length", ".size", ".count", ".total"], correctIndex: 1, explanation: "Map and Set use .size rather than .length." },
      { difficulty: "Very Easy", question: "Which RegExp method returns true/false when testing if an email string matches a pattern?", options: ["regex.match(str)", "regex.test(str)", "regex.check(str)", "regex.validate(str)"], correctIndex: 1, explanation: "pattern.test(email) returns a boolean." },
      { difficulty: "Very Easy", question: "Which property on `<input type='checkbox'>` tells you whether it is checked?", options: ["cb.value", "cb.checked", "cb.selected", "cb.active"], correctIndex: 1, explanation: "checkbox.checked is a boolean." },
      { difficulty: "Very Easy", question: "Which method reads the currently selected `<option>` value from a `<select>` element?", options: ["select.selected", "select.value", "select.textContent", "select.index"], correctIndex: 1, explanation: "select.value returns the value attribute of the chosen <option>." },
      { difficulty: "Very Easy", question: "Which DOM method scrolls a specific element smoothly into view?", options: ["el.scrollTo()", "el.scrollIntoView({ behavior: 'smooth' })", "window.focus(el)", "el.bringToTop()"], correctIndex: 1, explanation: "scrollIntoView({ behavior: 'smooth' }) smoothly scrolls the viewport to the element." },
      { difficulty: "Easy", question: "What does `Array.isArray(x)` solve that `typeof x` cannot?", options: ["Checking if x is null", "Distinguishing true Arrays from plain Objects (since typeof [] === 'object')", "Checking if x is a number", "Measuring array length"], correctIndex: 1, explanation: "Array.isArray() reliably returns true only for arrays." },
      { difficulty: "Easy", question: "What does `el.closest('.card')` do?", options: ["Finds the first child .card", "Traverses up the DOM tree from el to find the nearest ancestor (or self) matching '.card'", "Finds the sibling .card", "Counts .card elements"], correctIndex: 1, explanation: "closest() is essential for event delegation when clicking icons inside buttons/cards." },
      { difficulty: "Easy", question: "What does `Number(val).toFixed(2)` return?", options: ["A number rounded to 2 decimals", "A string formatted with exactly 2 decimal places (e.g., '19.50')", "An integer", "A boolean"], correctIndex: 1, explanation: "toFixed(2) returns a formatted string, great for currency displays." },
      { difficulty: "Easy", question: "What does `event.key` contain inside a `keydown` listener?", options: ["Always a numeric ASCII code", "The string name of the pressed key (e.g., 'Enter', 'Escape', 'ArrowRight')", "The mouse button", "The element ID"], correctIndex: 1, explanation: "event.key gives human-readable key names across keyboard layouts." },
      { difficulty: "Easy", question: "What does `Object.entries(obj)` return?", options: ["Only keys", "An array of [key, value] pairs", "Only values", "A Set"], correctIndex: 1, explanation: "Object.entries() makes objects easy to loop over with for (const [k, v] of Object.entries(obj))." },
      { difficulty: "Easy", question: "What does `arr.findIndex(fn)` return if NO element matches?", options: ["null", "undefined", "-1", "0"], correctIndex: 2, explanation: "findIndex() returns -1 when no element satisfies the predicate." },
      { difficulty: "Easy", question: "Which method removes a specific key from `localStorage`?", options: ["localStorage.delete(key)", "localStorage.removeItem(key)", "localStorage.pop(key)", "localStorage.unset(key)"], correctIndex: 1, explanation: "removeItem(key) deletes a single entry; clear() wipes all entries." },
      { difficulty: "Easy", question: "What does `new Date().toISOString()` return?", options: ["Local time in 12-hour format", "A standardized UTC timestamp string like '2026-12-04T17:20:00.000Z'", "Unix seconds", "Month name"], correctIndex: 1, explanation: "ISO-8601 strings are ideal for storing and sorting timestamps across timezones." },
      { difficulty: "Average", question: "What does `URLSearchParams(window.location.search)` allow you to do?", options: ["Encrypt URLs", "Easily read and build query string parameters like ?track=css3&tier=Hard", "Change the domain name", "Reload CSS"], correctIndex: 1, explanation: "URLSearchParams parses ?key=value pairs cleanly without manual string splitting." },
      { difficulty: "Average", question: "What is 'hoisting' in JavaScript?", options: ["Moving CSS to the top of HTML", "Function declarations and var declarations being registered in memory during the compilation phase before code runs", "Lifting state in React", "Sorting arrays"], correctIndex: 1, explanation: "Function declarations can be called before their line; var hoists as undefined; let/const enter the TDZ." },
      { difficulty: "Average", question: "What is the difference between `call()`, `apply()`, and `bind()`?", options: ["call/apply invoke the function immediately with a chosen `this` (apply takes args as an array); bind returns a new function with `this` permanently bound", "bind invokes immediately", "call only works on arrow functions", "They are identical"], correctIndex: 0, explanation: "Mnemonic: A for Array (apply), C for Comma-separated (call), B for Bound function (bind)." },
      { difficulty: "Average", question: "What does `Promise.race(promises)` resolve/reject with?", options: ["The last promise to finish", "The first promise in the iterable to settle (either fulfill or reject)", "All promises combined", "Only rejected promises"], correctIndex: 1, explanation: "Promise.race() is often used to implement request timeouts." },
      { difficulty: "Average", question: "Why should you use `textContent` or `createElement` when rendering user-submitted comments/feedback?", options: ["Faster CSS", "Prevents XSS attacks by ensuring user strings are never interpreted as executable HTML", "Saves 10 bytes", "Required by localStorage"], correctIndex: 1, explanation: "Never pass untrusted user input directly to innerHTML." },
      { difficulty: "Average", question: "What does `arr.flat(Infinity)` do on deeply nested arrays like `[1, [2, [3, [4]]]]`?", options: ["Throws an error", "Flattens all nested levels into a single 1D array [1, 2, 3, 4]", "Removes numbers", "Reverses the array"], correctIndex: 1, explanation: "flat(depth) flattens nested arrays up to the specified depth." },
      { difficulty: "Average", question: "What does `Object.assign({}, a, b)` or `{ ...a, ...b }` do if both `a` and `b` have a `score` property?", options: ["Sums both scores", "The later object (`b`) overwrites `a`'s `score` property", "Throws TypeError", "Keeps `a.score`"], correctIndex: 1, explanation: "Later properties override earlier ones in shallow object merges." },
      { difficulty: "Average", question: "What does `document.readyState` tell you?", options: ["Whether Wi-Fi is online", "The loading stage of the document ('loading', 'interactive', or 'complete')", "CSS animation state", "Number of scripts"], correctIndex: 1, explanation: "Checking readyState avoids missing DOMContentLoaded if a script loads late." },
      { difficulty: "Average", question: "What is a 'pure function' in JavaScript?", options: ["A function with no parameters", "A function that always returns the same output for the same inputs and produces no external side effects", "An async function", "A function using var"], correctIndex: 1, explanation: "Pure functions are predictable, easy to test, and easy to cache." },
      { difficulty: "Hard", question: "What happens when `MutationObserver` is attached to a DOM container?", options: ["It polls every 16ms", "It asynchronously notifies a callback whenever child nodes or attributes inside the observed subtree change", "It blocks CSS transitions", "It prevents DOM edits"], correctIndex: 1, explanation: "MutationObserver efficiently watches DOM mutations in batches." },
      { difficulty: "Hard", question: "What does `ResizeObserver` solve compared to `window.addEventListener('resize')`?", options: ["window resize only fires for the viewport; ResizeObserver fires whenever a specific element's box dimensions change (e.g., sidebar collapse)", "ResizeObserver only works on <img>", "window.resize is deprecated", "They are identical"], correctIndex: 0, explanation: "ResizeObserver is ideal for responsive charts and canvas components." },
      { difficulty: "Hard", question: "Why can `JSON.parse(JSON.stringify(obj))` fail as a deep-clone technique?", options: ["It silently drops undefined, functions, Symbols, converts Dates to strings, and throws on circular references", "It only clones arrays", "It mutates the original object", "It is asynchronous"], correctIndex: 0, explanation: "structuredClone(obj) handles Dates, Maps, Sets, and circular references cleanly." },
      { difficulty: "Hard", question: "What is the purpose of `queueMicrotask(fn)`?", options: ["Runs fn on the next animation frame", "Schedules fn to run in the microtask queue right after the current synchronous call stack empties, before rendering or macrotasks", "Runs fn in a background thread", "Delays fn by 100ms"], correctIndex: 1, explanation: "queueMicrotask() gives direct access to the same microtask queue used by Promises." },
      { difficulty: "Hard", question: "How do ES Modules (`<script type='module'>`) differ from classic `<script>` tags?", options: ["Modules are deferred by default, run in strict mode, have their own module scope (no global pollution), and support import/export", "Modules block HTML parsing", "Modules cannot use DOM APIs", "Modules run twice"], correctIndex: 0, explanation: "ES Modules provide native dependency management and clean lexical isolation." },
      { difficulty: "Hard", question: "What is 'currying' in JavaScript?", options: ["Converting a function of N arguments into a chain of N unary functions: f(a)(b)(c)", "Sorting strings", "Compressing JSON", "Binding this to window"], correctIndex: 0, explanation: "Currying enables partial application and reusable specialized helper functions." },
      { difficulty: "Hard", question: "What does `Proxy` allow in JavaScript?", options: ["Bypassing CORS", "Intercepting and customizing fundamental operations (get, set, has, deleteProperty) on an object", "Creating WebSockets", "Compiling TypeScript"], correctIndex: 1, explanation: "Proxy powers reactive state systems in modern frameworks." },
      { difficulty: "Hard", question: "Why does `setInterval(fn, 1000)` sometimes drift over several minutes?", options: ["Browser tab throttling in background tabs and synchronous task execution delay timer callbacks", "JavaScript math is inaccurate", "Date.now() stops", "setInterval only runs 10 times"], correctIndex: 0, explanation: "For accurate countdowns, compute remaining time from `endTime - Date.now()` rather than decrementing a counter blindly." },
      { difficulty: "Hard", question: "What does `navigator.clipboard.writeText(text)` return?", options: ["Boolean true", "A Promise that resolves when the text is copied to the system clipboard (requires secure context / user gesture)", "The copied string", "Undefined"], correctIndex: 1, explanation: "The Async Clipboard API replaces legacy document.execCommand('copy')." }
    ]
  },
  {
    id: "git-web",
    code: "TRACK 04",
    title: "Git, GitHub & Web",
    description: "Version control, GitHub workflows, HTTP, DNS, DevTools, and web performance.",
    questions: [
      // --- PRIMER (17) ---
      {
        difficulty: "Primer",
        question: "What is Git primarily used for?",
        options: [
          "Designing CSS animations",
          "Distributed version control to track code changes over time",
          "Hosting SQL databases",
          "Compiling HTML to PDF"
        ],
        correctIndex: 1,
        explanation: "Git tracks file history, branches, and collaboration across developers."
      },
      {
        difficulty: "Primer",
        question: "Which command initializes a new empty Git repository in the current folder?",
        options: ["git start", "git new", "git init", "git create"],
        correctIndex: 2,
        explanation: "git init creates the hidden .git directory to start tracking."
      },
      {
        difficulty: "Primer",
        question: "Which command checks which files are modified, staged, or untracked?",
        options: ["git check", "git status", "git info", "git state"],
        correctIndex: 1,
        explanation: "git status shows the current state of the working tree and staging area."
      },
      {
        difficulty: "Primer",
        question: "Which command stages a file (e.g., index.html) for the next commit?",
        options: ["git stage", "git add index.html", "git push index.html", "git save index.html"],
        correctIndex: 1,
        explanation: "git add moves changes into the staging area (index)."
      },
      {
        difficulty: "Primer",
        question: "Which command records staged changes permanently into Git history with a message?",
        options: [
          "git save -m 'msg'",
          "git commit -m 'msg'",
          "git record -m 'msg'",
          "git push -m 'msg'"
        ],
        correctIndex: 1,
        explanation: "git commit creates a snapshot commit in the repository history."
      },
      {
        difficulty: "Primer",
        question: "What is GitHub?",
        options: [
          "A JavaScript framework",
          "A cloud hosting platform for Git repositories and collaboration",
          "A CSS preprocessor",
          "A browser engine"
        ],
        correctIndex: 1,
        explanation: "GitHub hosts remote Git repositories with Pull Requests, Issues, and Pages."
      },
      {
        difficulty: "Primer",
        question: "Which command uploads local commits to a remote GitHub repository?",
        options: ["git upload", "git send", "git push", "git export"],
        correctIndex: 2,
        explanation: "git push transfers local branch commits to the remote repository."
      },
      {
        difficulty: "Primer",
        question: "Which command downloads a copy of a remote GitHub repository to your computer?",
        options: ["git copy", "git clone", "git download", "git fork"],
        correctIndex: 1,
        explanation: "git clone creates a local repository linked to the remote origin."
      },
      {
        difficulty: "Primer",
        question: "What does URL stand for?",
        options: [
          "Universal Resource Link",
          "Uniform Resource Locator",
          "Unified Reference Language",
          "User Request Layer"
        ],
        correctIndex: 1,
        explanation: "URL stands for Uniform Resource Locator."
      },
      {
        difficulty: "Primer",
        question: "What does HTTP stand for?",
        options: [
          "HyperText Transfer Protocol",
          "High Transmission Text Process",
          "Hyperlink Transport Program",
          "Host Transfer Protocol"
        ],
        correctIndex: 0,
        explanation: "HTTP is the application protocol used for transferring web resources."
      },
      {
        difficulty: "Primer",
        question: "Which protocol adds TLS/SSL encryption to HTTP?",
        options: ["FTP", "HTTPS", "SMTP", "Telnet"],
        correctIndex: 1,
        explanation: "HTTPS encrypts data in transit between browser and server."
      },
      {
        difficulty: "Primer",
        question: "What does HTTP status code 200 mean?",
        options: ["Not Found", "OK (Success)", "Server Error", "Redirect"],
        correctIndex: 1,
        explanation: "200 OK indicates the request succeeded."
      },
      {
        difficulty: "Primer",
        question: "What does HTTP status code 404 mean?",
        options: ["Unauthorized", "Not Found", "Created", "Bad Gateway"],
        correctIndex: 1,
        explanation: "404 Not Found means the requested resource does not exist on the server."
      },
      {
        difficulty: "Primer",
        question: "Which default filename does a web server look for as the home page of a folder?",
        options: ["home.html", "main.html", "index.html", "start.html"],
        correctIndex: 2,
        explanation: "index.html is the standard directory index file."
      },
      {
        difficulty: "Primer",
        question: "Which keyboard shortcut commonly opens Browser DevTools (or Inspect) on Windows?",
        options: ["F1", "F12", "Ctrl+S", "Alt+F4"],
        correctIndex: 1,
        explanation: "F12 (or Ctrl+Shift+I) opens Chrome/Edge/Firefox DevTools."
      },
      {
        difficulty: "Primer",
        question: "Which file lists patterns of files/folders that Git should NOT track?",
        options: [".gitskip", ".gitignore", ".gitexclude", ".no-git"],
        correctIndex: 1,
        explanation: ".gitignore prevents logs, node_modules, and secrets from being committed."
      },
      {
        difficulty: "Primer",
        question: "What does DNS stand for?",
        options: [
          "Data Name Server",
          "Domain Name System",
          "Digital Network Service",
          "Dynamic Node System"
        ],
        correctIndex: 1,
        explanation: "DNS translates domain names (like example.com) into IP addresses."
      },

      // --- STARTER (17) ---
      {
        difficulty: "Starter",
        question: "Which command stages ALL modified and untracked files in the current directory?",
        options: ["git add .", "git add *", "git stage all", "git commit ."],
        correctIndex: 0,
        explanation: "git add . stages all changes in the current directory and subdirectories."
      },
      {
        difficulty: "Starter",
        question: "Which command shows the chronological commit history of the repository?",
        options: ["git history", "git log", "git commits", "git list"],
        correctIndex: 1,
        explanation: "git log displays commit hashes, authors, dates, and messages."
      },
      {
        difficulty: "Starter",
        question: "Which command links a local Git repo to a GitHub remote named 'origin'?",
        options: [
          "git remote link origin <url>",
          "git remote add origin <url>",
          "git origin set <url>",
          "git push origin <url>"
        ],
        correctIndex: 1,
        explanation: "git remote add origin <url> registers the remote repository URL."
      },
      {
        difficulty: "Starter",
        question: "Which command downloads new commits from GitHub and merges them into your current branch?",
        options: ["git push", "git pull", "git clone", "git init"],
        correctIndex: 1,
        explanation: "git pull fetches and merges remote updates."
      },
      {
        difficulty: "Starter",
        question: "Which command lists all local branches in your repository?",
        options: ["git branch", "git list-branches", "git show-branch", "git status -b"],
        correctIndex: 0,
        explanation: "git branch lists local branches and highlights the active one with *."
      },
      {
        difficulty: "Starter",
        question: "Which command creates and immediately switches to a new branch called 'feature-ui'?",
        options: [
          "git branch feature-ui",
          "git checkout -b feature-ui",
          "git switch-new feature-ui",
          "git create feature-ui"
        ],
        correctIndex: 1,
        explanation: "git checkout -b <name> (or git switch -c <name>) creates and switches to the branch."
      },
      {
        difficulty: "Starter",
        question: "Which command combines changes from another branch into your current branch?",
        options: ["git join", "git merge", "git combine", "git attach"],
        correctIndex: 1,
        explanation: "git merge <branch> integrates another branch's history into the active branch."
      },
      {
        difficulty: "Starter",
        question: "Which command shows line-by-line unstaged changes in your working files?",
        options: ["git changes", "git diff", "git compare", "git show-diff"],
        correctIndex: 1,
        explanation: "git diff displays exact line additions and deletions."
      },
      {
        difficulty: "Starter",
        question: "What is a 'Pull Request' (PR) on GitHub?",
        options: [
          "A request to delete a repository",
          "A proposal to review and merge changes from one branch/fork into another",
          "A command to download zip files",
          "A type of SSH key"
        ],
        correctIndex: 1,
        explanation: "Pull Requests enable code review and discussion before merging."
      },
      {
        difficulty: "Starter",
        question: "What does 'Forking' a repository on GitHub do?",
        options: [
          "Deletes the original repo",
          "Creates an independent copy of someone else's repo under your own GitHub account",
          "Clones it directly to C:\\",
          "Merges two branches"
        ],
        correctIndex: 1,
        explanation: "Forks let you experiment or contribute via Pull Requests without write access to the upstream repo."
      },
      {
        difficulty: "Starter",
        question: "Which free GitHub feature hosts static HTML/CSS/JS websites directly from a repository?",
        options: ["GitHub Actions", "GitHub Pages", "GitHub Packages", "GitHub Gist"],
        correctIndex: 1,
        explanation: "GitHub Pages serves static frontend sites over HTTPS from a branch or /docs folder."
      },
      {
        difficulty: "Starter",
        question: "Which HTTP method is used to retrieve a webpage or resource?",
        options: ["POST", "GET", "PUT", "DELETE"],
        correctIndex: 1,
        explanation: "GET requests read data from the server."
      },
      {
        difficulty: "Starter",
        question: "Which HTTP method is typically used to submit new form data to create a resource?",
        options: ["GET", "POST", "HEAD", "OPTIONS"],
        correctIndex: 1,
        explanation: "POST sends a payload in the request body to the server."
      },
      {
        difficulty: "Starter",
        question: "Which DevTools tab lets you inspect and live-edit HTML elements and CSS rules?",
        options: ["Console", "Elements (Inspector)", "Network", "Application"],
        correctIndex: 1,
        explanation: "The Elements panel shows the live DOM tree and computed CSS styles."
      },
      {
        difficulty: "Starter",
        question: "Which DevTools tab shows all HTTP requests, status codes, and load timings?",
        options: ["Sources", "Network", "Performance", "Memory"],
        correctIndex: 1,
        explanation: "The Network panel records every asset request, header, and response."
      },
      {
        difficulty: "Starter",
        question: "Which DevTools tab lets you inspect localStorage, sessionStorage, and cookies?",
        options: ["Network", "Application (Storage)", "Elements", "Console"],
        correctIndex: 1,
        explanation: "The Application tab exposes client-side storage and service workers."
      },
      {
        difficulty: "Starter",
        question: "What does localhost (127.0.0.1) refer to?",
        options: [
          "Google's public DNS",
          "Your own local computer's loopback network address",
          "A GitHub server",
          "The router gateway"
        ],
        correctIndex: 1,
        explanation: "127.0.0.1 / localhost always points back to the local machine."
      },

      // --- VERY EASY (17) ---
      {
        difficulty: "Very Easy",
        question: "Which command configures your author name globally for Git commits?",
        options: [
          "git user.name 'Your Name'",
          "git config --global user.name 'Your Name'",
          "git set name 'Your Name'",
          "git init --name 'Your Name'"
        ],
        correctIndex: 1,
        explanation: "git config --global user.name sets your commit author name across all local repos."
      },
      {
        difficulty: "Very Easy",
        question: "Which command renames your current branch to 'main'?",
        options: ["git branch -M main", "git rename main", "git move main", "git switch main"],
        correctIndex: 0,
        explanation: "git branch -M main force-renames the current branch to main."
      },
      {
        difficulty: "Very Easy",
        question: "What does `git push -u origin main` do with the `-u` flag?",
        options: [
          "Uploads hidden files",
          "Sets upstream tracking so future pushes/pulls only need 'git push' or 'git pull'",
          "Undoes the last commit",
          "Updates Git itself"
        ],
        correctIndex: 1,
        explanation: "-u (--set-upstream) links your local main branch to origin/main."
      },
      {
        difficulty: "Very Easy",
        question: "Which command discards unstaged changes in a specific file (Git 2.23+)?",
        options: ["git restore <file>", "git delete <file>", "git undo <file>", "git clear <file>"],
        correctIndex: 0,
        explanation: "git restore <file> reverts working tree modifications back to the last committed/staged state."
      },
      {
        difficulty: "Very Easy",
        question: "Which command unstages a file without deleting your edits in the working directory?",
        options: [
          "git restore --staged <file>",
          "git rm --force <file>",
          "git reset --hard",
          "git clean -fd"
        ],
        correctIndex: 0,
        explanation: "git restore --staged removes the file from staging while keeping local edits."
      },
      {
        difficulty: "Very Easy",
        question: "What is a 'merge conflict' in Git?",
        options: [
          "When GitHub is offline",
          "When two branches modify the same lines in a file and Git needs a human to choose which version to keep",
          "When a commit message is empty",
          "When .gitignore is missing"
        ],
        correctIndex: 1,
        explanation: "Git marks conflicting regions with <<<<<<<, =======, and >>>>>>> for manual resolution."
      },
      {
        difficulty: "Very Easy",
        question: "Which command temporarily shelves uncommitted changes so you can switch branches cleanly?",
        options: ["git hold", "git stash", "git pause", "git park"],
        correctIndex: 1,
        explanation: "git stash saves dirty working changes on a stack and restores a clean working tree."
      },
      {
        difficulty: "Very Easy",
        question: "Which command re-applies the most recent stashed changes and removes them from the stash list?",
        options: ["git stash pop", "git stash delete", "git stash push", "git unstash"],
        correctIndex: 0,
        explanation: "git stash pop restores the changes and drops that stash entry."
      },
      {
        difficulty: "Very Easy",
        question: "What is the purpose of a README.md file in a GitHub repository?",
        options: [
          "It runs automatically as JavaScript",
          "It documents what the project does, how to run it, and its features on the repo home page",
          "It stores Git passwords",
          "It replaces index.html"
        ],
        correctIndex: 1,
        explanation: "GitHub renders README.md prominently on the repository landing page."
      },
      {
        difficulty: "Very Easy",
        question: "What does HTTP status code 500 indicate?",
        options: [
          "Client sent invalid JSON",
          "Internal Server Error (an unhandled error on the server)",
          "Permanent redirect",
          "Resource cached"
        ],
        correctIndex: 1,
        explanation: "5xx status codes represent server-side failures."
      },
      {
        difficulty: "Very Easy",
        question: "What does HTTP status code 301 represent?",
        options: ["Not Modified", "Moved Permanently (Redirect)", "Forbidden", "Created"],
        correctIndex: 1,
        explanation: "301 indicates the resource has permanently moved to a new URL."
      },
      {
        difficulty: "Very Easy",
        question: "What is a 'relative URL' like `styles.css` vs an 'absolute URL' like `https://example.com/styles.css`?",
        options: [
          "Relative URLs resolve against the current page's location, making local & GitHub Pages deployment portable",
          "Relative URLs only work offline",
          "Absolute URLs are faster",
          "Relative URLs cannot load CSS"
        ],
        correctIndex: 0,
        explanation: "Relative paths work seamlessly whether opened locally, on localhost, or on GitHub Pages."
      },
      {
        difficulty: "Very Easy",
        question: "What is 'minification' of CSS and JavaScript files?",
        options: [
          "Deleting half the functions",
          "Removing whitespace, comments, and shortening internal identifiers to reduce file size for faster downloads",
          "Converting JS to HTML",
          "Encrypting source code with AES"
        ],
        correctIndex: 1,
        explanation: "Minification shrinks bundle size without changing runtime behavior."
      },
      {
        difficulty: "Very Easy",
        question: "Which DevTools feature lets you test how your website looks on iPhone or iPad screen sizes?",
        options: [
          "Device Toolbar / Toggle Device Emulation (Ctrl+Shift+M)",
          "Console Filter",
          "Memory Profiler",
          "Lighthouse Audit only"
        ],
        correctIndex: 0,
        explanation: "Device Mode simulates viewport dimensions, DPR, and touch events."
      },
      {
        difficulty: "Very Easy",
        question: "What does Lighthouse in Chrome DevTools audit?",
        options: [
          "Only SQL queries",
          "Performance, Accessibility, Best Practices, and SEO",
          "Git commit history",
          "Router firmware"
        ],
        correctIndex: 1,
        explanation: "Lighthouse scores web pages across Core Web Vitals, accessibility, and SEO."
      },
      {
        difficulty: "Very Easy",
        question: "What is Semantic Versioning (SemVer) format?",
        options: ["YYYY.MM.DD", "MAJOR.MINOR.PATCH (e.g., 2.4.1)", "v1-alpha-beta", "100.200"],
        correctIndex: 1,
        explanation: "SemVer increments MAJOR for breaking changes, MINOR for features, PATCH for bug fixes."
      },
      {
        difficulty: "Very Easy",
        question: "Why should you NEVER commit API keys or passwords into a public GitHub repository?",
        options: [
          "Git rejects files with passwords",
          "Anyone can read the repo and commit history, exposing credentials to abuse",
          "It slows down git push",
          "HTML fails to parse"
        ],
        correctIndex: 1,
        explanation: "Even if deleted in a later commit, secrets remain in Git history unless purged."
      },

      // --- EASY (17) ---
      {
        difficulty: "Easy",
        question: "What is the difference between `git fetch` and `git pull`?",
        options: [
          "git fetch downloads remote commits without merging them into your working branch; git pull fetches AND merges",
          "git pull never merges",
          "git fetch deletes local branches",
          "They are identical"
        ],
        correctIndex: 0,
        explanation: "git fetch lets you inspect incoming remote changes safely before merging."
      },
      {
        difficulty: "Easy",
        question: "What does `git commit --amend -m 'New message'` do?",
        options: [
          "Creates a second commit",
          "Replaces the most recent commit's message (or adds newly staged changes to it)",
          "Deletes the entire branch",
          "Pushes directly to GitHub"
        ],
        correctIndex: 1,
        explanation: "--amend rewrites the last local commit (avoid amending commits already pushed to shared branches)."
      },
      {
        difficulty: "Easy",
        question: "What is a 'fast-forward' merge in Git?",
        options: [
          "When the target branch has no new commits since branching, so Git simply moves the branch pointer forward",
          "Skipping merge conflicts automatically",
          "Merging without staging",
          "Compressing commits into a zip"
        ],
        correctIndex: 0,
        explanation: "Fast-forward merges produce a linear history without an extra merge commit."
      },
      {
        difficulty: "Easy",
        question: "What does `git log --oneline --graph` display?",
        options: [
          "Full file contents",
          "A compact single-line-per-commit view with an ASCII branch/merge graph",
          "Only untracked files",
          "Remote URLs"
        ],
        correctIndex: 1,
        explanation: "--oneline --graph gives a clear visual overview of branch history."
      },
      {
        difficulty: "Easy",
        question: "Which command shows the configured remote repository URLs?",
        options: ["git remote -v", "git url", "git origin --show", "git config --remotes"],
        correctIndex: 0,
        explanation: "git remote -v prints fetch and push URLs for each remote."
      },
      {
        difficulty: "Easy",
        question: "What is the difference between `git revert <commit>` and `git reset --hard <commit>`?",
        options: [
          "revert creates a NEW commit that safely undoes an earlier commit; reset moves the branch pointer backward and discards history",
          "reset is safer for shared branches",
          "revert deletes the .git folder",
          "They do the exact same thing"
        ],
        correctIndex: 0,
        explanation: "Use git revert on public/pushed branches so you don't rewrite shared history."
      },
      {
        difficulty: "Easy",
        question: "What is an SSH key used for with GitHub?",
        options: [
          "Encrypting HTML files",
          "Passwordless, cryptographically authenticated Git push/pull operations",
          "Generating CSS sprites",
          "Hosting databases"
        ],
        correctIndex: 1,
        explanation: "SSH public/private key pairs authenticate your machine to GitHub securely."
      },
      {
        difficulty: "Easy",
        question: "What is Cross-Origin Resource Sharing (CORS)?",
        options: [
          "A CSS grid layout",
          "A browser security mechanism using HTTP headers to allow/block cross-origin API requests",
          "A Git branching strategy",
          "A DNS record type"
        ],
        correctIndex: 1,
        explanation: "Same-Origin Policy blocks cross-origin JS reads unless the server sends Access-Control-Allow-Origin."
      },
      {
        difficulty: "Easy",
        question: "What defines an 'Origin' in web security?",
        options: [
          "Only the domain name",
          "The combination of scheme (protocol), host (domain), and port",
          "The full URL path including query parameters",
          "The server's IP address only"
        ],
        correctIndex: 1,
        explanation: "https://example.com:443 and http://example.com:80 are different origins."
      },
      {
        difficulty: "Easy",
        question: "What is a CDN (Content Delivery Network)?",
        options: [
          "A local CSS file",
          "A geographically distributed network of edge servers that caches and delivers assets close to users",
          "A JavaScript compiler",
          "A Git hosting tool"
        ],
        correctIndex: 1,
        explanation: "CDNs lower latency by serving static assets from nearby edge locations."
      },
      {
        difficulty: "Easy",
        question: "What does HTTP status code 304 (Not Modified) mean?",
        options: [
          "The page is broken",
          "The browser's cached copy is still fresh, so the server didn't resend the body",
          "Unauthorized access",
          "Too many requests"
        ],
        correctIndex: 1,
        explanation: "304 saves bandwidth during conditional caching checks (ETag / If-Modified-Since)."
      },
      {
        difficulty: "Easy",
        question: "What does HTTP status code 429 indicate?",
        options: ["Not Found", "Too Many Requests (Rate Limited)", "Server Timeout", "Forbidden"],
        correctIndex: 1,
        explanation: "429 tells clients they have exceeded the allowed request rate."
      },
      {
        difficulty: "Easy",
        question: "What is Core Web Vital 'LCP' (Largest Contentful Paint)?",
        options: [
          "Time until the largest visible image or text block finishes rendering in the viewport",
          "Total JavaScript file size",
          "Number of CSS rules",
          "Time until the footer loads"
        ],
        correctIndex: 0,
        explanation: "LCP measures perceived loading speed (target <= 2.5s)."
      },
      {
        difficulty: "Easy",
        question: "What is Core Web Vital 'CLS' (Cumulative Layout Shift)?",
        options: [
          "How fast CSS parses",
          "A measure of unexpected visual movement of page elements during load",
          "Number of console errors",
          "Click latency"
        ],
        correctIndex: 1,
        explanation: "CLS measures visual stability (target <= 0.1)."
      },
      {
        difficulty: "Easy",
        question: "What does `Cache-Control: max-age=31536000, immutable` tell the browser?",
        options: [
          "Never cache this file",
          "Cache this versioned/hashed asset for 1 year without revalidating",
          "Delete cookies after 1 year",
          "Reload every 31 seconds"
        ],
        correctIndex: 1,
        explanation: "Long immutable caching is ideal for content-hashed CSS/JS bundles."
      },
      {
        difficulty: "Easy",
        question: "What is a 'responsive' web design?",
        options: [
          "A site that only runs on desktop",
          "A layout that adapts fluidly across mobile, tablet, and desktop screen sizes using fluid grids, flexible media, and media queries",
          "A site written in Python",
          "A site with dark mode only"
        ],
        correctIndex: 1,
        explanation: "Responsive design ensures usability on any viewport width."
      },
      {
        difficulty: "Easy",
        question: "What does Gzip or Brotli compression on a web server do?",
        options: [
          "Compresses text assets (HTML, CSS, JS, JSON) over the network to transfer fewer bytes",
          "Converts PNGs to JPEGs",
          "Minifies Git history",
          "Blocks bots"
        ],
        correctIndex: 0,
        explanation: "Brotli/Gzip typically shrink text payloads by 60–80% in transit."
      },

      // --- AVERAGE (16) ---
      {
        difficulty: "Average",
        question: "What is 'HEAD' in Git?",
        options: [
          "The first commit ever made",
          "A pointer to the currently checked-out branch or commit",
          "The remote GitHub server",
          "The .gitignore file"
        ],
        correctIndex: 1,
        explanation: "HEAD normally points to the active branch ref; checking out a commit hash directly enters 'detached HEAD' state."
      },
      {
        difficulty: "Average",
        question: "What does `git cherry-pick <commit-hash>` do?",
        options: [
          "Deletes a commit",
          "Applies the changes from one specific commit on another branch onto your current branch",
          "Merges the entire branch",
          "Sorts commits alphabetically"
        ],
        correctIndex: 1,
        explanation: "cherry-pick copies a targeted bugfix commit without merging unrelated work."
      },
      {
        difficulty: "Average",
        question: "How does `git rebase main` differ from `git merge main` on a feature branch?",
        options: [
          "rebase replays your feature commits on top of the latest main commit for a clean linear history; merge creates a merge commit",
          "rebase deletes main",
          "merge rewrites commit hashes",
          "They produce identical graphs"
        ],
        correctIndex: 0,
        explanation: "Rebasing keeps history linear, though you should never rebase commits already shared with others."
      },
      {
        difficulty: "Average",
        question: "What does `git bisect` help you find?",
        options: [
          "Large binary files",
          "The exact commit that introduced a bug using binary search across commit history",
          "Duplicate CSS classes",
          "Broken HTML tags"
        ],
        correctIndex: 1,
        explanation: "git bisect marks good/bad commits and halves the search range in O(log n) steps."
      },
      {
        difficulty: "Average",
        question: "What is `git reflog` used for?",
        options: [
          "Viewing remote logs",
          "Recovering 'lost' commits or branches after an accidental reset or rebase by viewing local HEAD movement history",
          "Formatting commit messages",
          "Checking .gitignore rules"
        ],
        correctIndex: 1,
        explanation: "git reflog records every local ref update for ~30-90 days, acting as a safety net."
      },
      {
        difficulty: "Average",
        question: "Why does `git rm --cached config.env` help if you accidentally committed a file before adding it to `.gitignore`?",
        options: [
          "It deletes the file from your hard drive",
          "It stops Git from tracking the file while keeping it on your local disk",
          "It encrypts the file",
          "It renames .gitignore"
        ],
        correctIndex: 1,
        explanation: ".gitignore only ignores untracked files; --cached untracks a previously committed file."
      },
      {
        difficulty: "Average",
        question: "What is a CORS 'preflight' request?",
        options: [
          "A GET request for favicon.ico",
          "An automatic HTTP OPTIONS request sent by the browser before non-simple cross-origin requests (e.g., JSON POST with custom headers)",
          "A DNS lookup",
          "A TLS handshake"
        ],
        correctIndex: 1,
        explanation: "The server must respond to OPTIONS with allowed methods and headers before the real request proceeds."
      },
      {
        difficulty: "Average",
        question: "What is the Critical Rendering Path (CRP) in a browser?",
        options: [
          "HTML -> DOM, CSS -> CSSOM, Render Tree -> Layout -> Paint -> Composite",
          "JS -> SQL -> HTML",
          "DNS -> Git -> CSS",
          "Paint -> DOM -> Network"
        ],
        correctIndex: 0,
        explanation: "Optimizing CRP (e.g., deferring non-critical JS) speeds up First Contentful Paint."
      },
      {
        difficulty: "Average",
        question: "Why is CSS considered 'render-blocking' by default?",
        options: [
          "Browsers pause rendering pixels until the CSSOM is built to avoid flashing unstyled content (FOUC)",
          "CSS executes JavaScript",
          "CSS blocks HTML downloading",
          "Browsers only load one CSS file"
        ],
        correctIndex: 0,
        explanation: "The Render Tree requires both DOM and CSSOM before layout and paint."
      },
      {
        difficulty: "Average",
        question: "What does `<meta name='description' content='...'>` primarily affect?",
        options: [
          "Page CSS layout",
          "The summary snippet displayed below your page title in search engine results",
          "Browser tab icon",
          "JavaScript execution speed"
        ],
        correctIndex: 1,
        explanation: "Search engines often use the meta description as the SERP snippet."
      },
      {
        difficulty: "Average",
        question: "What is a 'Content Security Policy' (CSP) header?",
        options: [
          "A privacy cookie banner",
          "An HTTP header restricting which origins can execute scripts, styles, or frames, mitigating XSS",
          "A GitHub branch protection rule",
          "A CSS reset"
        ],
        correctIndex: 1,
        explanation: "CSP acts as a strong defense-in-depth layer against script injection."
      },
      {
        difficulty: "Average",
        question: "What does the `HttpOnly` flag on a cookie prevent?",
        options: [
          "Sending the cookie over HTTPS",
          "Client-side JavaScript (`document.cookie`) from reading the cookie, protecting session tokens from XSS",
          "Browser caching",
          "Form submission"
        ],
        correctIndex: 1,
        explanation: "HttpOnly cookies are sent automatically by the browser but hidden from JS."
      },
      {
        difficulty: "Average",
        question: "What does `SameSite=Lax` on a cookie protect against?",
        options: [
          "SQL injection",
          "Cross-Site Request Forgery (CSRF) by withholding cookies on cross-site subrequests/POSTs",
          "Slow DNS",
          "CSS injection"
        ],
        correctIndex: 1,
        explanation: "SameSite=Lax allows top-level GET navigations while blocking cross-site POST cookie leakage."
      },
      {
        difficulty: "Average",
        question: "What is 'tree shaking' in modern frontend build tools?",
        options: [
          "Animating SVG trees",
          "Static dead-code elimination that removes unused ES module exports from the final bundle",
          "Sorting DOM nodes",
          "Compressing PNGs"
        ],
        correctIndex: 1,
        explanation: "ES module static import/export syntax enables bundlers to drop unused code."
      },
      {
        difficulty: "Average",
        question: "What is the purpose of a `.gitattributes` file (e.g., `* text=auto eol=lf`)?",
        options: [
          "Styling GitHub profiles",
          "Enforcing consistent line endings (LF vs CRLF) and diff behavior across Windows, macOS, and Linux teams",
          "Hiding branches",
          "Running tests"
        ],
        correctIndex: 1,
        explanation: ".gitattributes prevents noisy CRLF/LF whole-file diffs across OSes."
      },
      {
        difficulty: "Average",
        question: "In GitHub Actions, what is a workflow YAML file inside `.github/workflows/` used for?",
        options: [
          "Styling README.md",
          "Automating CI/CD tasks like linting, testing, and deploying to GitHub Pages on push or PR",
          "Managing .gitignore",
          "Writing browser CSS"
        ],
        correctIndex: 1,
        explanation: "GitHub Actions runs automated checks and deployments directly in the repo."
      },

      // --- HARD (16) ---
      {
        difficulty: "Hard",
        question: "Internally, what are the four core object types stored in Git's `.git/objects` database?",
        options: [
          "file, folder, diff, branch",
          "blob, tree, commit, annotated tag",
          "hash, index, ref, pack",
          "snapshot, delta, head, remote"
        ],
        correctIndex: 1,
        explanation: "Git is a content-addressable filesystem storing file contents in blobs, directories in trees, and snapshots in commits."
      },
      {
        difficulty: "Hard",
        question: "Why is `git push --force-with-lease` strongly preferred over `git push --force` after a rebase?",
        options: [
          "It is faster",
          "It aborts the push if someone else pushed new commits to the remote branch since your last fetch, preventing accidental overwrites",
          "It skips SSH authentication",
          "It merges automatically"
        ],
        correctIndex: 1,
        explanation: "--force-with-lease verifies the remote branch tip matches your expected state before updating."
      },
      {
        difficulty: "Hard",
        question: "What is the difference between `git reset --soft HEAD~1`, `--mixed HEAD~1`, and `--hard HEAD~1`?",
        options: [
          "--soft keeps changes staged; --mixed (default) unstages them to working tree; --hard discards working tree changes too",
          "--hard keeps changes staged",
          "--soft deletes the files",
          "They only differ in commit messages"
        ],
        correctIndex: 0,
        explanation: "All three move HEAD back one commit, differing in whether the index and working tree are updated."
      },
      {
        difficulty: "Hard",
        question: "How does HTTP/2 improve web page loading compared to HTTP/1.1?",
        options: [
          "Multiplexing multiple parallel requests/responses over a single TCP connection, header compression (HPACK), and binary framing",
          "Disabling TLS encryption",
          "Opening 50 separate TCP connections per domain",
          "Removing DNS lookups"
        ],
        correctIndex: 0,
        explanation: "HTTP/2 multiplexing eliminates HTTP/1.1 head-of-line blocking at the application layer."
      },
      {
        difficulty: "Hard",
        question: "What problem does HTTP/3 (QUIC over UDP) solve that even HTTP/2 over TCP still suffers from?",
        options: [
          "CSS specificity conflicts",
          "TCP-level head-of-line blocking when a single lost packet stalls all multiplexed streams",
          "CORS errors",
          "LocalStorage size limits"
        ],
        correctIndex: 1,
        explanation: "QUIC handles independent streams over UDP so packet loss on one stream doesn't stall others."
      },
      {
        difficulty: "Hard",
        question: "What is INP (Interaction to Next Paint), which replaced FID as a Core Web Vital?",
        options: [
          "Time to download index.html",
          "Responsiveness metric measuring the latency from user interactions (clicks/taps/keys) to the next visual frame paint across the page's lifecycle",
          "Number of images on the page",
          "DNS lookup duration"
        ],
        correctIndex: 1,
        explanation: "INP captures worst-case (98th percentile) interaction responsiveness (target <= 200ms)."
      },
      {
        difficulty: "Hard",
        question: "What does a Service Worker enable in a Progressive Web App (PWA)?",
        options: [
          "Direct SQLite access",
          "A programmable network proxy running in a background thread for offline caching, background sync, and push notifications",
          "DOM manipulation without HTML",
          "Bypassing HTTPS"
        ],
        correctIndex: 1,
        explanation: "Service Workers intercept fetch events (requiring HTTPS or localhost) to enable offline-first apps."
      },
      {
        difficulty: "Hard",
        question: "Why does `git diff` show nothing after you run `git add file.txt`?",
        options: [
          "Your edits were deleted",
          "git diff compares working tree vs staging area; use `git diff --staged` (or `--cached`) to compare staging area vs HEAD",
          "Git is broken",
          "file.txt is in .gitignore"
        ],
        correctIndex: 1,
        explanation: "Once staged, working tree matches staging, so --staged is needed to inspect what will be committed."
      },
      {
        difficulty: "Hard",
        question: "What is 'Squash and Merge' on a GitHub Pull Request?",
        options: [
          "Deleting all commits",
          "Combining all feature branch commits into a single clean commit on the target branch",
          "Rebasing main onto the feature branch",
          "Creating a tag"
        ],
        correctIndex: 1,
        explanation: "Squash and Merge keeps main's history tidy when a PR has many small WIP commits."
      },
      {
        difficulty: "Hard",
        question: "What is the purpose of `<link rel='preconnect' href='https://fonts.gstatic.com' crossorigin>`?",
        options: [
          "Downloads the entire font immediately",
          "Performs DNS, TCP, and TLS handshake early for a critical third-party origin before the asset is requested",
          "Blocks third-party cookies",
          "Caches HTML offline"
        ],
        correctIndex: 1,
        explanation: "preconnect shaves 100–300ms off cross-origin connection setup."
      },
      {
        difficulty: "Hard",
        question: "What does `git worktree add ../hotfix main` allow you to do?",
        options: [
          "Clone the repo from scratch",
          "Check out a second branch simultaneously in a separate folder sharing the same `.git` repository",
          "Delete all branches",
          "Merge without committing"
        ],
        correctIndex: 1,
        explanation: "git worktree lets you work on a hotfix in another directory without stashing or interrupting your current workspace."
      },
      {
        difficulty: "Hard",
        question: "Why can `Access-Control-Allow-Origin: *` NOT be used when `fetch(url, { credentials: 'include' })` sends cookies?",
        options: [
          "Browsers reject wildcard * for credentialed requests; the server must echo the exact origin and set Access-Control-Allow-Credentials: true",
          "* is invalid HTTP syntax",
          "Cookies only work with GET",
          "fetch() ignores credentials"
        ],
        correctIndex: 0,
        explanation: "Security spec forbids wildcard origins on credentialed cross-origin responses."
      },
      {
        difficulty: "Hard",
        question: "What is a 'BFCache' (Back/Forward Cache) in modern browsers?",
        options: [
          "A Git commit cache",
          "An in-memory snapshot of the full page (including JS heap) enabling instant back/forward navigation",
          "A CSS minifier",
          "A localStorage backup"
        ],
        correctIndex: 1,
        explanation: "Avoiding legacy `unload` listeners keeps pages eligible for instant BFCache restores."
      },
      {
        difficulty: "Hard",
        question: "What is the difference between `git merge --no-ff` and a default merge?",
        options: [
          "--no-ff always creates a merge commit even when fast-forward is possible, preserving the feature branch's grouping in history",
          "--no-ff deletes the feature branch",
          "--no-ff skips conflict resolution",
          "There is no difference"
        ],
        correctIndex: 0,
        explanation: "--no-ff documents in Git history that a group of commits belonged to a specific feature."
      },
      {
        difficulty: "Hard",
        question: "What does `Strict-Transport-Security` (HSTS) header enforce?",
        options: [
          "Strict JavaScript typing",
          "Forces browsers to automatically upgrade all future requests for that domain to HTTPS",
          "Blocks all images",
          "Disables browser caching"
        ],
        correctIndex: 1,
        explanation: "HSTS prevents SSL-stripping downgrade attacks."
      },
      {
        difficulty: "Hard",
        question: "What does `ETag` in an HTTP response enable?",
        options: [
          "HTML tag validation",
          "Conditional caching where the client sends `If-None-Match` and receives 304 Not Modified if the content hash hasn't changed",
          "Encryption of POST bodies",
          "Automatic CORS approval"
        ],
        correctIndex: 1,
        explanation: "ETags let servers validate cached resources by content fingerprint."
      },
      // --- EXTRA 50 QUESTIONS FOR GIT, GITHUB & WEB (150 TOTAL) ---
      { difficulty: "Primer", question: "Which command shows the current version of Git installed?", options: ["git -v", "git --version", "git ver", "git info"], correctIndex: 1, explanation: "git --version prints the installed Git version." },
      { difficulty: "Primer", question: "What is the default branch name on modern GitHub repositories?", options: ["trunk", "main", "root", "head"], correctIndex: 1, explanation: "GitHub uses 'main' as the default branch name." },
      { difficulty: "Primer", question: "Which port number is the standard default for HTTP traffic?", options: ["21", "80", "443", "3000"], correctIndex: 1, explanation: "HTTP defaults to port 80; HTTPS defaults to port 443." },
      { difficulty: "Primer", question: "Which port number is the standard default for HTTPS traffic?", options: ["80", "443", "8080", "22"], correctIndex: 1, explanation: "HTTPS uses port 443." },
      { difficulty: "Primer", question: "What does IP stand for in networking?", options: ["Internet Protocol", "Internal Page", "Index Path", "Interface Port"], correctIndex: 0, explanation: "IP stands for Internet Protocol." },
      { difficulty: "Primer", question: "What is a 'commit hash' (SHA-1/SHA-256) in Git?", options: ["Your GitHub password", "A unique cryptographic ID identifying a specific commit snapshot", "A branch name", "A CSS color"], correctIndex: 1, explanation: "Every Git commit is uniquely identified by its content hash." },
      { difficulty: "Primer", question: "Which DevTools tab displays `console.log()` output and JavaScript runtime errors?", options: ["Elements", "Console", "Network", "Sources"], correctIndex: 1, explanation: "The Console tab shows logs, warnings, and errors and lets you run JS interactively." },
      { difficulty: "Primer", question: "What does SEO stand for?", options: ["System Engine Output", "Search Engine Optimization", "Site Element Order", "Secure External Origin"], correctIndex: 1, explanation: "SEO improves a site's visibility in search engine results." },
      { difficulty: "Starter", question: "Which command switches from your current branch to an existing branch named 'dev'?", options: ["git move dev", "git switch dev", "git branch dev", "git open dev"], correctIndex: 1, explanation: "git switch dev (or git checkout dev) switches to an existing branch." },
      { difficulty: "Starter", question: "Which command deletes a merged local branch named 'old-ui'?", options: ["git branch -d old-ui", "git delete old-ui", "git rm branch old-ui", "git drop old-ui"], correctIndex: 0, explanation: "git branch -d safely deletes a branch that has already been merged." },
      { difficulty: "Starter", question: "What is a 'tag' (`git tag v1.0.0`) in Git?", options: ["An HTML element", "A named pointer marking a specific release/milestone commit", "A temporary stash", "A commit message"], correctIndex: 1, explanation: "Tags mark release versions like v1.0.0." },
      { difficulty: "Starter", question: "Which HTTP method is used to completely replace an existing resource on a server?", options: ["GET", "PUT", "HEAD", "TRACE"], correctIndex: 1, explanation: "PUT replaces a resource, whereas PATCH applies partial updates." },
      { difficulty: "Starter", question: "Which HTTP method deletes a resource on a server?", options: ["REMOVE", "DELETE", "DROP", "CLEAR"], correctIndex: 1, explanation: "DELETE requests removal of the target resource." },
      { difficulty: "Starter", question: "What does HTTP status code 201 mean?", options: ["OK", "Created (new resource successfully created, e.g., after POST)", "Accepted", "No Content"], correctIndex: 1, explanation: "201 Created confirms a new record or account was created." },
      { difficulty: "Starter", question: "What does HTTP status code 401 mean?", options: ["Not Found", "Unauthorized (authentication required or invalid credentials)", "Server Error", "Redirect"], correctIndex: 1, explanation: "401 indicates missing or invalid authentication." },
      { difficulty: "Starter", question: "What does HTTP status code 403 mean?", options: ["Not Found", "Forbidden (authenticated, but lacking permission)", "Bad Request", "Timeout"], correctIndex: 1, explanation: "403 means the server understood the request but refuses authorization." },
      { difficulty: "Very Easy", question: "What does `git clone --depth 1 <url>` do?", options: ["Clones all branches", "Performs a shallow clone fetching only the latest commit, saving time and bandwidth", "Deletes history", "Clones only CSS files"], correctIndex: 1, explanation: "Shallow clones are fast for CI builds and large repositories." },
      { difficulty: "Very Easy", question: "What does `git show <commit-hash>` display?", options: ["Only the commit message", "The commit metadata AND the exact diff introduced by that commit", "All branches", "Remote URLs"], correctIndex: 1, explanation: "git show inspects any commit, tag, or tree object." },
      { difficulty: "Very Easy", question: "Which command shows who last modified each line of a file?", options: ["git who", "git blame <file>", "git author <file>", "git trace <file>"], correctIndex: 1, explanation: "git blame annotates each line with its last commit hash and author." },
      { difficulty: "Very Easy", question: "What is a `.env` file used for in web projects (and why is it in `.gitignore`)?", options: ["Styling environment", "Storing sensitive environment variables/secrets locally without committing them to Git", "Hosting HTML", "Minifying JS"], correctIndex: 1, explanation: "Secrets in .env stay on the server/local machine and out of version control." },
      { difficulty: "Very Easy", question: "What is JSON (JavaScript Object Notation)?", options: ["A CSS framework", "A lightweight, human-readable text format for structured data exchange between frontend and backend", "A binary image format", "A database engine"], correctIndex: 1, explanation: "JSON is the standard data interchange format for REST APIs." },
      { difficulty: "Very Easy", question: "What does `Content-Type: application/json` in an HTTP header tell the receiver?", options: ["The body is plain HTML", "The request or response body is formatted as JSON", "The response is cached", "The connection is encrypted"], correctIndex: 1, explanation: "Content-Type declares the MIME media type of the payload." },
      { difficulty: "Very Easy", question: "What is a REST API?", options: ["A CSS sleep timer", "An architectural style using standard HTTP methods (GET, POST, PUT, DELETE) and URLs to interact with resources", "A GitHub plugin", "A browser extension"], correctIndex: 1, explanation: "RESTful backends expose resource endpoints over HTTP." },
      { difficulty: "Very Easy", question: "What does `400 Bad Request` indicate from a backend API?", options: ["Server crashed", "The client sent malformed syntax or invalid input data", "Resource not found", "Success"], correctIndex: 1, explanation: "400 signals a client-side validation or syntax error." },
      { difficulty: "Easy", question: "What is the purpose of password hashing (e.g., PBKDF2 / bcrypt / Argon2) in a backend database?", options: ["Faster SQL queries", "Storing irreversible salted hashes instead of plaintext passwords so leaked databases don't expose user passwords", "Encrypting HTML", "Compressing JSON"], correctIndex: 1, explanation: "Never store plaintext passwords; always salt and hash with a slow key-derivation function." },
      { difficulty: "Easy", question: "Why is a cryptographic 'salt' added before hashing each user's password?", options: ["To make the password shorter", "To ensure two users with the same password produce completely different hashes, defeating rainbow tables", "To speed up login", "To format emails"], correctIndex: 1, explanation: "Unique per-user salts prevent precomputed rainbow table attacks." },
      { difficulty: "Easy", question: "What is a session token / cookie used for after a user logs in?", options: ["Storing CSS themes", "Authenticating subsequent requests so the user doesn't have to re-enter their email and password on every action", "Compressing images", "Running SQL"], correctIndex: 1, explanation: "Sessions maintain authenticated state across HTTP requests." },
      { difficulty: "Easy", question: "What is SQL Injection, and how do parameterized queries (`?` placeholders) prevent it?", options: ["Inserting raw SQL via user input; parameterized queries separate SQL structure from data values so input is never executed as SQL", "A slow CSS selector", "A Git merge conflict", "A DNS attack"], correctIndex: 0, explanation: "Always use parameterized queries (never string-concatenate user input into SQL)." },
      { difficulty: "Easy", question: "What is the difference between `git clean -fd` and `git restore .`?", options: ["git restore . reverts tracked modified files; git clean -fd deletes untracked files and directories", "git clean stages files", "git restore deletes untracked files", "They are identical"], correctIndex: 0, explanation: "Use git clean carefully because deleting untracked files is permanent." },
      { difficulty: "Easy", question: "What does `git log -S 'handleLogin'` (pickaxe search) do?", options: ["Searches commit messages only", "Finds commits that added or removed the exact string 'handleLogin' in code", "Deletes handleLogin", "Renames a branch"], correctIndex: 1, explanation: "git log -S is invaluable for finding when a function or bug was introduced." },
      { difficulty: "Easy", question: "What does `Cache-Control: no-store` tell browsers and proxies?", options: ["Cache for 1 hour", "Never store any copy of this sensitive response (e.g., banking/auth data) in any cache", "Cache only images", "Use ETag"], correctIndex: 1, explanation: "no-store prevents sensitive responses from being written to disk/memory caches." },
      { difficulty: "Easy", question: "What is a WebSocket compared to standard HTTP?", options: ["A CSS border", "A persistent, full-duplex (two-way) TCP connection allowing real-time server-to-client pushes", "A static file server", "A Git command"], correctIndex: 1, explanation: "WebSockets enable real-time chat, live dashboards, and multiplayer apps." },
      { difficulty: "Average", question: "Why should a backend return `409 Conflict` when registering an email that already exists?", options: ["Because 409 specifically signals a resource state conflict (duplicate unique email)", "Because 200 means error", "Because 404 means duplicate", "Because 500 is for validation"], correctIndex: 0, explanation: "409 Conflict clearly communicates duplicate unique resource creation." },
      { difficulty: "Average", question: "What is `git rebase -i HEAD~3` (interactive rebase) used for?", options: ["Deleting the repo", "Squashing, reordering, or rewording the last 3 local commits before opening a Pull Request", "Pushing to 3 remotes", "Stashing 3 files"], correctIndex: 1, explanation: "Interactive rebase cleans up messy WIP commits into logical history." },
      { difficulty: "Average", question: "What is a 'bare' Git repository (`git init --bare`)?", options: ["A repo with no commits", "A repository without a working tree (storing only .git internals), used on servers as a central remote", "A repo with no .gitignore", "An empty folder"], correctIndex: 1, explanation: "Central Git servers (like GitHub under the hood) store bare repositories." },
      { difficulty: "Average", question: "What is 'Idempotency' in HTTP methods?", options: ["Making the same request multiple times produces the same server state as making it once (e.g., GET, PUT, DELETE are idempotent; POST is not)", "Encrypting payloads", "Using HTTPS", "Caching CSS"], correctIndex: 0, explanation: "Idempotent methods are safe to retry on network glitches." },
      { difficulty: "Average", question: "What does the `Vary: Accept-Encoding` HTTP response header tell CDNs and caches?", options: ["Disable caching", "Cache separate versions of the response for different compression encodings (e.g., br vs gzip vs uncompressed)", "Vary the font size", "Ignore cookies"], correctIndex: 1, explanation: "Vary prevents serving a Brotli-compressed file to a client that only understands plain text." },
      { difficulty: "Average", question: "What is the purpose of a `robots.txt` file at the root of a website?", options: ["Blocking hackers", "Instructing search engine crawlers which URL paths they may or may not crawl", "Configuring Git", "Defining PWA icons"], correctIndex: 1, explanation: "robots.txt guides polite search crawlers (it is not a security boundary)." },
      { difficulty: "Average", question: "What is a 'Source Map' (`.js.map` / `.css.map`) in production debugging?", options: ["A geographical map", "A file mapping minified/bundled code back to original readable source lines inside DevTools", "A sitemap.xml", "A Git tree"], correctIndex: 1, explanation: "Source maps make debugging minified production bundles practical." },
      { difficulty: "Average", question: "What is the difference between Authentication (AuthN) and Authorization (AuthZ)?", options: ["AuthN verifies WHO you are (login); AuthZ verifies WHAT you are allowed to access (permissions)", "AuthZ is logging in", "They are identical", "AuthN is only for databases"], correctIndex: 0, explanation: "401 relates to AuthN; 403 relates to AuthZ." },
      { difficulty: "Average", question: "Why does `hmac.compare_digest()` (constant-time comparison) matter when verifying tokens or password hashes?", options: ["It is shorter to type", "It prevents timing side-channel attacks that guess secret bytes by measuring comparison latency", "It hashes strings automatically", "It converts UTF-8 to ASCII"], correctIndex: 1, explanation: "Standard == short-circuits on the first mismatched byte, leaking timing info." },
      { difficulty: "Hard", question: "What is a '3-way merge' in Git?", options: ["Merging 3 branches at once", "Using the common ancestor commit (merge base) plus both branch tips to accurately compute additions, deletions, and conflicts", "Rebasing 3 times", "Running git diff 3 times"], correctIndex: 1, explanation: "Comparing both tips against their common ancestor lets Git tell who changed what." },
      { difficulty: "Hard", question: "In Git, what does `git rerere` ('reuse recorded resolution') do?", options: ["Reverts a rebase", "Remembers how you resolved a specific merge conflict and automatically reapplies that resolution if the same conflict recurs", "Deletes remote tags", "Compresses packfiles"], correctIndex: 1, explanation: "rerere saves huge effort on long-lived feature branches or repeated rebases." },
      { difficulty: "Hard", question: "What is TLS 1.3's key latency improvement over TLS 1.2?", options: ["Removing certificates", "Completing the handshake in 1-RTT (and supporting 0-RTT resumption), cutting connection setup time in half", "Disabling TCP", "Using MD5"], correctIndex: 1, explanation: "TLS 1.3 reduces handshake round trips while dropping legacy weak ciphers." },
      { difficulty: "Hard", question: "What is 'Stale-While-Revalidate' (`Cache-Control: max-age=60, stale-while-revalidate=300`)?", options: ["Deleting stale cookies", "Serving the cached response immediately for speed while asynchronously fetching a fresh copy in the background", "Blocking expired assets", "Disabling ETag"], correctIndex: 1, explanation: "stale-while-revalidate combines instant cache hits with background freshness." },
      { difficulty: "Hard", question: "How does SQLite handle concurrent writes in a multi-request Python web server, and what pragma helps?", options: ["PRAGMA journal_mode=WAL (Write-Ahead Logging) allows concurrent readers alongside a writer without blocking reads", "SQLite cannot run in web servers", "WAL disables transactions", "SQLite stores data in RAM only"], correctIndex: 0, explanation: "WAL mode dramatically improves SQLite concurrency for web backends." },
      { difficulty: "Hard", question: "What is a 'CSRF' (Cross-Site Request Forgery) attack, and how do `SameSite` cookies + custom headers/tokens defend against it?", options: ["A malicious site tricks a victim's browser into sending an authenticated request; SameSite cookies & CSRF tokens block unauthorized cross-site state changes", "A CSS layout bug", "A Git push error", "A DNS spoofing tool"], correctIndex: 0, explanation: "Never rely solely on ambient cookies for state-changing endpoints without SameSite or CSRF protection." },
      { difficulty: "Hard", question: "What does `Subresource Integrity` (SRI) protect against when loading a third-party CDN script?", options: ["Slow downloads", "A compromised CDN serving tampered/malicious JavaScript, by verifying a cryptographic hash before execution", "Missing fonts", "404 errors"], correctIndex: 1, explanation: "If the CDN file's SHA hash doesn't match `integrity='...'`, the browser refuses to run it." },
      { difficulty: "Hard", question: "What is the purpose of `git gc` (garbage collection) and packfiles?", options: ["Deleting branches", "Compressing loose Git objects into delta-compressed packfiles and pruning unreachable dangling objects", "Clearing .gitignore", "Resetting HEAD"], correctIndex: 1, explanation: "Git periodically packs loose objects to keep .git compact and fast." },
      { difficulty: "Hard", question: "Why should a backend API set `X-Content-Type-Options: nosniff`?", options: ["To speed up JSON parsing", "To stop browsers from MIME-sniffing responses as executable scripts/HTML when Content-Type says plain text or JSON", "To enable CORS", "To compress headers"], correctIndex: 1, explanation: "nosniff prevents MIME-confusion XSS attacks." }
    ]
  }
];

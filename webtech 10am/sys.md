HTML Concepts and Subtopics
1. HTML Basics

Definition and Purpose: What HTML is and why it's used
History of HTML: Evolution from HTML1 to HTML5
HTML vs XHTML: Differences and similarities
HTML5: New features and improvements
Syntax: Basic rules and structure

2. Document Structure

DOCTYPE Declaration: Declaring document type
HTML Element: Root element
Head Section: Metadata and configuration

Title element
Meta tags
Character encoding
Viewport settings
Link relations
Style elements


Body Section: Content area
Basic Structure: Proper nesting and hierarchy

3. Text Content Elements

Headings: h1 to h6 tags
Paragraphs: <p> tag
Line Breaks: <br> tag
Horizontal Rules: <hr> tag
Preformatted Text: <pre> tag
Blockquotes: <blockquote> tag
Emphasis Tags:

<strong>: Strong importance
<em>: Emphasis
<b>: Bold text
<i>: Italic text
<mark>: Highlighted text
<small>: Small text
<del>: Deleted text
<ins>: Inserted text
<sub>: Subscript
<sup>: Superscript
<u>: Underline text



4. Links and Navigation

Anchor Tag: <a> element

href attribute
target attribute (_blank, _self, _parent, _top)
rel attribute
title attribute


Internal Links: Linking within the same page
External Links: Linking to external websites
Bookmark Links: Using id and anchor links
Email Links: mailto: protocol
Phone Links: tel: protocol
Download Links: Using download attribute
Navigation Elements: <nav> tag

5. Images

Image Tag: <img> element

src attribute
alt attribute
width and height attributes
loading attribute (lazy, eager)


Image Formats: PNG, JPG, GIF, WebP, SVG
Picture Element: <picture> for responsive images
Source Element: <source> tag
Figure and Figcaption: <figure> and <figcaption>
Responsive Images: srcset and sizes attributes
Image Maps: <map> and <area> elements

6. Lists

Unordered Lists: <ul> and <li>

Different list styles (disc, circle, square)


Ordered Lists: <ol> and <li>

Different numbering schemes (1, A, a, I, i)
start attribute
reversed attribute


Description Lists: <dl>, <dt>, and <dd>
Nested Lists: Lists within lists
List Styling: Using CSS with lists

7. Forms and Input

Form Element: <form> tag

action attribute
method attribute (GET, POST)
enctype attribute
novalidate attribute


Input Types:

text
password
email
number
range
date
time
datetime-local
month
week
color
checkbox
radio
file
hidden
submit
reset
button
search
tel
url


Input Attributes:

name
id
value
placeholder
required
disabled
readonly
min and max
step
pattern
autocomplete
autofocus


Label Element: <label> tag
Textarea: <textarea> element
Select Dropdown: <select> and <option>

optgroup element


Button Element: <button> tag
Fieldset and Legend: <fieldset> and <legend>
Datalist: <datalist> for suggestions
Form Validation: HTML5 validation

8. Tables

Table Element: <table> tag
Table Rows: <tr> tag
Table Headers: <th> tag

scope attribute


Table Data: <td> tag

colspan attribute
rowspan attribute


Table Head: <thead> section
Table Body: <tbody> section
Table Footer: <tfoot> section
Table Caption: <caption> element
Colgroup: <colgroup> and <col> elements
Table Accessibility: ARIA attributes and semantic markup

9. Semantic HTML

Header: <header> element
Footer: <footer> element
Navigation: <nav> element
Main Content: <main> element
Article: <article> element
Section: <section> element
Aside: <aside> element
Details and Summary: <details> and <summary>
Time Element: <time> tag
Mark Element: <mark> for highlighting
Address Element: <address> tag

10. Multimedia

Audio Element: <audio> tag

src attribute
controls attribute
autoplay attribute
loop attribute
muted attribute
preload attribute


Video Element: <video> tag

src attribute
controls attribute
autoplay attribute
loop attribute
muted attribute
preload attribute
width and height
poster attribute


Source Element: For multiple formats
Track Element: For subtitles and captions
Embed: <embed> tag
Object: <object> element
Iframe: <iframe> for embedding content

11. Meta Information

Meta Tags:

charset
viewport
description
keywords
author
http-equiv
og: (Open Graph) tags
twitter: tags


Title Tag: Page title
Base Element: <base> tag
Link Element: External resources

rel attribute (stylesheet, icon, etc.)
media queries



12. Scripting

Script Tag: <script> element

src attribute
async attribute
defer attribute
type attribute
Inline vs external scripts


Noscript: <noscript> element
Event Handlers: onclick, onchange, etc.

13. Styling

Style Tag: <style> element
Class Attribute: class for CSS styling
ID Attribute: id for unique identification
Inline Styles: style attribute
CSS Integration: Linking stylesheets

14. Attributes

Global Attributes:

id
class
style
title
lang
dir (direction: ltr, rtl)
data-* (custom attributes)
role (ARIA)
aria-* (accessibility attributes)
tabindex
contenteditable
hidden
spellcheck
translate



15. Accessibility (a11y)

ARIA Attributes:

role
aria-label
aria-describedby
aria-labelledby
aria-hidden
aria-live
aria-current
aria-expanded
aria-pressed


Semantic HTML: Using proper tags
Alt Text: For images
Form Labels: Associating labels with inputs
Heading Hierarchy: Proper h1-h6 structure
Color Contrast: Readability standards
Keyboard Navigation: Tab order and focus management
Screen Reader Support: Proper markup for assistive technologies

16. Deprecated Elements (Avoid)

<center>
<font>
<strike>
<tt>
<blink>
<marquee>
<applet>
<frameset>
<frame>
<noindex>

17. Special Characters and Entities

HTML Entities: Named and numeric

Common entities: &nbsp;, &copy;, &amp;, &lt;, &gt;, etc.
Unicode characters
Special symbols



18. Comments

HTML Comments: <!-- comment -->
Multi-line Comments: For documentation

19. File Paths

Absolute Paths: Full URLs
Relative Paths: Paths relative to current file
Root-relative Paths: Starting from domain root

20. Best Practices

Semantic Markup: Using correct elements for meaning
Proper Indentation: Code readability
Valid HTML: Following W3C standards
Performance: Optimizing load times
Mobile-First: Responsive design considerations
SEO: Metadata and structured data
Clean Code: Avoiding unnecessary elements
Accessibility First: Making content accessible to all

21. HTML5 Canvas

Canvas Element: <canvas> tag
Context: 2D drawing
Drawing Methods: Lines, shapes, text
Image Data: Pixel manipulation

22. Web Components (Advanced)

Custom Elements: Creating custom HTML tags
Shadow DOM: Encapsulated styling
Slots: Content projection
Templates: <template> element

23. Microdata and Structured Data

Microdata: schema.org markup
JSON-LD: Structured data format
RDFa: Rich data format
Open Graph: Social media metadata

24. Progressive Enhancement

Fallbacks: Supporting older browsers
Feature Detection: Graceful degradation
Polyfills: For missing features

25. HTML APIs

Geolocation API: Location data
Local Storage: Client-side data persistence
Session Storage: Temporary data storage
Web Workers: Background processing
Drag and Drop: Interactive elements
File API: Handling file uploads
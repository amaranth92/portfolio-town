# Kim Seongkyung Portfolio

Interactive web portfolio for a Java-centered web programmer.

Live site: https://amaranth92.github.io/portfolio-town/

Language routes:
- English: https://amaranth92.github.io/portfolio-town/en
- Korean: https://amaranth92.github.io/portfolio-town/ko

## Profile

Kim Seongkyung is a web programmer based in Seoul with 6+ years of commercial experience. He majored in Computer Information Engineering at Korea National University of Transportation, worked on projects for LG U+, SK hynix, and the Korea Institute of Drug Safety & Risk Management, and managed/developed systems at CareerCare's IT Research Institute. He currently works at YESHIN (예신정보기술) on a Spatial Information Quality Management Service project and is open to employer-sponsored opportunities in Australia.

## Career Highlights

- YESHIN (예신정보기술): manager working on a Spatial Information Quality Management Service project since August 2026.
- InhouseSoft: Korea Institute of Drug Safety & Risk Management project work with Spring Boot, React, PostgreSQL, Excel bulk upload improvement, and document workflow features.
- Ourcom: SK hynix ethics management system backend and multilingual web screens.
- CareerCare: CANDI maintenance, Java migration, BusinessPeople web/app development, MSSQL, AWS deployment, SEO, and PHP homepage maintenance.
- Bogo Information System: LG U+ project shared modules and WebSquare screens.

## Side Projects

- Aussie Pus Studio: an independent mobile game and app studio, including Lawmaker Idle and Decernum.
- ExifTrail: open-source Android and web app that turns locally read photo EXIF data into travel-route videos.
- Riprova: iPhone and iPad singing practice app with tempo control, looping, transposition, and recording.
- Fierrito: offline iPhone and iPad workout log with programs, charts, and backup.
- PhotoWeave: macOS image resizing and stitching utility.
- Photo EXIF Sorter: Python automation for organizing large travel photo archives by date and location metadata.
- Decody: AI-assisted, playful interpretations of short dog and cat videos with shareable subtitle results.

## Tech Stack

Java, Spring Boot, JSP, Servlet, MyBatis, React, JavaScript, jQuery, Ajax, Thymeleaf, WebSquare, MSSQL, Oracle, PostgreSQL, AWS, Jenkins, GitHub, Jira, IntelliJ, Python, Linux, ffmpeg, Selenium.

## Run Locally

```bash
npm install
npm run dev
```

## Validate

```bash
npm run typecheck
npm run lint
npm run build
```

## Deploy

The static production build is published through the `gh-pages` branch.
Publish the entire `dist/` output together. The build copies its generated
`index.html` to the English, Korean, chat, and 404 entry points so that
all URLs load the same release.

```bash
npm run build
```

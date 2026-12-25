# Rohith's portfolio

A React site. Pitch black, with the name drawn in white dots.

## See it now

Open `dist/index.html` in your browser. That is the finished site.

## Change it

You need [Node.js](https://nodejs.org). In this folder, run once:

    npm install

Then:

    npm run dev      # preview at http://localhost:5173, rebuilds when you save
    npm run build    # writes the finished site to dist/

| To change | Edit |
| --- | --- |
| Text, projects, certificates, links | `src/data.js` |
| Colors, sizes, spacing | `src/styles.css` |
| The dot animation | `src/components/DotName.jsx` |
| Where messages are sent | `src/sendEmail.js` |

Images are in `public/images`.

Certificates are grouped by issuer in `certificateGroups` in `src/data.js`. They
appear on their own page, `certificates.html`.

## Turn on the contact form (once)

Messages are forwarded to your Gmail by [FormSubmit](https://formsubmit.co).

1. Run `npm run dev`, or open the site once it is online. It does not work when
   you open `dist/index.html` as a file.
2. Send yourself a message with the form. The first one shows "didn't send".
   That is expected.
3. Open the email from FormSubmit in your Gmail (check Spam) and activate it.
4. Send another message. It should arrive in your inbox.

Do this again on the live site if FormSubmit asks you to activate that address too.

## Put it online

Push to `main` on GitHub. The site is built and published to
rohith.avlokai.com by itself, usually within a minute or two.

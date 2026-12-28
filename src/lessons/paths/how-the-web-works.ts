import { definePath } from "../types"
import { intermediate } from "./how-the-web-works-intermediate"

export const howTheWebWorks = definePath({
  slug: "how-the-web-works",
  title: "How the web works",
  summary: "See what happens between opening an address and seeing the page",
  levels: [
    {
      id: "basic",
      goal: "follow what happens when you open a page, and tell which step went wrong when it doesn't work",
      lessons: [
        {
          slug: "ask-and-answer",
          title: "Requests and responses",
          summary: "See what your browser and a server do when you open a page",
          blocks: [
            {
              kind: "read",
              title: "Your browser asks a server for every page",
              body: "The pages of a website aren't on your phone. They're on a server, a computer somewhere else that's always on and waits for questions. The app you open pages with, like Chrome or Safari, is called a browser.\n\nWhen you open a page, your browser sends the server a short message that says which page you want. That's a request. The server reads it, finds the page or makes it, and sends it back. That answer is the response. Only then does your browser have something to show.\n\nIn the drawing, a browser asks a bakery for its menu. The bakery is the server, the cable car carries the messages, and the cable stands for the internet.",
              figure: "cable",
            },
            {
              kind: "quiz",
              title: "A page on your screen without internet",
              question:
                "You open a recipe on your phone, and after that you switch on airplane mode. You can still read the recipe. Why?",
              options: [
                "The site keeps sending it another way",
                "The answer already arrived, so your phone has it",
                "Your browser keeps every site on your phone",
              ],
              answer: 1,
              why: "Your browser asked for the page once, and the whole answer has arrived. Reading it needs no internet. When you tap a link to a page you've never opened, your browser has to send a new request, and in airplane mode that doesn't work",
            },
            {
              kind: "sort",
              title: "What the browser does and what the server does",
              question: "For each of these, where does the work happen?",
              groups: ["Browser", "Server"],
              items: [
                {
                  text: "The letters get bigger when you zoom in",
                  group: 0,
                  why: "The page is already on your phone. Showing it bigger doesn't need anything new from the site",
                },
                {
                  text: "You type a discount code, and the page says that the code has expired",
                  group: 1,
                  why: "You see the message on your screen, but the list of valid codes isn't on your phone. The shop has to check it",
                },
                {
                  text: "On a site you've never used, you tap the address field and your own street appears",
                  group: 0,
                  why: "This site has never heard of you, so it can't know your street. You filled it in before, and it was saved on your device",
                },
                {
                  text: "A shop finds the 40 red shoes among a million products",
                  group: 1,
                  why: "A million products would be far too much to send to your phone. Only the 40 that fit are sent",
                },
                {
                  text: "The orders of all customers are put in one list",
                  group: 1,
                  why: "The orders come from many phones, so they have to be collected in one place that all of them can reach",
                },
                {
                  text: "The tabs you had open yesterday open again this morning",
                  group: 0,
                  why: "Websites don't know which tabs you have. The app on your own device remembers them",
                },
              ],
              hint: "Could this still work without a connection to the internet?",
            },
            {
              kind: "quiz",
              title: "When a new price appears on your screen",
              question:
                "You have the page of a shop open. It's an ordinary page that doesn't update itself. The owner changes a price from 20 to 15. When do you see the new price?",
              options: [
                "Right away, the server changes your screen",
                "When your browser asks for the page again",
                "As soon as the owner restarts the server",
              ],
              answer: 1,
              why: "On an ordinary page, the server only answers when your browser asks. It doesn't send you the new price by itself, so you see 20 until you load the page again. In a chat you see new messages right away, because that page has code that keeps asking, or keeps a connection open",
            },
            {
              kind: "quiz",
              title: "One address that shows two names",
              question:
                "Ana and Budi are both logged in to the same site. They open the same address at the same moment. Ana sees Hi Ana, and Budi sees Hi Budi. How is that possible?",
              options: [
                "Each of them asked, and each answer was made for that request",
                "There are two copies of the site, one for each of them",
                "The page was already on their phones, with their names in it",
              ],
              answer: 0,
              why: "Ana's browser and Budi's browser each sent a request, so the server gave two answers. It can make a different page for every request, for example with the name of the person who's logged in. There's only one site, and the pages weren't on their phones before",
            },
          ],
        },
        {
          slug: "many-asks",
          title: "One page, many requests",
          summary:
            "Find out why a page can appear bit by bit, or with a part missing",
          blocks: [
            {
              kind: "read",
              title: "A page needs one request for each part",
              body: "The first response of a page is only text, in a language called HTML. It has the words of the page and the name for the tab. It also says which other files the page needs, like the photos, a file with the colors and the layout, and the code that makes the buttons work.\n\nThe browser reads that text and sends a new request for every file it doesn't have yet, many of them at the same time. An ordinary page needs dozens. Each file arrives by itself, so the page fills in bit by bit. If one of them doesn't arrive, only that part is missing.\n\nThe drawing shows a page that needs three more files. Each cable car is one request.",
              figure: "parts",
            },
            {
              kind: "quiz",
              title: "A page without colors or layout",
              question:
                "You open a page you know well, and it looks strange. All the words are there, but in black on white and in one long column. What happened?",
              options: [
                "The server is down",
                "Your phone is too old for this site",
                "The file with the colors and the layout didn't arrive",
              ],
              answer: 2,
              why: "You can read the words, so the first response arrived and the server works. The colors and the layout are in a file of their own, and the browser asks for that with another request. That's the one that failed",
            },
            {
              kind: "quiz",
              title: "A page with one broken photo",
              question:
                "One photo on a page only shows a broken icon. Everything else is fine, and loading the page again doesn't help. What's the most likely reason?",
              options: [
                "The file isn't at the address that the page gives for it",
                "Your connection is too slow for photos",
                "The photo is too big for your screen, so the browser leaves it out",
              ],
              answer: 0,
              why: "Every photo has its own request, and here only one fails, each time you try. So look at that one file: it was deleted, for example, or its address on the page has a mistake in it. A slow connection would make all the parts slower, not only this one",
            },
            {
              kind: "quiz",
              title: "When the first response is slow",
              question:
                "The server needs two seconds for the first response of a page. All the other files would come quickly. What do you see of the new page during those two seconds?",
              options: [
                "The photos, but not the text yet",
                "Nothing at all",
                "Parts of the page that slowly fill in",
              ],
              answer: 1,
              why: "The first response has the text, and it also says which photos and other files there are. Until it arrives, the browser can't ask for any of them. So when the first response is slow, everything else on the page comes later too",
            },
            {
              kind: "sort",
              title: "Find out what a slow page is waiting for",
              question:
                "These five pages are slow. What is the browser still waiting for?",
              groups: ["The first answer", "One of the parts"],
              items: [
                {
                  text: "You tapped a link five seconds ago, and the tab still shows the name of the old page",
                  group: 0,
                  why: "The name for the tab comes together with the text of the new page. Neither of them is here yet",
                },
                {
                  text: "You can read the article, but the video below it is still a gray box",
                  group: 1,
                  why: "You can already read, so the text is here. The video is a file of its own",
                },
                {
                  text: "The buttons look normal, but nothing happens when you press them",
                  group: 1,
                  why: "You can see the page, so its text is here. The code that makes the buttons work is in another file",
                },
                {
                  text: "The screen is white, and the tab shows only an address and a turning circle",
                  group: 0,
                  why: "There's no text, and the tab has no name. So nothing of the page has arrived",
                },
                {
                  text: "While you're reading, the text keeps moving down",
                  group: 1,
                  why: "You're already reading, so the text is here. It moves because the photos arrive later and need room",
                },
              ],
              hint: "Look for the text of the new page, or its name in the tab. Is one of those there already?",
            },
          ],
        },
        {
          slug: "addresses",
          title: "The parts of an address",
          summary: "Read a web address, and find out who owns the site",
          blocks: [
            {
              kind: "read",
              title: "Every part of an address says something else",
              body: "A web address is also called a URL. It tells your browser which server to ask, and what to ask for. The table takes one address apart: `https://bakery.example/bread?page=2#prices`.\n\nThe name of the site ends at the first single `/`. After that comes the path, which says which page or file you want from that server. Behind a `?` there can be extra information for the server, like a page number or a word you searched for.\n\nThe part after the `#` is for your browser. It says which place on the page to scroll to. Your browser doesn't send that part to the server.",
              table: {
                caption:
                  "The parts of https://bakery.example/bread?page=2#prices",
                head: ["Part", "What it says"],
                rows: [
                  [
                    "https:// (the protocol)",
                    "How the browser and the server talk",
                  ],
                  ["bakery.example (the domain name)", "Which site you want"],
                  ["/bread (the path)", "Which page or file"],
                  ["?page=2 (the query)", "Extra information for the server"],
                  ["#prices (the fragment)", "Which place on the page"],
                ],
              },
            },
            {
              kind: "quiz",
              title: "Send someone a link to page 3",
              question:
                "Ana is looking at rye bread in a shop, and she's on page 3. She copies the address below and sends it to Budi, who has never visited this site. What does he see when he opens it?",
              code: {
                lang: "text",
                src: "bakery.example/rye?page=3",
              },
              options: [
                "The shop's front page",
                "Page 1, because he's new",
                "Rye bread, page 3",
              ],
              answer: 2,
              why: "The path `/rye` and the query `?page=3` are part of the address, so Budi's browser asks for exactly the same page. The server doesn't need to know what Ana did before. That's why search pages often put your choices in the address: then you can share them",
            },
            {
              kind: "read",
              title: "The owner is at the end of the name",
              body: "Someone pays for the name `bakery.example`. Only that owner decides which names can go in front of it, like `shop.bakery.example`. To see whose site it is, first find where the name stops: at the first single `/`, `?` or `#`. Then read the name from the end. The last word is the ending, and together with the word before it, that's the owner's name.\n\nScammers use this. In `bakery.example.win.example` the name of the bakery comes first, but the end is `win.example`. So this site belongs to the owner of `win.example`, and not to the bakery.\n\nSome endings have two parts, like `.co.uk`. Then the owner's name is the word before both of them.",
            },
            {
              kind: "sort",
              title: "Find the links that really go to your bank",
              question:
                "The site of your bank is mybank.example. You get five messages with a link. Whose site does each link open?",
              groups: ["Your bank", "A stranger"],
              items: [
                {
                  text: "Confirm your number: https://mybank.example.login.example",
                  group: 1,
                  why: "It starts with the right name, but it ends with login.example. The owner of that name can put any words in front of it",
                },
                {
                  text: "Your statement is ready: https://my.mybank.example/2026/december",
                  group: 0,
                  why: "The name ends with mybank.example, and only its owner can put my. in front of that",
                },
                {
                  text: "Unusual login: https://mybank-secure.example/check",
                  group: 1,
                  why: "A hyphen is part of the name, so mybank-secure.example is a completely different name. Anyone could have bought it",
                },
                {
                  text: "You won a prize: https://mybank.example/win?gift=yes",
                  group: 0,
                  why: "The message looks suspicious, but the name stops at the single slash, and it's mybank.example. What comes after the slash doesn't change the owner",
                },
                {
                  text: "Read what people say: https://news.example/mybank.example",
                  group: 1,
                  why: "The name stops at the first single slash, so the site is news.example. What comes after it is only the path of a page there",
                },
              ],
              hint: "Find where the name stops, and read it from the end. Who owns that last part?",
            },
            {
              kind: "quiz",
              title: "Send someone the address of your cart",
              question:
                "Ana wants to show Budi what's in her shopping cart. She copies the address below and sends it to him. What does Budi see when he opens it?",
              code: { lang: "text", src: "bakery.example/cart" },
              options: [
                "His own cart, or an empty one",
                "Ana's cart, with her cakes in it",
                "An error, because the page is private",
              ],
              answer: 0,
              why: "The address only says `/cart`. It doesn't say whose cart. The server finds that out from another part of the request, which says who is asking, and you'll learn about that part in the lesson about headers. The request from Budi's phone doesn't say it's Ana, so he doesn't see her cart",
            },
          ],
        },
        {
          slug: "dns",
          title: "DNS finds the server",
          summary:
            "Find out why a site can work on one phone and not on another",
          blocks: [
            {
              kind: "read",
              title: "DNS turns a name into an IP address",
              body: "People use names, but computers reach each other with numbers. The number of a server is called its IP address, like `203.0.113.7`. So before your browser can ask for a page, it needs the number that goes with the name. For that it asks DNS, a system that keeps the numbers of all names. DNS only gives you the number, not the page.\n\nAsking takes time, so your device keeps the number for a while. The answer from DNS says how long that's allowed. When a site moves to another server, some people keep using the old number until that time is over.\n\nIn the drawing, the owl with the book is DNS, and the note is the number a browser has kept.",
              figure: "moved",
            },
            {
              kind: "order",
              title: "From a name to a page",
              prompt:
                "You open `bakery.example` for the first time. Put the steps in order, from the click to the photos. One of them never happens",
              actors: ["Browser", "DNS", "Server"],
              pieces: [
                {
                  who: 0,
                  text: "Takes the name `bakery.example` out of the address",
                },
                {
                  who: 1,
                  text: "Looks up the name and answers with the server's IP address",
                  early:
                    "DNS has no name to look up yet. The browser has to give it one first",
                },
                {
                  who: 0,
                  text: "Sends a request for the page to that IP address",
                  early:
                    "The browser knows the name but not the IP address, so it doesn't know where to send the request. This is also what happens when DNS is down",
                },
                {
                  who: 2,
                  text: "Answers with the page",
                  early:
                    "The server hasn't got a request, and it never sends a page by itself",
                },
                {
                  who: 0,
                  text: "Reads the page and finds the names of the photos in it",
                  early:
                    "There's no page to read yet, so the browser can't know which photos belong to it",
                },
                {
                  who: 0,
                  text: "Sends a request for every photo",
                  early:
                    "The browser doesn't know which photos to ask for. Their names are in the page",
                },
              ],
              extra: [
                {
                  who: 1,
                  text: "Sends the page to the browser",
                  why: "DNS only knows which IP address goes with a name. The pages are on the server",
                },
              ],
              start: [3, 6, 5, 0, 2, 4, 1],
              hint: "Ask this for every step: what does it have to know first, and which step finds that out?",
              why: "Every step needs what the one before it found. The name gives the IP address, that leads to the server, and the page says which photos to ask for. So when DNS is down, a site you've never opened can't open, even if its server works fine",
            },
            {
              kind: "quiz",
              title: "A new design on the same server",
              question:
                "A shop gives its site a completely new design. The site stays on the same server. What has to change in DNS?",
              options: [
                "Nothing",
                "The number, or people will keep seeing the old design",
                "The pages, because DNS needs the new ones",
              ],
              answer: 0,
              why: "DNS only keeps which number goes with a name. The site is still on the same server, so that number stays the same. The new design is in the pages, and those are on the server",
            },
            {
              kind: "quiz",
              title: "Why Budi still sees the old shop",
              question:
                "A shop moved to a new server at 12 noon. Its number in DNS may be kept for one hour. At 5 in the afternoon, Budi says he still sees the old shop. His tab has been open since the morning. What should he try first?",
              options: [
                "Wait until tomorrow, because DNS takes days",
                "Reload the page",
                "Restart his wifi router",
              ],
              answer: 1,
              why: "The old number could be kept until 1 o'clock at the latest, so at 5 it can't be DNS anymore. But Budi's browser hasn't sent a request since the morning, and the page on his screen doesn't change by itself. If loading it again doesn't help, his browser may be showing an old copy, because browsers can keep pages too",
            },
            {
              kind: "essay",
              title: "Explain when the old server can go off",
              question:
                "A friend moves their shop to a new server on Monday at 12 noon. The number in DNS is already the new one, and a number may be kept for a day. At 1 o'clock your friend wants to turn off the old server, to save money. What goes wrong then, and for whom? And what should your friend do instead?",
              points: [
                "Some people's devices or internet providers have still kept the old number",
                "Those people end up at the old server. When it's off, the shop doesn't open for them, while it works for others",
                "The old server has to stay on until the old number has expired, here about a day after the change",
              ],
              sample:
                "DNS has the new number, but not every device has asked for it yet. Someone who opened the shop on Monday morning may have kept the old number, and that's allowed for a day. Their browser still goes to the old server. If that one is off, the shop doesn't open for them, while it works fine for you. So leave the old server on until Tuesday afternoon. By then the old number has expired everywhere, and everybody goes to the new server.",
            },
          ],
        },
        {
          slug: "get-and-post",
          title: "GET and POST",
          summary:
            "Tell requests that only read something from requests that change something",
          blocks: [
            {
              kind: "read",
              title: "GET asks for something and POST sends something",
              body: "Every request starts with a word that says what kind it is. That word is called the method. `GET` asks the server to show something, and it shouldn't change anything there. When you open a page or click a link, your browser sends a `GET`. `POST` sends something to the server, so the server can do something with it, like save an order.\n\nYou can repeat a `GET` as often as you like. When you repeat a `POST`, you may get a second order.\n\nIn the code, `GET /cakes?sort=price` has everything in the address. The `POST` has the address `/orders`, and what you filled in comes after an empty line. That part is called the body. The drawing shows both methods at a bakery.",
              figure: "twice",
              code: {
                lang: "http",
                src: "GET /cakes?sort=price\n\nPOST /orders\n\ncake=lemon&count=1",
              },
            },
            {
              kind: "quiz",
              title: "Why the browser asks before it sends a form again",
              question:
                "You've just ordered something, and you load the page again. Your browser asks: do you want to send the form again? It doesn't ask that on other pages. Why does it here?",
              options: [
                "Sending this request again could make a second order",
                "This page is bigger than most, so loading it takes a long time",
                "The shop never got your order, so you have to send it once more",
              ],
              answer: 0,
              why: "Most pages come from a `GET`, and that shouldn't change anything, so the browser can repeat it without asking. This page came from a `POST`. Sending it again could order the same thing twice, and the browser can't know if you want that. So it asks you first",
            },
            {
              kind: "sort",
              title: "Choose GET or POST",
              question: "Which method fits each of these?",
              groups: ["GET", "POST"],
              items: [
                {
                  text: "You tap the heart under a photo",
                  group: 1,
                  why: "Afterwards the photo has one more like, and everyone can see that",
                },
                {
                  text: "You search for lemon cake and open page 3 of the results",
                  group: 0,
                  why: "You did send a search word, but nothing on the site is different afterwards",
                },
                {
                  text: "You log out on a computer in a library",
                  group: 1,
                  why: "The server doesn't accept this login anymore, and before it did. So something has changed there",
                },
                {
                  text: "You open your own list of old orders",
                  group: 0,
                  why: "Only you may see this list, but that's not what matters here. The list is the same before and after",
                },
                {
                  text: "You download last month's invoice again",
                  group: 0,
                  why: "You have a new file on your laptop, but at the shop nothing is different",
                },
                {
                  text: "You put a cake in your shopping cart, without paying yet",
                  group: 1,
                  why: "You haven't paid, but the shop now remembers a cake that wasn't in your cart before",
                },
              ],
              hint: "Is anything on the site itself different afterwards?",
            },
            {
              kind: "quiz",
              title: "A login form that uses GET",
              question:
                "A login form sends its fields with GET, so the password is in the address, behind the ?. The site uses https, so nobody can read the request on its way. Why is this still a bad idea?",
              options: [
                "https doesn't work for GET requests, only for POST",
                "The password is kept in the history of your browser",
                "Everyone who opens the site can see that address too",
              ],
              answer: 1,
              why: "Browsers keep the addresses you visit, and servers often write them down too. The password is also in every link you copy from the address bar. A `POST` sends the fields in its body, so they don't end up in the address. `https` protects a `GET` just as well as a `POST`, but only while the request is on its way",
            },
            {
              kind: "quiz",
              title: "A site where all the photos disappeared",
              question:
                "A photo site has a Delete link under every photo, and anyone can use it. It's an ordinary link, so it sends a GET. One morning all the photos are gone, but no person has clicked on Delete. What happened?",
              options: [
                "DNS threw away its old numbers, and the photos with them",
                "The server deleted the photos that nobody looked at",
                "A search engine opened every link on the site",
              ],
              answer: 2,
              why: "Search engines have programs that follow all the links they find, with a `GET`. That's normally safe, because a `GET` shouldn't change anything. On this site it deleted a photo each time. So the mistake is in the site: Delete should send a `POST`, and only from someone who's allowed to delete",
            },
          ],
        },
        {
          slug: "status-codes",
          title: "Status codes",
          summary:
            "Read the number in a response, and tell who has to fix the problem",
          blocks: [
            {
              kind: "read",
              title: "The status code says how a request went",
              body: "Every response has a number that says how the request went. It's called the status code, and the first digit tells you the most. With a 2 it worked. With a 3 you have to go to another address. With a 4 something is wrong with the request, for example a page that doesn't exist. With a 5 something went wrong on the server itself.\n\nSo a `404` is a real answer. The server works, and it has looked, but it has no page at that address. When no server answers at all, there's no status code either. Then the browser shows a message of its own.\n\nThe table has the codes you'll see most. The drawing shows what 200, 404 and 500 mean at a bakery.",
              figure: "signs",
              table: {
                caption: "Status codes you'll often see",
                head: ["Status code", "What it means"],
                rows: [
                  ["200", "It worked, and here's the page"],
                  ["301", "The page has a new address"],
                  ["401", "You have to log in first"],
                  ["403", "You aren't allowed to see this"],
                  ["404", "There's nothing at this address"],
                  ["500", "Something went wrong on the server"],
                  [
                    "503",
                    "The server can't help you right now, for example because it's too busy",
                  ],
                ],
              },
            },
            {
              kind: "quiz",
              title: "An error message without a status code",
              question:
                "Your browser says that a site can't be reached. There's no status code on the page. What do you know now?",
              options: [
                "The page was deleted",
                "Your browser got no answer from a server",
                "The site's code has a mistake in it",
              ],
              answer: 1,
              why: "For a deleted page, the server would answer with a 404, and for a mistake in its code with a 500. Both are answers with a status code. Here there's no code, so no answer came back, and your browser wrote this message itself. The server may be off, for example, or your connection may be broken",
            },
            {
              kind: "sort",
              title: "Who can solve the problem",
              question:
                "Each of these people sees a status code. Who can solve it?",
              groups: ["The visitor", "The site's team"],
              items: [
                {
                  text: "404, after typing an address from memory",
                  group: 0,
                  why: "The address probably has a typing mistake in it, so check that first. The site can't know which page you meant",
                },
                {
                  text: "404, after clicking a link in the menu of the site",
                  group: 1,
                  why: "You clicked a link that the site gave you. That link goes to a page that doesn't exist, so the menu has to change",
                },
                {
                  text: "500, but only for people with an apostrophe in their name",
                  group: 1,
                  why: "A name like O'Neil is fine. The first digit is a 5, so the code on the server can't handle that name",
                },
                {
                  text: "401, on your list of orders, a month after your last login",
                  group: 0,
                  why: "Your login has expired and nothing is broken. After logging in again, you see your orders",
                },
                {
                  text: "503, one minute after the sale of concert tickets has started",
                  group: 1,
                  why: "Nothing is wrong with the request. Too many people came at once, so the server needs more room",
                },
              ],
              hint: "Look at the first digit. And with a 404, where did the wrong address come from?",
            },
            {
              kind: "quiz",
              title: "A missing product with status code 200",
              question:
                "A shop shows a page with the text: sorry, this product is gone. The status code of that page is 200. Who gets the wrong idea because of this?",
              options: [
                "You, when you read the page",
                "Nobody, because only the server uses the status code",
                "A search engine, which may keep showing the page",
              ],
              answer: 2,
              why: "You read the text, so you know the product is gone. A program looks at the status code first, and 200 says that everything is fine. So a search engine may keep the page in its results. With a 404 it knows that the page is gone, and visitors can still read the same friendly text",
            },
            {
              kind: "quiz",
              title: "Open a page that has moved",
              question:
                "You click an old link. The server answers with a 301 and the new address of the page. What do you see?",
              options: [
                "An error page that says 301",
                "The right page, at its new address",
                "The old version of the page, with a note at the top",
              ],
              answer: 1,
              why: "A 301 tells the browser that the page has a new address. The browser sends a second request to that address by itself, so you only see the page you wanted. That's why a site should answer with a 301 when it changes the address of a page: all the old links keep working",
            },
          ],
        },
        {
          slug: "headers",
          title: "Headers",
          summary:
            "Read the extra lines that come with every request and response",
          blocks: [
            {
              kind: "read",
              title: "Headers say something about the message",
              body: "A request and a response have more in them than the page. They start with a few lines of information about the message, called headers. You don't see those on the screen. Each header has a name, a colon and a value.\n\nIn the request below, `Host` says which site you want, and `Accept-Language` says which language you like to read, here Indonesian. In the response, `Content-Type` says what kind of content is coming. `text/html` is a web page, and `text/plain` is plain text. For a page, the browser believes this header, and doesn't check if it's true.\n\nAfter the headers comes an empty line, and then the content itself. You can compare it with a letter: the headers are on the envelope, and the content is inside.",
              code: {
                lang: "http",
                src: "REQUEST\nGET /menu HTTP/1.1\nHost: bakery.example\nAccept-Language: id\n\nRESPONSE\nHTTP/1.1 200 OK\nContent-Type: text/html\n\n<h1>Our menu</h1>",
              },
            },
            {
              kind: "quiz",
              title: "A page that shows its own code",
              question:
                "You open a page. Instead of a big title, you see <h1>Our menu</h1> on the screen, with the signs around it. The file of the page is fine. What went wrong?",
              options: [
                "The answer said Content-Type: text/plain",
                "The photos on the page didn't arrive",
                "The request didn't say which language you read",
              ],
              answer: 0,
              why: "`text/plain` tells the browser that this is plain text. So it shows every character as it is, also the `<h1>` that's meant to make a title. With `Content-Type: text/html`, the browser makes a page out of the same file",
            },
            {
              kind: "quiz",
              title: "Ten sites on one server",
              question:
                "Ten small shops share one server, so DNS gives the same number for all ten names. How does the server know which shop you want to see?",
              options: [
                "It sends the pages of all ten, and your browser picks one",
                "Your browser puts the name in the Host header",
                "It can't know that, so ten shops always need ten servers",
              ],
              answer: 1,
              why: "The number from DNS only leads to the server, and it's the same for all the shops. But your browser knows which name you opened, and sends it along in the `Host` header. The server reads that, and answers with the page of the right shop",
            },
            {
              kind: "sort",
              title: "What goes in a header",
              question:
                "These things are sent between a news site and its visitors. Where does each of them belong?",
              groups: ["A header", "The content"],
              items: [
                {
                  text: "This response may be kept for ten minutes",
                  group: 0,
                  why: "This tells the browser what it may do with the response. The reader of the news doesn't need to see it",
                },
                {
                  text: "The line under the title of a story: last updated at nine this morning",
                  group: 1,
                  why: "It says something about the story, but it's a line on the page itself, for the reader",
                },
                {
                  text: "The visitor uses Firefox on Android",
                  group: 0,
                  why: "The visitor didn't type this. The browser adds it to every request by itself",
                },
                {
                  text: "The comment that Budi wrote and sent",
                  group: 1,
                  why: "This goes from Budi to the server, but it's still the thing that's being sent, and not information about it",
                },
                {
                  text: "This login belongs to Ana",
                  group: 0,
                  why: "The site gave Ana's browser a piece of information at login, called a cookie. The browser sends it along with every request to that site",
                },
              ],
              hint: "Is this the thing that's being sent, or is it information about the message?",
            },
            {
              kind: "order",
              title: "How a site knows you're logged in",
              prompt:
                "Ana logs in to a shop, and then opens her cart. Put the steps in order. One of them never happens",
              actors: ["Browser", "Server"],
              pieces: [
                { who: 0, text: "Sends Ana's email and password with a POST" },
                {
                  who: 1,
                  text: "Checks the password, and answers with a `Set-Cookie` header",
                  early:
                    "The server hasn't received a password yet, so there's nothing to check",
                },
                {
                  who: 0,
                  text: "Keeps the cookie for this site",
                  early:
                    "The browser has no cookie yet. The server sends it after the password was right",
                },
                {
                  who: 0,
                  text: "Asks for the cart, with the cookie in a `Cookie` header",
                  early:
                    "The browser hasn't kept a cookie for this site, so it has none to send. Without it the server sees a visitor it doesn't know, and asks for a login",
                },
                {
                  who: 1,
                  text: "Finds Ana's login with the cookie, and sends her cart",
                  early:
                    "The server hasn't received a request with the cookie, so it can't know whose cart to send",
                },
              ],
              extra: [
                {
                  who: 1,
                  text: "Remembers Ana by the wifi she's on",
                  why: "A server doesn't recognize a device or its wifi. On the same wifi, a tablet without the cookie has to log in too",
                },
              ],
              start: [3, 5, 0, 4, 2, 1],
              hint: "Follow the cookie: who makes it, who keeps it, and when does it go back to the server?",
              why: "A server doesn't remember by itself who sent the request before. So the browser sends the cookie along with every request to this site, and that's how the server knows it's Ana. The cookie is only in this one browser, so on her tablet she has to log in again",
            },
            {
              kind: "quiz",
              title: "Use a header to keep robots out",
              question:
                "Browsers send a User-Agent header that says which browser it is. A site wants to keep robots out, so it refuses every request without the name of a normal browser in that header. Does that work?",
              options: [
                "Yes, because nobody can change a header while it's on its way",
                "No, because a robot can also write Chrome in that header",
                "Yes, because only real browsers can send headers",
              ],
              answer: 1,
              why: "The one who sends the request writes the headers, and can write anything in them. So a header proves nothing by itself, just like the sender's name on an envelope. The cookie that keeps you logged in works only because it holds a long secret that nobody can guess",
            },
          ],
        },
        {
          slug: "https",
          title: "What https protects",
          summary:
            "See what https keeps secret, and what it doesn't say about a site",
          blocks: [
            {
              kind: "read",
              title: "https encrypts what you send and receive",
              body: "Your request passes through equipment of other people, like the wifi of a café. With `http`, they can read it and even change it. With `https`, the request and the response are encrypted, headers too. Only your browser and the server can read them.\n\nFirst the server has to prove that the name in the address belongs to it. It does that with a certificate. Anyone who owns a name can get one for it, so it doesn't say if the owner is honest. Some browsers show a lock for `https`, and others only warn you when it's missing.\n\nIn the drawing, the fox is someone on the way. A postcard is `http`, a locked box is `https`, and the badge is the certificate.",
              figure: "postcard",
            },
            {
              kind: "sort",
              title: "What the owner of the wifi can see",
              question:
                "In a café, you use the wifi to visit the site of a clinic. The site uses https. What can the owner of the wifi find out?",
              groups: ["They can see it", "Hidden"],
              items: [
                {
                  text: "That you're on the site of this clinic",
                  group: 0,
                  why: "Your messages have to reach the right server, so the name of the site usually shows. DNS often shows it too",
                },
                {
                  text: "Which illness you look up on the site",
                  group: 1,
                  why: "That's on the page and in the path of the address, and https encrypts both",
                },
                {
                  text: "The part of the address after the name, like /results/ana",
                  group: 1,
                  why: "The path is a part of the request, so it's encrypted. Only the name is needed to reach the server",
                },
                {
                  text: "That you used the site for twenty minutes",
                  group: 0,
                  why: "The messages are encrypted, but the wifi still passes them on. So its owner knows when they're sent and how many there are",
                },
                {
                  text: "The password you log in with",
                  group: 1,
                  why: "The password is in the content of your request, and that's encrypted before it leaves your phone",
                },
              ],
              hint: "Do you have to open a message to know this, or is it enough to know where it goes and when?",
            },
            {
              kind: "quiz",
              title: "A warning that your connection isn't private",
              question:
                "You use the wifi of a hotel and open your mail. Your browser stops, and warns that the connection isn't private. What has it noticed?",
              options: [
                "The hotel's wifi has no password",
                "Someone else is logged in to your mail at this moment",
                "The server that answered couldn't prove that it owns the name",
              ],
              answer: 2,
              why: "Your browser asked for the site of your mail, but the certificate that came back wasn't right for that name. Maybe the login page of the hotel answered instead, or maybe someone is pretending to be your mail. You can't tell which one it is, so don't type your password there",
            },
            {
              kind: "quiz",
              title: "https for a site without passwords",
              question:
                "The site of a café only shows the menu and a phone number. Nobody logs in or pays there. The owner says that https has no use for this site. What did the owner forget?",
              options: [
                "Someone on the way could change the phone number",
                "Without https, search engines can't find the site",
                "Nothing, because https is only for passwords and payments",
              ],
              answer: 0,
              why: "With `http`, someone on the way can also change the page, and not only read it. They could put their own phone number on it, for example. With `https`, the browser notices when something was changed, so you see the page as the server sent it",
            },
            {
              kind: "essay",
              title: "Explain why a lock doesn't make a site safe",
              question:
                "Your uncle got a message about a parcel. The link went to post-parcels.example, and he filled in his card number there. The real post office is post.example. He says: it had https and a lock, so it must be safe. Explain what https did for him, what it didn't do, and what he should have checked.",
              points: [
                "https made sure that nobody on the way could read or change what he sent, and that he was really connected to the site with that name",
                "It doesn't say that the owner is honest, because anyone can get a certificate and a lock for a name they own, also a scammer",
                "He should have checked the name in the address: post-parcels.example is another name than post.example",
              ],
              sample:
                "The lock did what it's for. Nobody on the way could read your card number, and it was sent to the site you were on, post-parcels.example. But that site belongs to a scammer. Anyone who buys a name can get https for it, so a lock doesn't mean that the owner is honest. What you have to check is the name in the address. The post office is post.example, and post-parcels.example is a different name that someone else has bought. Call your bank now and have the card blocked.",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Find out why a cake shop doesn't work",
          summary:
            "Read messages from customers, and tell the owner what's wrong with her site",
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "The problems of Sari's cake shop",
              body: "Sari sells cakes on her site, `sari-cakes.example`. Last night the site moved to a new server, and this morning she handed out flyers with its address. Now she gets one message after another. For some customers the site works, and for others it doesn't, and they all describe something else.\n\nSari doesn't know why, or who has to fix it. You're going to help her. First you find out from each message which step of opening the page went wrong. Then you explain an error to her, solve a problem with double orders, and answer her questions about a site that used her photos.",
            },
            {
              kind: "sort",
              title: "Find the step that went wrong",
              question:
                "Sari sends you seven messages from customers. Which step of opening the page went wrong for each of them?",
              groups: ["Finding the server", "First answer", "One part"],
              items: [
                {
                  text: "My phone says it doesn't know a site called sari-cakes.example",
                  group: 0,
                  why: "The phone got no number for this name from DNS, so it couldn't send a request",
                },
                {
                  text: "The page looks good, but the lemon cake is a broken icon",
                  group: 2,
                  why: "The page itself arrived. Every photo has its own request, and the one for the lemon cake failed",
                },
                {
                  text: "I see 503 on the screen, and nothing else",
                  group: 1,
                  why: "A status code means that the server was found and replied. But it was too busy to send the page",
                },
                {
                  text: "On my first visit I see last week's page. My wife, on another network, sees the new one",
                  group: 0,
                  why: "The site moved last night. His network still uses the old number, so his request goes to the old machine",
                },
                {
                  text: "I only see black text on a white page, like a letter",
                  group: 2,
                  why: "The text has arrived. The file with the colors and the layout is missing, and that has its own request",
                },
                {
                  text: "I see <h1>Sari's cakes</h1> and a lot of other code",
                  group: 1,
                  why: "All the text of the page arrived, but its Content-Type header says it's plain text, so the browser doesn't make a page of it",
                },
                {
                  text: "The arrows next to the photos look normal, but nothing happens when I press them",
                  group: 2,
                  why: "The page and its photos are there. The code that makes the arrows work is in another file, and that's missing",
                },
              ],
              hint: "Did the request reach the right server? If it did, did the text of the page arrive, and did it become a page?",
            },
            {
              kind: "essay",
              title: "Explain a 404 to Sari",
              question:
                "A customer writes: your site is down! I opened the address on your flyer and it says 404. The flyer says sari-cakes.example/lemmon, but the address of the page is sari-cakes.example/lemon. Sari wants to call the company that runs her server. Write to her what the 404 tells you, and what she can do now that the flyers have been handed out.",
              points: [
                "The site isn't down: a 404 is an answer from her own server, which looked and has no page at that address",
                "The address on the flyer has a mistake in it, so the server company has nothing to fix",
                "She can send people from /lemmon on to /lemon with a 301, or make the page work at /lemmon too, because the flyers can't be changed anymore",
              ],
              sample:
                "Your site isn't down. A 404 is an answer from your own server, so the server works. It looked for a page at /lemmon and there isn't one, because the page is called /lemon. The mistake is on the flyer, so the company can't fix this for you. You can't change the flyers anymore, but you can change what the server does. Let it answer a request for /lemmon with a 301 and the address /lemon. Then the browser goes to the right page by itself, and the flyers work.",
            },
            {
              kind: "quiz",
              title: "Stop an order from being made again",
              question:
                "The order button on Sari's site is an ordinary link to /order?cake=lemon. One customer has four orders for the same cake. He says he ordered once, and later opened that page a few more times from his history. What does Sari have to change?",
              options: [
                "The button has to send a POST, and only a POST may make an order",
                "The address of the order page has to start with https",
                "The server has to answer the second visit with a 404",
              ],
              answer: 0,
              why: "A link sends a `GET`, and so does opening a page from the history. A `GET` shouldn't change anything, but here each one made a new order. With a `POST`, looking at the page again doesn't order anything. `https` would only protect the request on its way, and it would still make an order each time",
            },
            {
              kind: "essay",
              title: "Answer Sari's questions about a fake site",
              question:
                "A customer paid for a cake at https://sari-cakes.example.orders.example, and the cake never came. He says: the site had your photos, and it had https. Sari asks you three things. Was that my site? What did the https do, then? And my own site still uses http, with a form for names, addresses and phone numbers. Should I change that?",
              points: [
                "It wasn't Sari's site. The owner is at the end of the name, so the site belongs to orders.example",
                "https only means that the message was encrypted on its way to the site with that name. It doesn't say that the owner of the site is honest",
                "Sari should turn on https, because with http anyone on the way can read or change what her customers send",
              ],
              sample:
                "That wasn't your site. You have to read the name from the end, and it ends with orders.example. The owner of that name can put anything in front of it, also sari-cakes.example. The https made sure that nobody on the way could read the payment, but it went to a scammer. It doesn't say that the owner of a site is honest. And yes, turn on https for your own site. With http, someone on the same café wifi as your customer can read the name, the address and the phone number in the form, or change the order before it reaches you.",
            },
          ],
        },
      ],
    },
    intermediate,
  ],
})

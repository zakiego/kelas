import { definePath } from "../types"

export const howTheWebWorks = definePath({
  slug: "how-the-web-works",
  title: "How the web works",
  summary: "Follow a page from the address bar to your screen",
  levels: [
    {
      id: "basic",
      goal: "follow a page from the address bar to the screen, and say which step went wrong",
      lessons: [
        {
          slug: "ask-and-answer",
          title: "Ask and answer",
          summary: "Where a page is before you open it",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "It wasn't on your phone",
              body: "Open a page and it feels like it was there all along. It wasn't. Your browser (Chrome, Safari or any app that opens pages) sent a short message: a request. Somewhere else, a computer that's always on read it and sent back an answer: the response. That computer is the server. It's like ordering bread from a bakery on the next mountain.",
              figure: "cable",
            },
            {
              kind: "quiz",
              title: "Airplane mode",
              question:
                "You open a recipe, then switch on airplane mode. The recipe is still on your screen. Why?",
              options: [
                "The site keeps sending it another way",
                "The answer already arrived, so your phone has it",
                "Your browser keeps every site on your phone",
              ],
              answer: 1,
              why: "One request, one answer, and then it's over. Tap a link to a page you've never opened and you'll notice: that's a new request, and it can't leave your phone",
            },
            {
              kind: "sort",
              title: "Who does the work",
              question: "Where does each of these happen?",
              groups: ["Browser", "Server"],
              items: [
                {
                  text: "The letters get bigger when you zoom in",
                  group: 0,
                  why: "The page is already here. Making it bigger is only another way to draw it",
                },
                {
                  text: "You type a discount code, and a second later it says the code has run out",
                  group: 1,
                  why: "It shows up on your screen, but the list of codes that still work isn't on your phone",
                },
                {
                  text: "A form fills in your address, because you saved it on this laptop once",
                  group: 0,
                  why: "It looks like the shop knows you, but the address was saved on this laptop",
                },
                {
                  text: "A shop picks 40 red shoes out of a million products",
                  group: 1,
                  why: "A million products never travel to your phone. Only the 40 that fit do",
                },
                {
                  text: "All customers' orders end up in one list",
                  group: 1,
                  why: "Everyone's orders have to come together in one place that everyone can reach",
                },
                {
                  text: "Yesterday's tabs are open again this morning",
                  group: 0,
                  why: "Nobody but you knows which tabs you had open. That was written down right here",
                },
              ],
              hint: "Ask this about each one: would it still work without a connection?",
            },
            {
              kind: "quiz",
              title: "The new price",
              question:
                "You have a simple shop page open. The owner changes a price from 20 to 15. When do you see 15?",
              options: [
                "Right away, the server changes your screen",
                "When your browser asks for the page again",
                "Tomorrow, pages change once a day",
              ],
              answer: 1,
              why: "A server answers, it doesn't call. A chat or a live score only looks different: its page has code that keeps asking, or keeps a line open",
            },
            {
              kind: "quiz",
              title: "Two people, one address",
              question:
                "Ana and Budi open the same address at the same moment. Ana reads Hi Ana, Budi reads Hi Budi. How can that be?",
              options: [
                "Each of them asked, and each answer was made for that request",
                "There are two copies of the site, one for each of them",
                "The page was already on their phones, with their names in it",
              ],
              answer: 0,
              why: "A page isn't a poster everyone looks at. It's an answer, and the server can write a different one every time",
            },
          ],
        },
        {
          slug: "many-asks",
          title: "One page, many requests",
          summary: "Why a page can arrive in pieces, or with a piece missing",
          minutes: 5,
          blocks: [
            {
              kind: "read",
              title: "First the list, then the parts",
              body: "The first answer is only text, called HTML: the words of the page, its name for the tab, and a list of what else it needs. A file with the colors, every photo, the code behind the buttons. The browser goes down that list and sends one request for each, many of them at once. An ordinary page needs dozens.",
              figure: "parts",
            },
            {
              kind: "quiz",
              title: "Naked page",
              question:
                "A page you know well suddenly looks like this: all the words are there, but black on white, in one long column. What happened?",
              options: [
                "The server is down",
                "Your phone is too old for this site",
                "The file with the colors and the layout didn't arrive",
              ],
              answer: 2,
              why: "The words came with the first answer, so the server is up. How it looks is a request of its own, and that one failed",
            },
            {
              kind: "quiz",
              title: "One gray box",
              question:
                "One photo on a page is a broken icon. Everything else is fine, and a reload doesn't help. What's the best guess?",
              options: [
                "That one file isn't where the page says it is",
                "Your connection is too slow",
                "The whole site is about to go down",
              ],
              answer: 0,
              why: "A slow connection would hurt every part a little. One part that's always missing points at that one request",
            },
            {
              kind: "quiz",
              title: "Two slow seconds",
              question:
                "The server needs two seconds for the first answer. All the other answers are quick. What do you see of the new page in those two seconds?",
              options: [
                "The photos, but no text yet",
                "Nothing at all",
                "Bits and pieces that slowly fill in",
              ],
              answer: 1,
              why: "The list of parts is in the first answer. Until it's here, the browser doesn't even know there are photos. So a slow first answer delays everything after it",
            },
            {
              kind: "sort",
              title: "What's it waiting for",
              question:
                "Five slow pages. What is the browser still waiting for?",
              groups: ["The first answer", "One of the parts"],
              items: [
                {
                  text: "You tapped a link five seconds ago, and the tab still has the old page's name",
                  group: 0,
                  why: "The new name comes with the words. If even that's missing, nothing of the new page is here",
                },
                {
                  text: "You're reading the article while the video under it is still gray",
                  group: 1,
                  why: "You can read, so the words are here. The video travels by itself",
                },
                {
                  text: "The buttons look right, but nothing happens when you press them",
                  group: 1,
                  why: "Everything you see is here. The code that makes buttons work comes in a file of its own",
                },
                {
                  text: "The screen is white, and the tab shows only an address with a little spinner",
                  group: 0,
                  why: "No words and no name for the tab, so the text of the page hasn't come in",
                },
                {
                  text: "While you read, the text keeps jumping down to make room",
                  group: 1,
                  why: "You're reading already. The jumps are photos that arrive later than the words around them",
                },
              ],
              hint: "Did anything of the new page arrive? Look for its words, or its name in the tab",
            },
          ],
        },
        {
          slug: "addresses",
          title: "What an address says",
          summary: "Read an address, and see whose site it really is",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "Every part has a job",
              body: "An address, or URL, is like the one on a parcel: every part is for somebody else. How to travel, whose server, which thing there. After a `?` come extra wishes, like a search word or a page number. After a `#` comes a spot on the page. That last part never leaves your browser.",
              code: {
                lang: "text",
                src: "https://bakery.example/bread?type=rye&page=2#prices\n\nhttps            how to travel\nbakery.example   whose server\n/bread           which thing there\ntype=rye&page=2  extra wishes\nprices           a spot on the page",
              },
            },
            {
              kind: "quiz",
              title: "Send the link",
              question:
                "Ana searched a shop for rye bread and is on page 3 of the results. She copies the address below and sends it to Budi, who has never been there. What does he see?",
              code: {
                lang: "text",
                src: "https://bakery.example/bread?type=rye&page=3",
              },
              options: [
                "The shop's front page",
                "Page 1, because he's new",
                "Rye bread, page 3",
              ],
              answer: 2,
              why: "Everything the server needs to know is in the address, so whoever opens it asks for the same thing. That's why a good search page puts your choices there",
            },
            {
              kind: "read",
              title: "Read the name backwards",
              body: "Somebody pays for `bakery.example`, and only they decide what stands in front of it, like `shop.bakery.example`. So the owner is at the end of the name, right before the first single `/`. In `bakery.example.win.example` that's `win.example`, and the bakery has nothing to do with it. Some endings are two words, like `.co.id` or `.co.uk`. Then the owner is the word before those.",
            },
            {
              kind: "sort",
              title: "Is it your bank",
              question:
                "Your bank's site is mybank.example. Five messages, each with a link. Whose server does it open?",
              groups: ["Your bank", "A stranger"],
              items: [
                {
                  text: "Confirm your number: https://mybank.example.login.example",
                  group: 1,
                  why: "It starts right, but read the end: login.example owns it, and can put any words in front",
                },
                {
                  text: "Your statement is ready: https://my.mybank.example/2026/december",
                  group: 0,
                  why: "It ends in mybank.example. Only its owner can put my. in front of that",
                },
                {
                  text: "Unusual login: https://mybank-secure.example/check",
                  group: 1,
                  why: "A dash doesn't cut a name in two. mybank-secure.example is another name, and anyone could have bought it",
                },
                {
                  text: "You won a prize: https://mybank.example/win?gift=yes",
                  group: 0,
                  why: "It sounds fishy, but the name stops at the first single slash. What comes after can't change the owner",
                },
                {
                  text: "Read what people say: https://news.example/mybank.example",
                  group: 1,
                  why: "The name you trust is after the slash, so it's only a page on news.example",
                },
              ],
              hint: "Find the first single slash after https://. What are the last two parts right before it?",
            },
            {
              kind: "quiz",
              title: "Look at my cart",
              question:
                "Ana wants Budi to see what's in her cart. She sends him the address in her address bar, below. What does he see?",
              code: { lang: "text", src: "https://bakery.example/cart" },
              options: [
                "His own cart, or an empty one",
                "Ana's cart, with her cakes in it",
                "An error, because the page is private",
              ],
              answer: 0,
              why: "The address says cart, not whose. Who's asking travels next to the address, in a part of the request you'll meet later. So the same link can show two people two things",
            },
          ],
        },
        {
          slug: "dns",
          title: "Finding the computer",
          summary: "Why a site can work on one phone and not on another",
          minutes: 7,
          blocks: [
            {
              kind: "read",
              title: "A name and a number",
              body: "Names are for people. Computers find each other by number, the IP address, like `203.0.113.7`. So first your browser needs the number that belongs to the name, and it asks DNS, the phone book of the internet. A phone book has the bakery's number, not its bread. And because asking takes time, the number is written down for a while.",
              figure: "moved",
            },
            {
              kind: "quiz",
              title: "The phone book is gone",
              question:
                "Your internet provider's DNS breaks for an hour. The rest of your connection is fine. Can you open a site you've never been to?",
              options: [
                "Yes, the site's own server is fine",
                "Yes, but without the photos",
                "No, your browser can't find out where it is",
              ],
              answer: 2,
              why: "The server is up and so is your connection, but the name leads nowhere. A site you opened a minute ago may still work, because its number is written down",
            },
            {
              kind: "quiz",
              title: "New paint",
              question:
                "A shop gets a completely new design. It stays on the same server. What has to change in DNS?",
              options: [
                "Nothing",
                "The number, or people keep the old design",
                "The pages, DNS needs the new ones",
              ],
              answer: 0,
              why: "DNS only knows which number belongs to the name, and that's still the same. The pages are on the server, and only there",
            },
            {
              kind: "quiz",
              title: "Still the old one",
              question:
                "A shop moved to a new server at noon, and its number may be kept for one hour. At five, Budi says he still sees the old shop. His tab has been open since the morning. What should he try first?",
              options: [
                "Wait until tomorrow, DNS takes days",
                "Reload the page",
                "Ask the shop for another name",
              ],
              answer: 1,
              why: "Notes from before noon ran out hours ago. But his browser hasn't asked for anything since the morning, and a page on the screen doesn't change by itself",
            },
            {
              kind: "essay",
              title: "Moving day",
              question:
                "A friend moves their shop to a new server on Monday at noon. They changed the number in DNS, and it may be kept for a day. At one o'clock they want to switch the old server off to save money. What goes wrong, for whom, and what should they do instead?",
              points: [
                "Some people's phones or internet providers still have the old number written down",
                "Those people end up at the old server, so with that one off the shop doesn't open for them, while it works for others",
                "Keep the old server on until the old number has run out, here about a day after the change",
              ],
              sample:
                "The number changed in DNS, but not on every phone. Anyone who opened the shop this morning may still have the old number, and it's good for a day. They'd go to a server that's off and see nothing, while the shop works fine for your friend. So leave the old server on until Tuesday afternoon. Then nobody has the old number anymore.",
            },
          ],
        },
        {
          slug: "get-and-post",
          title: "What kind of request",
          summary: "Some requests only look, others change something",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "Look, or hand something over",
              body: "Every request starts with a word that says what you want. `GET` means: show me, and change nothing. `POST` means: take this and do something with it. It's the difference between looking in the bakery's window and handing over an order. You can look ten times. Order ten times, and you get ten cakes.",
              figure: "twice",
              code: {
                lang: "text",
                src: "GET /cakes?sort=price\n\nPOST /orders\ncake=lemon&count=1",
              },
            },
            {
              kind: "quiz",
              title: "Send it again?",
              question:
                "You just ordered, and you reload the page. The browser stops and asks: do you want to send the form again? Why doesn't it ask that on other pages?",
              options: [
                "This request changes something, so sending it twice may order twice",
                "This page is bigger, so a reload takes longer",
                "The shop asked for it, to keep you on the page",
              ],
              answer: 0,
              why: "Most pages come from a GET, and looking again hurts nobody. This one came from a POST, and the browser can't know if twice is what you want",
            },
            {
              kind: "sort",
              title: "GET or POST",
              question: "Which kind of request fits each of these?",
              groups: ["GET", "POST"],
              items: [
                {
                  text: "You tap the heart under a photo",
                  group: 1,
                  why: "It's one tap, but afterwards the photo has one more like, for everyone",
                },
                {
                  text: "You search for lemon cake and open page 3",
                  group: 0,
                  why: "You typed something and sent it, but nothing is different afterwards. You only looked",
                },
                {
                  text: "You log out on a computer in a library",
                  group: 1,
                  why: "There's almost nothing to see, but the server now says no to a login it said yes to before",
                },
                {
                  text: "You open your own list of old orders",
                  group: 0,
                  why: "Only you may see it, but private isn't the question. The list is the same before and after",
                },
                {
                  text: "You download last month's invoice again",
                  group: 0,
                  why: "A file lands on your laptop, but nothing changes at the shop",
                },
                {
                  text: "You put a cake in your cart, without paying",
                  group: 1,
                  why: "No money yet, but the shop remembers one more thing than before",
                },
              ],
              hint: "Ask this about each one: is something different afterwards, on the site itself?",
            },
            {
              kind: "quiz",
              title: "The password in the bar",
              question:
                "A login form sends its fields with GET, so they end up behind the ? in the address. The site has a lock in the address bar. Why is this still a bad idea?",
              options: [
                "GET requests go around the lock",
                "The password is saved wherever addresses are saved, like your history",
                "A password is too long for an address",
              ],
              answer: 1,
              why: "On the way it's safe. But addresses are kept in your history, in the server's records and in every link you copy. A POST carries its fields inside, not in the address",
            },
            {
              kind: "quiz",
              title: "The empty album",
              question:
                "A photo site has a Delete link under every photo, open to anyone. It's a plain link, so it sends a GET. One morning all photos are gone, and nobody clicked. Who did it?",
              options: [
                "DNS, when it threw away its old notes",
                "The server, which cleans up what nobody looks at",
                "A search engine that opened every link it found",
              ],
              answer: 2,
              why: "Programs follow links all day long, because a GET is supposed to change nothing. It wasn't the robot that broke the rule, it was the site",
            },
          ],
        },
        {
          slug: "status-codes",
          title: "What the number means",
          summary: "Tell a 404 from a 500, and know who has to act",
          minutes: 6,
          blocks: [
            {
              kind: "read",
              title: "Every answer has a number",
              body: "Every answer starts with a number, the status code. The first digit says how it went. With 2 it's fine, with 3 you have to look somewhere else. With 4 something's off with what was asked, with 5 it's the server's own problem. So a 404 is a real answer: someone looked, and didn't have it. No server, no number.",
              figure: "signs",
              code: {
                lang: "text",
                src: "200  here it is\n301  it moved, look there\n401  log in first\n403  not for you\n404  I don't have that\n500  something broke here\n503  too busy right now",
              },
            },
            {
              kind: "quiz",
              title: "Can't be reached",
              question:
                "Your browser says: this site can't be reached. There's no number anywhere. What do you know?",
              options: [
                "The page was deleted",
                "No answer came back",
                "The site's code has a mistake in it",
              ],
              answer: 1,
              why: "A deleted page would be a 404, and a mistake in the code a 500. Both are answers. This message is from your browser, because nobody else said anything",
            },
            {
              kind: "sort",
              title: "Who has to do something",
              question: "Who can fix each of these?",
              groups: ["The visitor", "The site's team"],
              items: [
                {
                  text: "404, after you typed the address over from a poster",
                  group: 0,
                  why: "Type it again first. One wrong letter asks for a page that never existed",
                },
                {
                  text: "404, on a link in the site's own menu",
                  group: 1,
                  why: "You did nothing odd. The menu asks for a page that isn't there, so the menu is wrong",
                },
                {
                  text: "500, but only for people with an apostrophe in their name",
                  group: 1,
                  why: "O'Neil is a fine name. A 5 at the start says the code tripped over it, not the person",
                },
                {
                  text: "401, on your own orders, a month after you last logged in",
                  group: 0,
                  why: "Nothing is broken. Logging in again is all it takes",
                },
                {
                  text: "503, a minute after concert tickets went on sale",
                  group: 1,
                  why: "Asking was fine, there were only too many people. Making room is a job at the other end",
                },
              ],
              hint: "Look at the first digit, then ask: where did this address come from?",
            },
            {
              kind: "quiz",
              title: "A friendly lie",
              question:
                "A page says: sorry, this product is gone. But it comes with the number 200. Who gets this wrong?",
              options: [
                "You, when you read it",
                "Nobody, the number is only decoration",
                "A search engine, which keeps showing it to people",
              ],
              answer: 2,
              why: "People read the words, programs read the number. With 200 a search engine thinks there's a good page here. A 404 tells both the same thing",
            },
            {
              kind: "quiz",
              title: "Moved out",
              question:
                "An old link leads to a page that now answers with 301 and a new address. What do you notice?",
              options: [
                "An error page with 301 on it",
                "The page opens, and the address bar shows another address",
                "The old page, a little out of date",
              ],
              answer: 1,
              why: "A 301 is a note for the browser: ask over there. It sends a second request by itself, so all you see is the right page. That's why a shop that renames a page leaves a 301 behind",
            },
          ],
        },
        {
          slug: "headers",
          title: "Notes on the envelope",
          summary: "The lines that travel along with every message",
          minutes: 7,
          blocks: [
            {
              kind: "read",
              title: "Outside and inside",
              body: "Around every request and every answer are a few lines you never see: the headers. They're the notes on an envelope. Which site you want, which language you read. And on the answer: what's inside. The browser goes by that note, not by a look in the envelope. After the empty line comes the content itself.",
              code: {
                lang: "text",
                src: "GET /menu HTTP/1.1\nHost: bakery.example\nAccept-Language: id\n\n\nHTTP/1.1 200 OK\nContent-Type: text/html\n\n<h1>Our menu</h1>",
              },
            },
            {
              kind: "quiz",
              title: "Raw text",
              question:
                "You open a page and see <h1>Our menu</h1> on the screen, exactly like that, instead of a big title. The file itself is fine. What went wrong?",
              options: [
                "The answer said Content-Type: text/plain",
                "The photos on the page didn't arrive",
                "The request didn't say which language you read",
              ],
              answer: 0,
              why: "The note says plain text, so the browser shows plain text, letter by letter. The same file with text/html is a page",
            },
            {
              kind: "quiz",
              title: "Ten shops, one server",
              question:
                "Ten small shops share one server, so DNS gives the same number for all ten names. How does the server know which shop you want?",
              options: [
                "It sends all ten, and your browser picks one",
                "Your browser puts the name in the Host header",
                "It can't, so ten shops always need ten servers",
              ],
              answer: 1,
              why: "The number only brings you to the building. The name on the envelope says for whom",
            },
            {
              kind: "sort",
              title: "Header or content",
              question: "An online newspaper. Where does each of these belong?",
              groups: ["A header", "The content"],
              items: [
                {
                  text: "This answer may be kept for ten minutes",
                  group: 0,
                  why: "It's about the message, for whoever carries or keeps it. No reader needs to see it",
                },
                {
                  text: "This story was last updated at nine this morning, says the line under its title",
                  group: 1,
                  why: "It sounds like a note about the page, but it's printed on it, for you to read",
                },
                {
                  text: "The visitor uses Firefox on Android",
                  group: 0,
                  why: "Nobody typed that. The browser adds it to each request by itself",
                },
                {
                  text: "The comment Budi just wrote and sent",
                  group: 1,
                  why: "It travels to the server, not from it, but it's the thing being sent, not a note about it",
                },
                {
                  text: "This login belongs to Ana",
                  group: 0,
                  why: "The browser shows who's asking next to every request. This note has a name of its own: the cookie",
                },
              ],
              hint: "Is it what was sent, or a note about what was sent?",
            },
            {
              kind: "quiz",
              title: "In your language",
              question:
                "Budi opens a site for the very first time. It's in Indonesian. Ana opens the same address and it's in English. What's the simplest way that can work?",
              options: [
                "Each of them has another address without knowing it",
                "The site asked them on an earlier visit",
                "Their browsers say which language they like, in a header",
              ],
              answer: 2,
              why: "Accept-Language goes along with every request, from the first one on. Nobody has to ask or remember anything",
            },
            {
              kind: "quiz",
              title: "No robots please",
              question:
                "A site wants no robots, so it refuses every request whose User-Agent header doesn't name a normal browser. Does that work?",
              options: [
                "Yes, a header can't be changed on the way",
                "No, a robot can write Chrome there just as well",
                "Yes, only real browsers can send headers",
              ],
              answer: 1,
              why: "Whoever sends a request writes its headers, like the sender's name on an envelope. They're useful, but they prove nothing",
            },
          ],
        },
        {
          slug: "https",
          title: "Sealed on the way",
          summary: "What the lock protects, and what it doesn't",
          minutes: 7,
          blocks: [
            {
              kind: "read",
              title: "A postcard or a locked box",
              body: "Your request passes through many hands: the café's wifi, your provider, cables under the sea. With `http` it's a postcard. Anyone on the way can read it, or change it. With `https` it's a locked box, and only the right server can open it. First your browser checks that the server can prove its name. That's what the lock in the address bar means.",
              figure: "sealed",
            },
            {
              kind: "sort",
              title: "What the café sees",
              question:
                "You're on a café's wifi, on a clinic's site with https. What can the owner of the wifi find out?",
              groups: ["They can see it", "Hidden"],
              items: [
                {
                  text: "That you're on the site of this clinic",
                  group: 0,
                  why: "The box has to go somewhere, so where it goes usually shows. DNS often gives the name away too",
                },
                {
                  text: "Which illness you look up there",
                  group: 1,
                  why: "That's in the page and in the rest of the address, and both travel inside the box",
                },
                {
                  text: "The part of the address after the name, like /results/ana",
                  group: 1,
                  why: "You see it in your address bar, but it travels inside the request. Only the name is needed on the outside",
                },
                {
                  text: "That you were busy on it for twenty minutes",
                  group: 0,
                  why: "Nobody can open the boxes, but anyone who carries them can count them",
                },
                {
                  text: "The password you log in with",
                  group: 1,
                  why: "It's content, like the page itself, and it's sealed before it leaves your phone",
                },
              ],
              hint: "Do the people who carry the box need to know this to deliver it?",
            },
            {
              kind: "quiz",
              title: "Not private",
              question:
                "On hotel wifi, your browser stops and warns that the connection to your mail isn't private. What did it notice?",
              options: [
                "The hotel's wifi has no password",
                "Someone else is logged in to your mail",
                "Whoever answered couldn't prove it's your mail's server",
              ],
              answer: 2,
              why: "The name was right, the proof wasn't. Maybe the hotel's login page got in between, maybe someone is pretending. Either way, don't type your password there",
            },
            {
              kind: "quiz",
              title: "Only a menu",
              question:
                "A café's site shows the menu and its phone number. Nobody logs in, nobody pays. The owner says: https is no use here. What's missing in that thought?",
              options: [
                "Someone on the way can also change a page, like the phone number",
                "Without https the site can't have photos",
                "Nothing, the lock is only for passwords and money",
              ],
              answer: 0,
              why: "A postcard can be read, and it can be rewritten. With https, what arrives is what the server sent",
            },
            {
              kind: "essay",
              title: "But it had a lock",
              question:
                "Your uncle got a message about a parcel. The link went to post-parcels.example, and he typed in his card number there. The real post office is post.example. He says: it had https and a lock, so it must be safe. Explain what the lock did for him, what it didn't, and what he should have looked at.",
              points: [
                "The lock means that nobody on the way could read or change what he sent, and that he was really connected to the site with that name",
                "It says nothing about whether the owner is honest, because anyone can get a lock for a name they own, scammers too",
                "He should have read the name in the address: post-parcels.example isn't post.example",
              ],
              sample:
                "The lock did its job: nobody on the way could read your card number, and it went straight to post-parcels.example. But that's a scammer's own site. Anyone who buys a name gets a lock for it, so a lock never says that the owner is honest. Look at the name first. The post office is post.example, and post-parcels.example is somebody else's. Call your bank and block the card.",
            },
          ],
        },
        {
          slug: "checkpoint-basic",
          title: "Opening day",
          summary: "Find out what's wrong with a shop, message by message",
          minutes: 12,
          checkpoint: true,
          blocks: [
            {
              kind: "read",
              title: "Sari's cake shop",
              body: "Sari bakes, and since last night she has a site: `sari-cakes.example`. This morning she put it on a flyer, and now her phone won't stop buzzing. For some customers it works, for others it doesn't. She has no idea where to start. You do.",
            },
            {
              kind: "sort",
              title: "Seven messages",
              question:
                "Sari forwards what customers wrote. For each one: which step of opening the page went wrong?",
              groups: ["Finding it", "First answer", "One part"],
              items: [
                {
                  text: "My phone says it doesn't know any site called sari-cakes.example",
                  group: 0,
                  why: "Nobody was asked for a page yet. The name didn't lead to a number",
                },
                {
                  text: "All good, but the lemon cake is a broken icon",
                  group: 2,
                  why: "The page is there and one photo isn't. Every photo is a request of its own",
                },
                {
                  text: "I get 503, and nothing else",
                  group: 1,
                  why: "A number means the server was reached and spoke. It only had no page to give",
                },
                {
                  text: "I just opened it and see last week's page. My wife sees the new one",
                  group: 0,
                  why: "The site moved last night. This phone still has the old number written down, so it asks at the wrong place",
                },
                {
                  text: "It's all black text on white, like a letter",
                  group: 2,
                  why: "The words came in. The file with the colors and the layout is what's missing",
                },
                {
                  text: "I see <h1>Sari's cakes</h1> and lots of other code",
                  group: 1,
                  why: "All the text arrived, but the note on the envelope says it's plain text instead of a page",
                },
                {
                  text: "The order button looks fine, but pressing it does nothing",
                  group: 2,
                  why: "What you see is here. The code behind the button comes in a file of its own",
                },
              ],
              hint: "Was the right server reached? If so, did the text of the page come in as a page?",
            },
            {
              kind: "essay",
              title: "Is the site down",
              question:
                "A customer writes: your site is down! I typed sari-cakes.example/lemmon from your flyer and it says 404. Sari wants to call the company that runs her server. The page is really called /lemon. Write her what the 404 tells you, and what she can do so the flyer works after all.",
              points: [
                "The site isn't down: a 404 is an answer from her server, which looked and has no page with that address",
                "The address on the flyer has a typo, so there's nothing for the server company to fix",
                "Let /lemmon send people on to /lemon (a 301), or make the page work at that address too, because the flyers are already out",
              ],
              sample:
                "Your site is up. A 404 comes from your own server: it looked for a page called lemmon and doesn't have one. The flyer has a typo, so the server company can't help. You can't reprint what's already out there, so make /lemmon answer with a 301 that sends people to /lemon. Then the flyer just works.",
            },
            {
              kind: "quiz",
              title: "Four lemon cakes",
              question:
                "The order button is a plain link to /order?cake=lemon. One customer has four orders. He says he ordered once and opened the page again a few times from his history. What does Sari have to change?",
              options: [
                "Let the button send a POST, and only make orders from those",
                "Put https in front of the address of the order page",
                "Answer the second visit with a 404",
              ],
              answer: 0,
              why: "A link sends a GET, and opening an address again should change nothing. An order changes something, so it needs a request that doesn't happen by looking",
            },
            {
              kind: "essay",
              title: "Her cousin's advice",
              question:
                "Sari's cousin says: leave https off. Nobody pays on your site, they only send a name, an address and a phone number, and pick up the cake in cash. Tell Sari what could happen to a customer who orders on a café's wifi, and give one more reason to turn https on.",
              points: [
                "Without https, someone on the same network or on the way can read the name, address and phone number",
                "One more real reason, such as: someone on the way can change what the customer sees or sends, or the customer can't be sure it's really Sari's server",
              ],
              sample:
                "Without https an order is a postcard. Whoever runs the café's wifi can read who the customer is, where they live and their phone number, and that's private even without a payment. They could also change the page on the way, like putting another phone number on it, and neither you nor the customer would notice. So turn it on.",
            },
          ],
        },
      ],
    },
  ],
})

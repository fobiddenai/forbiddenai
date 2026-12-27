/**
 * Vanik's pages: one job a shop needs done, one page, in the words people search with.
 * Only write what the app does today. lib/site.ts, the sitemap and proxy.ts all follow this list.
 */
export type VanikPage = {
  slug: string;
  /** In links and the breadcrumb. */
  label: string;
  /** In search results. */
  title: string;
  description: string;
  heading: string;
  lede: string;
  lang?: "hi-Latn";
  image: { src: string; alt: string };
  steps: { title: string; body: string }[];
  points: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
  related: string[];
};

export const vanikHome = "https://vanik.forbiddenai.in";

export const vanikPromise = "Keep your Tally. Carry your business in your hand.";

export const tallyNotice =
  "Tally and TallyPrime are trademarks of Tally Solutions. Vanik is made by Forbidden AI and is not connected with Tally Solutions.";

const bill = { src: "/shots/vanik-bill.webp", alt: "A finished GST bill in Vanik with items, tax and total" };
const dues = { src: "/shots/vanik-dues.webp", alt: "List of customers who owe money in Vanik, in Gujarati" };
const start = { src: "/shots/vanik-home.webp", alt: "Vanik home screen in Marathi, with sales, stock, cash and reports" };

export const vanikPages: VanikPage[] = [
  {
    slug: "tally-on-mobile",
    label: "Tally on mobile",
    title: "Tally on mobile: bill on your phone, keep your Tally",
    description:
      "Use your phone with TallyPrime. Vanik brings in your items, customers and old bills, and sends every new sale, purchase and payment to Tally over your Wi-Fi.",
    heading: "Tally in the office. Your business on mobile.",
    lede: "Your accountant keeps working in TallyPrime. You make bills, see udhaar and check stock on your phone, and the entries reach Tally by themselves.",
    image: start,
    steps: [
      { title: "Open your company in TallyPrime", body: "Keep it open on the office computer, with your phone on the same Wi-Fi. Vanik finds it." },
      { title: "Bring in what you have", body: "Items, customers and dues come across, so you don’t type them again. Bringing them in changes nothing in Tally." },
      { title: "Work from your phone", body: "Make a bill at the counter, in the godown or on the road. Without internet too." },
      { title: "Tally gets the entries", body: "When the phone is back on the same Wi-Fi, sales, purchases, payments, returns and expenses go to Tally by themselves." },
    ],
    points: [
      { title: "Your bill numbers carry on", body: "Vanik asks Tally for the last bill number and continues from there." },
      { title: "Old bills, without opening Tally", body: "Bring the bills of past years to your phone to look up, and send a customer a copy as a PDF." },
      { title: "Your accountant changes nothing", body: "They check the books and file returns in Tally, the way they do now." },
      { title: "What it doesn’t do", body: "It isn’t a live view of Tally from anywhere: both must be on the same Wi-Fi to exchange entries. What someone changes in Tally doesn’t come back to the phone." },
    ],
    faqs: [
      { question: "Does Vanik replace Tally?", answer: "It doesn’t have to. Vanik is where the owner and the shop work, on a phone. Tally stays where the accountant works. Entries go from Vanik to Tally." },
      { question: "Can I use TallyPrime itself on my phone?", answer: "Vanik doesn’t run Tally on the phone. It is its own app, which reads from the TallyPrime on your computer and sends entries to it." },
      { question: "Do I need internet?", answer: "Not for billing. To exchange entries, the phone and the computer with TallyPrime need to be on the same Wi-Fi." },
      { question: "Will the same bill be entered twice in Tally?", answer: "Vanik remembers what it has sent. Make new bills only in Vanik, so that two bills never get the same number." },
    ],
    related: ["gst-billing-app", "udhar-khata", "stock-register"],
  },
  {
    slug: "gst-billing-app",
    label: "GST billing",
    title: "GST billing app for shops: CGST, SGST and IGST worked out",
    description:
      "Make a GST bill on your phone in a few taps, even without internet. Vanik picks CGST and SGST or IGST, prints or shares a PDF, and sums up GST for your CA.",
    heading: "A GST bill, made at the counter.",
    lede: "Pick the customer and the items. Vanik works out the tax and gives you a bill to print or send on WhatsApp.",
    image: bill,
    steps: [
      { title: "Pick the customer", body: "The last bill can be filled in for you, at today’s prices, with the old amount pending in view." },
      { title: "Add the items", body: "Search by name or brand and type how much. Agreed discounts come off by themselves." },
      { title: "Check the total", body: "CGST with SGST, or IGST, is chosen from the state. The total goes to the nearest rupee." },
      { title: "Print or share", body: "An A4 PDF with your bank details and terms, in the language you choose for bills." },
    ],
    points: [
      { title: "Registered, composition or neither", body: "Tax invoice, bill of supply or plain invoice: the right one for your business." },
      { title: "e-way bill and e-invoice files", body: "Vanik makes the file to upload on the government’s site, then keeps the number and QR code with the bill." },
      { title: "Bills by weight, piece or size", body: "Made for real counters: auto parts, hardware, and steel by weight or by the rod." },
      { title: "Ready for your CA", body: "GST on sales and purchases for the month, with an Excel file for your accountant." },
    ],
    faqs: [
      { question: "Does the app work without internet?", answer: "Yes. Your books are kept on your phone, so billing carries on when the network doesn’t." },
      { question: "Can I make a bill if I’m not registered for GST?", answer: "Yes. Choose “not registered” when you set up, and Vanik makes plain invoices without tax." },
      { question: "How does it choose between CGST with SGST and IGST?", answer: "From the state of your business and the place of supply. The same state means CGST and SGST; another state means IGST." },
      { question: "Can I change a bill after saving it?", answer: "No. A saved bill can be cancelled, and goods that come back get a credit note, so your books always show what happened." },
    ],
    related: ["tally-on-mobile", "whatsapp-orders", "bill-banane-wala-app"],
  },
  {
    slug: "udhar-khata",
    label: "Udhar khata",
    title: "Udhar khata app: who owes you, with WhatsApp reminders",
    description:
      "An udhar khata that fills itself from your bills. See who owes how much and since when, take payments, and send a reminder from your own WhatsApp.",
    heading: "Udhar khata that writes itself.",
    lede: "Every bill on udhaar adds to the customer’s account. Every payment brings it down. You see who owes what, and since when.",
    image: dues,
    steps: [
      { title: "Bring in old dues", body: "Type them, or bring them from Tally or an Excel file." },
      { title: "Bill as usual", body: "Leave a bill unpaid, or part paid, and the rest goes to the customer’s khata." },
      { title: "Remind on WhatsApp", body: "Vanik writes the message with the amount. It goes from your own WhatsApp, when you send it." },
      { title: "Take the payment", body: "Cash or bank, full or part. The balance changes at once." },
    ],
    points: [
      { title: "Suppliers too", body: "What you owe is kept the same way, with your purchases." },
      { title: "A limit for each customer", body: "Vanik warns you when a customer would owe more than you agreed. It never blocks the sale." },
      { title: "Returns settle themselves", body: "When goods come back, udhaar, stock and GST are corrected together." },
      { title: "Your khata stays with you", body: "It is kept on your phone, and you can save it to a file and lock that file with a code." },
    ],
    faqs: [
      { question: "What is the difference between a khata book app and Vanik?", answer: "In a khata book you write each amount yourself. In Vanik the khata comes from your bills and payments, next to stock, GST and cash." },
      { question: "Does Vanik message my customers by itself?", answer: "No. It prepares the reminder and opens your WhatsApp. You decide whether to send it." },
      { question: "Can I add udhaar from before I used Vanik?", answer: "Yes. Enter the old amount for each customer, or bring in the list from Tally or Excel." },
    ],
    related: ["gst-billing-app", "tally-on-mobile", "whatsapp-orders"],
  },
  {
    slug: "stock-register",
    label: "Stock register",
    title: "Stock register app for shops: stock that follows your bills",
    description:
      "A stock register on your phone that updates with every sale, purchase and return. See what is running low and what each item earns. Works without internet.",
    heading: "A stock register you don’t have to fill.",
    lede: "Count each item once. After that, purchases add to it, sales take from it, and you see what is left.",
    image: start,
    steps: [
      { title: "Bring in your items", body: "From TallyPrime or an Excel file, with brand, unit, price, HSN code and stock." },
      { title: "Count once", body: "Put in what is on the shelf today." },
      { title: "Buy and sell", body: "Every bill and every return moves the stock by itself." },
      { title: "Reorder in time", body: "Items that are running low are in one list." },
    ],
    points: [
      { title: "Warned before you oversell", body: "Vanik tells you when a bill has more than you have in stock." },
      { title: "Whole brands at once", body: "When a company changes its rates, move all prices of that brand together." },
      { title: "Profit on each item", body: "From what you paid and what you sold it for, with GST kept out of it." },
      { title: "Units that fit your trade", body: "Pieces, kilos, tons and more, with models or sizes under an item." },
    ],
    faqs: [
      { question: "Can I bring my stock list from Tally?", answer: "Yes. Straight from TallyPrime on the same Wi-Fi, or from the Stock Summary exported to Excel." },
      { question: "Will it stop a sale when stock is short?", answer: "No. It warns you and lets you decide, because the shelf is sometimes ahead of the register." },
      { question: "Does it work for auto parts and hardware shops?", answer: "Yes. It handles long lists with brands, models and sizes, and bills with many lines." },
    ],
    related: ["gst-billing-app", "tally-on-mobile", "udhar-khata"],
  },
  {
    slug: "whatsapp-orders",
    label: "WhatsApp orders",
    title: "WhatsApp order to bill: paste the message, get the bill",
    description:
      "A customer sends an order on WhatsApp. Paste the message into Vanik and it finds the items and quantities for the bill, in English or Indian languages.",
    heading: "From WhatsApp order to bill.",
    lede: "“10 seat cover, 5 horn.” Copy the message, paste it into Vanik, and the lines of the bill are there to check.",
    image: bill,
    steps: [
      { title: "Copy the order", body: "The customer’s message, just as they wrote it." },
      { title: "Paste it into a bill", body: "Vanik matches each line with your own items and reads the quantity." },
      { title: "Check it", body: "Lines it isn’t sure of are marked, and you choose the item. Nothing is guessed behind your back." },
      { title: "Send the bill", body: "Share the PDF in the same chat." },
    ],
    points: [
      { title: "In the customer’s own words", body: "Orders can be in English, Hindi, Marathi, Gujarati and other Indian scripts, or a mix." },
      { title: "Read on your phone", body: "The message is matched on the phone itself, so it works without internet." },
      { title: "Their price, their discount", body: "What you agreed with that customer is taken off by itself." },
      { title: "Fewer wrong items", body: "You see the customer’s line next to the item before the bill is saved." },
    ],
    faqs: [
      { question: "Does Vanik read my WhatsApp chats?", answer: "No. It only sees the message you paste." },
      { question: "Can it read a photo of a handwritten order?", answer: "Not yet. Today it reads typed messages." },
      { question: "What if two items have nearly the same name?", answer: "The line is marked, and you pick the right one before the bill is saved." },
    ],
    related: ["gst-billing-app", "stock-register", "udhar-khata"],
  },
  {
    slug: "bill-banane-wala-app",
    label: "Bill banane wala app",
    title: "Bill banane wala app: GST bill, udhar aur stock phone par",
    description:
      "Dukan ke liye bill banane wala app. GST bill ya bina GST ka bill, udhar khata, stock aur roz ka hisab, bina internet ke bhi. Tally ke saath bhi chalta hai.",
    heading: "Dukan ka hisab, ab phone par.",
    lede: "Bill banaiye, udhar dekhiye, stock aur roz ka cash sambhaliye. Internet na ho tab bhi.",
    lang: "hi-Latn",
    image: bill,
    steps: [
      { title: "Dukan ki jaankari daliye", body: "Naam, state aur GSTIN. GST number nahi hai to bhi chalega." },
      { title: "Maal ki list laiye", body: "Tally ya Excel se laiye, ya khud likhiye." },
      { title: "Bill banaiye", body: "Customer aur maal chuniye. CGST, SGST ya IGST Vanik khud nikalta hai." },
      { title: "WhatsApp par bhejiye", body: "Bill ka PDF print kijiye ya seedha customer ko bhejiye." },
    ],
    points: [
      { title: "Udhar yaad rehta hai", body: "Kis par kitna baaki hai aur kab se, sab ek list mein. Reminder aapke apne WhatsApp se jata hai." },
      { title: "Tally band nahi karna padega", body: "Aapke CA Tally mein kaam karte rahenge. Bill aap phone par banaiye; ek hi Wi-Fi par entry khud Tally mein chali jati hai." },
      { title: "Apni bhasha mein", body: "App Hindi, Marathi, Gujarati aur English mein hai." },
      { title: "Hisab aapke paas", body: "Saara hisab aapke phone mein rehta hai. Ek file mein backup bhi le sakte hain." },
    ],
    faqs: [
      { question: "GST bill kaise banaye?", answer: "Customer chuniye, maal aur quantity daliye. Vanik GST rate ke hisab se tax jod kar bill bana deta hai, jise aap print ya share kar sakte hain." },
      { question: "Kya bina GST number ke bill bana sakte hain?", answer: "Haan. Setup mein “registered nahi” chuniye. Bill bina tax ke banega." },
      { question: "Kya internet zaroori hai?", answer: "Nahi. Bill, udhar aur stock bina internet ke chalte hain." },
      { question: "App kab milega?", answer: "Vanik jald aa raha hai. Abhi download nahi hai. Is page par apna number dijiye, taiyar hote hi hum batayenge." },
    ],
    related: ["gst-billing-app", "udhar-khata", "tally-on-mobile"],
  },
];

export const vanikFaqs = [
  { question: "Is Vanik a replacement for Tally?", answer: "It doesn’t have to be. Vanik gives you your business on your phone, and your accountant can stay in TallyPrime. If you don’t use Tally, Vanik works by itself." },
  { question: "When can I get the app?", answer: "It is coming soon, and there is no download yet. Leave your number on this page and we’ll tell you when it’s ready." },
  { question: "Where are my books kept?", answer: "On your phone. You can save everything to one file, lock it with a code, and open it on a new phone." },
  { question: "Which languages does it have?", answer: "English, Hindi, Marathi and Gujarati, chosen separately for the app and for the bills you print." },
];

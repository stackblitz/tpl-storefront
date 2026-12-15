import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sunrise,
  Truck,
  X,
} from "lucide-react";
import { grinds, reviews, coffees, shop, guides, type Coffee } from "./content";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/fraunces/index.css";

type Line = { id: number; grind: string; qty: number; weeks?: number };
type Add = (
  coffee: Coffee,
  grind?: string,
  qty?: number,
  weeks?: number,
) => void;
const product = (id: number) => coffees.find((c) => c.id === id)!;
const links = (
  <>
    <a href="#shop">Shop Coffee</a>
    <a href="#guides">Brew Guides</a>
    <a href="#story">Our Story</a>
  </>
);
const logo = (
  <a href="#home" className="logo">
    {shop.name}
  </a>
);
const browse = (
  <a className="cta" href="#shop">
    Shop coffee <ArrowRight />
  </a>
);
function Frequency({
  weeks,
  choose,
  repeat = false,
}: {
  weeks: number;
  choose: (n: number) => void;
  repeat?: boolean;
}) {
  return (
    <select value={weeks} onChange={(e) => choose(Number(e.target.value))}>
      {!repeat && <option value="0">One-time purchase</option>}
      {[2, 3, 4].map((n) => (
        <option key={n} value={n}>
          Every {n} weeks
        </option>
      ))}
    </select>
  );
}
function More({ add }: { add: Add }) {
  const [weeks, choose] = useState(2);
  const [grind, set] = useState(grinds[0]);
  const [coffee, pick] = useState(0);
  const c = product(coffee);
  return (
    <>
      <section className="club">
        <div className="stack">
          <img src={"/" + c.id + ".webp"} alt={c.name} />
          <img src={"/" + c.id + ".webp"} alt="" />
        </div>
        <div>
          <small>
            <Sunrise /> Brimday subscriptions
          </small>
          <h2>Keep the coffee coming.</h2>
          <p>
            Get one fresh 12 oz bag with each delivery. Cancel before the next
            roast. Standard shipping rates apply.
          </p>
          <select
            aria-label="Subscription coffee"
            value={coffee}
            onChange={(e) => pick(Number(e.target.value))}
          >
            {coffees.map((c) => (
              <option value={c.id} key={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <div className="pick">
            <label>
              Grind
              <select value={grind} onChange={(e) => set(e.target.value)}>
                {grinds.map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </select>
            </label>
            <label>
              Delivery
              <Frequency weeks={weeks} choose={choose} repeat />
            </label>
          </div>
          <button className="cta" onClick={() => add(c, grind, 1, weeks)}>
            Subscribe · ${c.price} per bag <ArrowRight />
          </button>
        </div>
      </section>
      <section className="page">
        <div className="heading">
          <h2>From our regulars</h2>
        </div>
        <div className="grid">
          {coffees.slice(0, 3).map((c) => (
            <Review c={c} key={c.id} />
          ))}
        </div>
        <div className="features">
          <a href="#guides">
            <img src="/cup.webp" alt="" />
            <h2>
              Brew guides <ArrowRight />
            </h2>
            <p>Dial in a pour-over, French press or espresso.</p>
          </a>
          <a href="#story">
            <img src="/portland.svg" alt="" />
            <h2>
              Our story <ArrowRight />
            </h2>
            <p>From a Saturday market to a Portland roastery.</p>
          </a>
        </div>
      </section>
    </>
  );
}
function Hero() {
  return (
    <section className="hero">
      <div className="copy">
        <small>
          <Sunrise /> Portland, Oregon
        </small>
        <h1>
          Good coffee,
          <br />
          better days.
        </h1>
        <p>{shop.tagline}</p>
        {browse}
      </div>
      <div className="scene" aria-hidden="true">
        {[
          [3, 18, -48],
          [4, 72, 43],
          [11, 85, 85],
          [91, 19, 32],
          [91, 64, 35],
          [82, 86, -68],
          [42, 3, -73],
        ].map(([x, y, r]) => (
          <img
            key={`${x}-${y}`}
            className="bean"
            src="/bean.webp"
            alt=""
            style={{
              left: x + "%",
              top: y + "%",
              transform: "rotate(" + r + "deg)",
            }}
          />
        ))}
        <img className="pack berry" alt="" src="/1.webp" />
        <img className="pack lemon" alt="" src="/0.webp" />
      </div>
    </section>
  );
}
function link(c: Coffee) {
  return "#coffee/" + c.name.toLowerCase().replaceAll(" ", "-");
}
function Quick({ c, add }: { c: Coffee; add: Add }) {
  const [grind, set] = useState(grinds[0]);
  return (
    <div className="pick">
      <select
        aria-label={"Grind for " + c.name}
        value={grind}
        onChange={(e) => set(e.target.value)}
      >
        {grinds.map((g) => (
          <option key={g}>{g}</option>
        ))}
      </select>
      <button
        className="quick"
        aria-label={"Add " + c.name + " to cart"}
        onClick={() => add(c, grind)}
      >
        Add to cart <Plus size={17} />
      </button>
    </div>
  );
}
function Review({ c }: { c: Coffee }) {
  const [name, text] = reviews[c.id];
  return (
    <figure className="review">
      <small>★★★★★ · {c.name}</small>
      <blockquote>“{text}”</blockquote>
      <b>{name}</b>
    </figure>
  );
}
function Gallery({ c }: { c: Coffee }) {
  const [cup, set] = useState(false);
  return (
    <div>
      <div
        className={"photo " + (cup ? "cup" : "")}
        style={{ background: c.color }}
      >
        <img src={"/" + c.id + ".webp"} alt={c.name + " bag"} />
        {cup && <img src="/cup.webp" alt="Freshly brewed black coffee" />}
      </div>
      <div className="thumbs">
        {[false, true].map((b) => (
          <button
            key={String(b)}
            aria-label={b ? "Brewed coffee" : "Coffee bag"}
            aria-pressed={cup === b}
            onClick={() => set(b)}
            style={{ background: c.color }}
          >
            <img src={b ? "/cup.webp" : "/" + c.id + ".webp"} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
function Grid({ items, add }: { items: Coffee[]; add: Add }) {
  return (
    <div className="grid">
      {items.map((c) => (
        <article key={c.id}>
          <a href={link(c)}>
            <div className="photo" style={{ background: c.color }}>
              <span>{c.badge}</span>
              <img src={"/" + c.id + ".webp"} alt={c.name + " coffee bag"} />
            </div>
            <small>
              {c.roast}
              {c.roast === "Decaf" ? "" : " roast"}
            </small>
            <div className="row">
              <h3>{c.name}</h3>
              <b>${c.price}</b>
            </div>
            <p>{c.notes}</p>
          </a>
          <Quick c={c} add={add} />
        </article>
      ))}
    </div>
  );
}
function Listing({ add }: { add: Add }) {
  const [filter, set] = useState("All");
  const [sort, order] = useState("Featured");
  const items = coffees.filter((c) => filter === "All" || filter === c.roast);
  if (sort !== "Featured")
    items.sort((a, b) =>
      sort === "Low" ? a.price - b.price : b.price - a.price,
    );
  return (
    <section className="page">
      <h1>Shop coffee</h1>
      <div className="filters row">
        <div>
          {["All", ...new Set(coffees.map((c) => c.roast))].map((r) => (
            <button key={r} aria-pressed={filter === r} onClick={() => set(r)}>
              {r}
            </button>
          ))}
        </div>
        <select
          aria-label="Sort by"
          value={sort}
          onChange={(e) => order(e.target.value)}
        >
          <option>Featured</option>
          <option value="Low">Price: low to high</option>
          <option value="High">Price: high to low</option>
        </select>
      </div>
      <Grid items={items} add={add} />
    </section>
  );
}
function Stepper({ qty, set }: { qty: number; set: (n: number) => void }) {
  return (
    <div className="step">
      <button
        aria-label="Decrease quantity"
        disabled={qty === 1}
        onClick={() => set(qty - 1)}
      >
        <Minus />
      </button>
      {qty}
      <button aria-label="Increase quantity" onClick={() => set(qty + 1)}>
        <Plus />
      </button>
    </div>
  );
}
function Detail({ c, add }: { c: Coffee; add: Add }) {
  const [grind, choose] = useState("Whole bean");
  const [qty, set] = useState(1);
  const [weeks, frequency] = useState(0);
  return (
    <section className="page">
      <a className="back" href="#shop">
        <ArrowLeft /> All coffee
      </a>
      <div className="split">
        <Gallery c={c} />
        <div>
          <small>
            {c.origin} · {c.roast}
          </small>
          <h1>{c.name}</h1>
          <b>${c.price} / 12 oz</b>
          <p>{c.notes}</p>
          <p>{c.description}</p>
          <label>
            Grind
            <select value={grind} onChange={(e) => choose(e.target.value)}>
              {grinds.map((g) => (
                <option key={g}>{g}</option>
              ))}
            </select>
          </label>
          <label>
            Delivery
            <Frequency weeks={weeks} choose={frequency} />
          </label>
          <div className="row">
            <Stepper qty={qty} set={set} />
            <button className="cta" onClick={() => add(c, grind, qty, weeks)}>
              Add to cart · ${qty * c.price}
            </button>
          </div>
          <details>
            <summary>Roasting & delivery</summary>We roast twice a week and ship
            to US addresses. Allow 3–5 business days after roasting. Shipping
            costs ${shop.shipping} or is free on orders of $
            {shop.shippingThreshold} or more.
          </details>
        </div>
      </div>
      <div className="feedback">
        <h2>Customer review</h2>
        <Review c={c} />
      </div>
      <div className="heading">
        <h2>You might also like</h2>
      </div>
      <Grid
        items={coffees
          .filter((item) => item !== c)
          .sort(
            (x, y) => Number(y.roast === c.roast) - Number(x.roast === c.roast),
          )
          .slice(0, 3)}
        add={add}
      />
    </section>
  );
}
function Drawer({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current || (e.target as Element).closest("a"))
          close();
      }}
    >
      <div className="drawer">
        <div className="row">
          <h2>{title}</h2>
          <button aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function Find() {
  const [query, set] = useState("");
  const results = coffees.filter((c) =>
    [c.name, c.notes, c.origin, c.roast]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <input
        autoFocus
        type="search"
        aria-label="Search coffees"
        placeholder="Name, roast, origin or tasting note"
        value={query}
        onChange={(e) => set(e.target.value)}
      />
      {results.map((c) => (
        <a className="line" href={link(c)} key={c.id}>
          <img src={"/" + c.id + ".webp"} alt="" />
          {c.name}
          <ArrowRight />
        </a>
      ))}
      {!results.length && <p>No coffees found. Try “medium”.</p>}
    </>
  );
}
function Basket({
  lines,
  change,
}: {
  lines: Line[];
  change?: (i: number, n: number) => void;
}) {
  const total = lines.reduce((s, l) => s + product(l.id).price * l.qty, 0);
  const fee = total >= shop.shippingThreshold ? 0 : shop.shipping;
  if (!lines.length)
    return (
      <>
        <p>Your cart is empty.</p>
        {browse}
      </>
    );
  return (
    <>
      {lines.map(({ id, qty, grind, weeks }, i) => (
        <div className="line" key={id + grind + weeks}>
          <img src={"/" + id + ".webp"} alt="" />
          <div>
            <a href={link(product(id))}>{product(id).name}</a>
            <div>
              {grind} · 12 oz{weeks ? <div>Every {weeks} weeks</div> : null}
            </div>
            {change ? (
              <Stepper qty={qty} set={(n) => change(i, n)} />
            ) : (
              <>Qty: {qty}</>
            )}
          </div>
          <div>
            <b>${product(id).price * qty}</b>
            {change && (
              <button className="under" onClick={() => change(i, 0)}>
                Remove
              </button>
            )}
          </div>
        </div>
      ))}
      <p className="row">
        Subtotal <b>${total}</b>
      </p>
      <p className="row">
        Shipping <b>{fee ? "$" + fee : "Free"}</b>
      </p>
      <h3 className="row">
        Total <span>${total + fee}</span>
      </h3>
      {lines.some((l) => l.weeks) ? (
        <p>
          Recurring bags ship at the interval shown. Shipping applies to each
          future shipment. Cancel before the next roast.
        </p>
      ) : null}
      {change && (
        <a className="cta" href="#checkout">
          Checkout <ArrowRight />
        </a>
      )}
    </>
  );
}
function ServiceForm({ contact = false }: { contact?: boolean }) {
  const [sent, done] = useState(false);
  return sent ? (
    <p role="status">
      {contact ? "Thanks for your message." : "Thanks for joining the list."}{" "}
      Demo complete. No email was sent.
    </p>
  ) : (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // Submit to the support or newsletter service here before showing success.
        done(true);
      }}
    >
      <input
        type="email"
        aria-label="Email address"
        required
        placeholder="Email address"
      />
      {contact && (
        <label>
          How can we help?
          <textarea
            required
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? "" : "Enter a message.",
              )
            }
            rows={6}
          />
        </label>
      )}
      <button className="cta">
        {contact ? "Send message" : "Subscribe"} <ArrowRight />
      </button>
    </form>
  );
}
function Share() {
  const [status, set] = useState("");
  return (
    <>
      <button
        onClick={async () => {
          const url = location.origin + location.pathname;
          try {
            if (navigator.share)
              await navigator.share({ title: shop.name, url });
            else {
              await navigator.clipboard.writeText(url);
              set("Store link copied.");
            }
          } catch {
            set(url);
          }
        }}
      >
        Share on social <ArrowRight size={16} />
      </button>
      <span role="status">{status}</span>
    </>
  );
}
function Footer({ open }: { open: (s: string) => void }) {
  return (
    <footer>
      <div>
        {logo}
        <p>Portland, OR · Est. 2018</p>
        <Share />
      </div>
      <nav>{links}</nav>
      <div>
        {["Shipping & returns", "Contact us", "Privacy policy"].map((t) => (
          <button key={t} onClick={() => open(t)}>
            {t}
          </button>
        ))}
      </div>
      <div>
        <h3>Roaster notes</h3>
        <p>New coffees and brewing tips, once a month.</p>
        <ServiceForm />
      </div>
    </footer>
  );
}
function Checkout({ lines, clear }: { lines: Line[]; clear: () => void }) {
  const [done, set] = useState(false);
  const [address, review] = useState<string[]>([]);
  return (
    <section className="page order">
      <h1>{done ? "Thank you!" : "Checkout"}</h1>
      {!lines.length ? (
        <>
          <p>
            {done
              ? "Demo complete. No order was sent or payment taken."
              : "Your cart is empty."}
          </p>
          {browse}
        </>
      ) : (
        <div className="split checkout">
          <div>
            <h2>Your order</h2>
            <Basket lines={lines} />
            <button
              className="under"
              type="button"
              onClick={() => (location.hash = "shop")}
            >
              Continue shopping
            </button>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!address.length) {
                review(
                  Array.from(
                    e.currentTarget.querySelectorAll("input"),
                    (i) => i.value,
                  ),
                );
                window.scrollTo(0, 0);
                return;
              }
              // Replace the simulation with a server-validated order and payment before clearing the cart.
              clear();
              set(true);
              window.scrollTo(0, 0);
            }}
          >
            {address.length > 0 && (
              <>
                <h2>Review order</h2>
                <p className="demo">
                  Check delivery details and quantities before you confirm.
                </p>
                <h3>Ship to</h3>
                <p>
                  {address[1]}
                  <br />
                  {address[2]}
                  <br />
                  {address[3]}, {address[4]} {address[5]}
                  <br />
                  {address[0]}
                </p>
                <button
                  type="button"
                  className="under"
                  onClick={() => review([])}
                >
                  Edit details
                </button>
                <h3>Payment</h3>
                <p>Demo payment · No charge</p>
              </>
            )}
            <div hidden={!!address.length}>
              <h2>US delivery</h2>
              <p className="demo">
                Demo only. Use sample details. No payment required.
              </p>
              {[
                "Email",
                "Full name",
                "Street address",
                "City",
                "State",
                "ZIP code",
              ].map((s) => (
                <label key={s}>
                  {s}
                  <input
                    required
                    type={s === "Email" ? "email" : "text"}
                    pattern={s === "ZIP code" ? "[0-9]{5}" : ".*\\S.*"}
                  />
                </label>
              ))}
            </div>
            <p>
              <Truck size={18} /> Standard shipping · 3–5 business days after
              roasting
            </p>
            <button className="cta">
              {address.length ? "Place demo order" : "Review order"}{" "}
              <ArrowRight />
            </button>
          </form>
        </div>
      )}
    </section>
  );
}
function restore(): Line[] {
  try {
    return JSON.parse(localStorage.getItem("brimday") || "[]").filter(
      (l: Line) =>
        product(l.id) &&
        typeof l.grind === "string" &&
        Number.isSafeInteger(l.qty) &&
        l.qty > 0,
    );
  } catch {
    return [];
  }
}
export function App() {
  const [page, go] = useState(location.hash);
  const [panel, open] = useState("");
  const [cart, save] = useState(restore);
  useEffect(() => {
    const visit = () => {
      go(location.hash);
      window.scrollTo(0, 0);
      document.querySelector("main")?.focus({ preventScroll: true });
    };
    window.addEventListener("hashchange", visit);
    return () => window.removeEventListener("hashchange", visit);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem("brimday", JSON.stringify(cart));
    } catch {
      /* Storage may be disabled. */
    }
  }, [cart]);
  const add: Add = (c, grind = "Whole bean", qty = 1, weeks = 0) => {
    const line = cart.find(
      (l) => l.id === c.id && l.grind === grind && (l.weeks ?? 0) === weeks,
    );
    save(
      line
        ? cart.map((l) => (line === l ? { ...l, qty: l.qty + qty } : l))
        : [...cart, { id: c.id, grind, qty, weeks }],
    );
    open("Your cart");
  };
  const coffee = coffees.find((c) => page === link(c));
  return (
    <>
      <div className="notice">
        <Truck /> Free US shipping on orders ${shop.shippingThreshold}+
      </div>
      <header>
        <button className="menu" aria-label="Menu" onClick={() => open("Menu")}>
          <Menu />
        </button>
        <nav>{links}</nav>
        {logo}
        <div>
          <button aria-label="Search" onClick={() => open("Search")}>
            <Search />
          </button>
          <button aria-label="Open cart" onClick={() => open("Your cart")}>
            <ShoppingBag />
            <span>Cart</span> ({cart.reduce((s, l) => s + l.qty, 0)})
          </button>
        </div>
      </header>
      <main tabIndex={-1}>
        {coffee ? (
          <Detail key={coffee.id} c={coffee} add={add} />
        ) : page === "#checkout" ? (
          <Checkout lines={cart} clear={() => save([])} />
        ) : page === "#shop" ? (
          <Listing add={add} />
        ) : page === "#story" ? (
          <section className="page split story">
            <div>
              <small>
                <Sunrise />
                Portland, Oregon · Est. 2018
              </small>
              <h1>Our story</h1>
              <p>{shop.story}</p>
              <p>{shop.roasting}</p>
              {browse}
            </div>
            <img
              src="/portland.svg"
              alt="The Brimday sun over Mount Hood and a river through the pines"
            />
          </section>
        ) : page === "#guides" ? (
          <section className="page">
            <h1>Brew guides</h1>
            <div className="grid recipes">
              {guides.map(([name, timing, coffeeId, text]) => {
                const c = product(coffeeId);
                return (
                  <article key={name}>
                    <a href={link(c)} style={{ background: c.color }}>
                      <img src={"/" + c.id + ".webp"} alt="" />
                      <div>
                        <small>Our pick</small>
                        <strong>{c.name}</strong>
                      </div>
                      <ArrowRight />
                    </a>
                    <small>{timing}</small>
                    <h2>{name}</h2>
                    <p>{text}</p>
                  </article>
                );
              })}
            </div>
          </section>
        ) : (
          <>
            <Hero />
            <section className="page">
              <div className="row heading">
                <h2>Best sellers</h2>
                <a href="#shop">
                  View all coffee <ArrowRight />
                </a>
              </div>
              <Grid items={coffees.slice(0, 3)} add={add} />
            </section>
            <More add={add} />
          </>
        )}
      </main>
      <Footer open={open} />
      {panel && (
        <Drawer title={panel} close={() => open("")}>
          {panel === "Shipping & returns" ? (
            <>
              <h3>US delivery</h3>
              <p>
                We roast on Mondays and Thursdays. Allow 3–5 business days after
                roasting. Shipping is ${shop.shipping} per shipment, free from $
                {shop.shippingThreshold}.
              </p>
              <h3>Returns</h3>
              <p>
                We cannot restock coffee. For a damaged or incorrect bag, send
                us the order number within 14 days for a replacement.
              </p>
              <button className="under" onClick={() => open("Contact us")}>
                Contact us
              </button>
            </>
          ) : panel === "Contact us" ? (
            <>
              <p>
                Questions about coffee, delivery or a subscription? Include your
                order number if you have one. Use sample details in this demo.
              </p>
              <ServiceForm contact />
            </>
          ) : panel === "Privacy policy" ? (
            <>
              <h3>Local storage</h3>
              <p>
                This demo saves the coffee, grind, quantity and delivery
                schedule in this browser. Remove items from your cart or clear
                site data to delete them.
              </p>
              <h3>Forms</h3>
              <p>
                Contact, newsletter and checkout details stay on this page. The
                store does not transmit or save them. No payment is collected.
              </p>
            </>
          ) : panel === "Menu" ? (
            <nav>{links}</nav>
          ) : panel === "Search" ? (
            <Find />
          ) : (
            <Basket
              lines={cart}
              change={(i, n) =>
                save(
                  cart
                    .map((l, j) => (j === i ? { ...l, qty: n } : l))
                    .filter((l) => l.qty),
                )
              }
            />
          )}
        </Drawer>
      )}
    </>
  );
}

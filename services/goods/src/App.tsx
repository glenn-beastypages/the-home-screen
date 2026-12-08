import {
  Component,
  useCallback,
  useEffect,
  useState,
  useRef,
  type ErrorInfo,
  type ReactNode,
} from "react";
import {
  ArrowLeftRight,
  ArrowRight,
  Bell,
  Compass,
  Heart,
  Home as HomeIcon,
  MessageCircle,
  Plus,
  Search,
  UserRound,
  X,
  WifiOff,
} from "lucide-react";
import {
  api,
  appBase,
  withBase,
  sessionChangeKey,
  withoutBase,
  type Conversation,
  type Notice,
  type Page,
  type Profile,
} from "./api";
import { AppContext, Avatar, Empty, Link, Loading } from "./ui";
import {
  Home,
  Explore,
  ItemPage,
  SellerPage,
  SavedSearches,
} from "./marketplace";
import { Inventory, ListingEditor } from "./inventory";
import { Trades, TradePage } from "./trades";
import { AuthPage, ProfilePage, SettingsPage } from "./account";
import { Inbox, Notifications } from "./communication";
import { Admin } from "./admin";
import { CONCIERGE_PATH, ManagedResale, ResaleQueue } from "./resale";
import { Orders, OrderPage } from "./purchases";
import { initNativeNavigation } from "./platform";
import {
  continueSharedSession,
  endedOnPages,
  sharedSessionReady,
} from "./identity";

import { PracticeStart, PracticeDetail } from "./practice";

function AppRoute({ route }: { route: string }) {
  const path = route.split("?")[0].replace(/\/$/, "") || "/";
  if (path === "/") return <Home />;
  if (path === "/explore") return <Explore />;
  if (path === "/favorites") return <Explore favorites />;
  if (path === "/saved-searches") return <SavedSearches />;
  if (path.startsWith("/items/"))
    return <ItemPage id={decodeURIComponent(path.slice(7))} />;
  if (path.startsWith("/sellers/"))
    return <SellerPage id={decodeURIComponent(path.slice(9))} />;
  if (path === "/sell") return <Inventory />;
  if (path === "/sell/new") return <ListingEditor />;
  if (path.startsWith("/sell/"))
    return <ListingEditor id={decodeURIComponent(path.slice(6))} />;
  const start = path.match(
    /^\/practice\/new\/(purchase|message|trade)\/([^/]+)$/,
  );
  if (start)
    return (
      <PracticeStart
        kind={start[1] as "purchase" | "message" | "trade"}
        id={start[2]}
      />
    );
  if (path.startsWith("/practice/"))
    return <PracticeDetail id={path.slice(10)} />;
  if (path === "/orders") return <Orders />;
  if (path.startsWith("/orders/"))
    return <OrderPage id={decodeURIComponent(path.slice(8))} />;
  if (path === "/trades") return <Trades />;
  if (path.startsWith("/trades/"))
    return <TradePage id={decodeURIComponent(path.slice(8))} />;
  if (path === "/inbox") return <Inbox />;
  if (path.startsWith("/inbox/"))
    return <Inbox id={decodeURIComponent(path.slice(7))} />;
  if (path === "/notifications") return <Notifications />;
  if (path === "/profile") return <ProfilePage />;
  if (path === "/settings") return <SettingsPage />;
  if (path === "/admin") return <Admin />;
  if (path === CONCIERGE_PATH || path === "/closets-for-a-cause")
    return <ManagedResale fundraiser />;
  if (path === "/managed-resale") return <ManagedResale />;
  if (path === "/admin/resale") return <ResaleQueue />;
  if (
    path === "/login" ||
    path === "/signup" ||
    path === "/forgot-password" ||
    path === "/reset-password"
  )
    return (
      <AuthPage
        mode={
          path === "/login"
            ? "login"
            : path === "/signup"
              ? "signup"
              : path === "/forgot-password"
                ? "forgot"
                : "reset"
        }
      />
    );
  if (path === "/about") return <About />;
  return (
    <Empty
      title="Page unavailable"
      body=""
      action={{ label: "Explore goods", to: "/explore" }}
    />
  );
}
function About() {
  return (
    <div className="about-page">
      <h1>How BSTY Goods works</h1>
      <div className="about-grid">
        <section>
          <h2>List your goods</h2>
          <p>Add photos, describe the condition, and enable trades.</p>
        </section>
        <section>
          <h2>Make an offer</h2>
          <p>
            Choose items from both shelves and compare listing totals. Accept,
            counter, or decline in the trade conversation.
          </p>
        </section>
        <section>
          <h2>Exchange your items</h2>
          <p>
            Acceptance reserves the agreed items. Confirm a meetup or shipping
            plan together, then confirm receipt after checking the items.
          </p>
        </section>
      </div>
      <section className="panel about-care">
        <h2>Trading safely</h2>
        <p>
          Meet in a public place or use tracked postage. Keep the conversation
          in Goods and use Report a problem if something goes wrong.
        </p>
        <Link className="button" to="/explore">
          Browse listings <ArrowRight size={17} />
        </Link>
      </section>
    </div>
  );
}
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Interface error", error.message, info.componentStack);
  }
  render() {
    return this.state.failed ? (
      <div className="empty">
        <h1>Let’s pick that up again.</h1>
        <p>
          This screen could not load. Your saved data is still on the server.
        </p>
        <button className="button" onClick={() => location.reload()}>
          Reload page
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}
export default function App() {
  const [route, setRoute] = useState(
      withoutBase(location.pathname + location.search),
    ),
    [user, setUser] = useState<Profile | null>(null),
    [initializing, setInitializing] = useState(true),
    [toast, setToast] = useState(""),
    [noticeCount, setNoticeCount] = useState(0),
    [messageCount, setMessageCount] = useState(0),
    [online, setOnline] = useState(navigator.onLine),
    [expired, setExpired] = useState(false);
  const go = useCallback((path: string, replace = false) => {
    if (
      !path.startsWith("/") ||
      path.startsWith("//") ||
      /[\\\u0000-\u001f\u007f]/.test(path)
    )
      return;
    const internal = withoutBase(path);
    if (replace) history.replaceState({}, "", withBase(internal));
    else history.pushState({}, "", withBase(internal));
    setRoute(internal.split("#")[0] || "/");
    window.scrollTo({ top: 0 });
  }, []);
  const sessionRequest = useRef(0);
  const loadUser = useCallback(async () => {
    const request = ++sessionRequest.current;
    const d = await api<{ user: Profile | null }>("/me");
    if (request !== sessionRequest.current) return undefined;
    setUser(d.user);
    setExpired(false);
    if (d.user) sharedSessionReady();
    return d.user;
  }, []);
  const refreshUser = useCallback(async () => {
    await loadUser();
  }, [loadUser]);
  useEffect(() => {
    void (async () => {
      let leaving = false;
      try {
        const signedIn = await loadUser();
        if (signedIn === null)
          leaving = await continueSharedSession(
            withoutBase(location.pathname + location.search),
          );
        else if (signedIn && (await endedOnPages())) await loadUser();
      } catch {
        /* the sign-in screen handles it */
      }
      if (!leaving) setInitializing(false);
    })();
    const pop = () => {
      setRoute(withoutBase(location.pathname + location.search));
      window.scrollTo({ top: 0 });
    };
    const onlineChange = () => setOnline(navigator.onLine);
    const expiry = () => {
      ++sessionRequest.current;
      setUser(null);
      setExpired(true);
    };
    const resume = () => {
      void refreshUser().catch(() => {});
    };
    const changed = (event: StorageEvent) => {
      if (event.key !== sessionChangeKey) return;
      setUser(null);
      setToast("");
      resume();
    };
    const visible = () => {
      if (document.visibilityState === "visible") resume();
    };
    window.addEventListener("storage", changed);
    window.addEventListener("pageshow", resume);
    document.addEventListener("visibilitychange", visible);
    window.addEventListener("popstate", pop);
    window.addEventListener("online", onlineChange);
    window.addEventListener("offline", onlineChange);
    window.addEventListener("bsty:session-expired", expiry);
    window.addEventListener("bsty:resume", resume);
    let cleanup: (() => void) | undefined;
    let disposed = false;
    void initNativeNavigation(go).then((fn) => {
      if (disposed) fn();
      else cleanup = fn;
    });
    return () => {
      disposed = true;
      cleanup?.();
      window.removeEventListener("storage", changed);
      window.removeEventListener("pageshow", resume);
      document.removeEventListener("visibilitychange", visible);
      window.removeEventListener("popstate", pop);
      window.removeEventListener("online", onlineChange);
      window.removeEventListener("offline", onlineChange);
      window.removeEventListener("bsty:session-expired", expiry);
      window.removeEventListener("bsty:resume", resume);
    };
  }, [refreshUser, loadUser, go]);
  useEffect(() => {
    if (!user) {
      setNoticeCount(0);
      setMessageCount(0);
      return;
    }
    let current = true;
    const poll = () => {
      if (document.visibilityState === "hidden") return;
      void Promise.all([
        api<Page<Notice>>("/notifications"),
        api<Page<Conversation>>("/conversations"),
      ])
        .then(([n, c]) => {
          if (current) {
            setNoticeCount(
              n.unreadCount ?? n.items.filter((v) => !v.readAt).length,
            );
            setMessageCount(
              c.unreadCount ??
                c.items.reduce((sum, v) => sum + v.unreadCount, 0),
            );
          }
        })
        .catch(() => {});
    };
    poll();
    const timer = setInterval(poll, 8000);
    return () => {
      current = false;
      clearInterval(timer);
    };
  }, [user?.id, route]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 6000);
    return () => clearTimeout(timer);
  }, [toast]);
  useEffect(() => {
    const path = route.split("?")[0];
    const section = path.split("/")[1] ?? "";
    const titles: Record<string, string> = {
      "": "Secondhand marketplace",
      explore: "Explore",
      favorites: "Saved goods",
      "saved-searches": "Saved searches",
      items: "Item",
      sellers: "Seller shelf",
      sell: "Your listings",
      practice: "Practice",
      orders: "Orders",
      trades: "Trades",
      inbox: "Inbox",
      notifications: "Notifications",
      profile: "Your profile",
      settings: "Account settings",
      admin: "Moderation",
      "purple-ribbon-concierge": "Purple Ribbon Concierge",
      "closets-for-a-cause": "Purple Ribbon Concierge",
      "managed-resale": "Managed resale",
      login: "Sign in",
      signup: "Create an account",
      "forgot-password": "Reset password",
      "reset-password": "Reset password",
      about: "How it works",
    };
    document.title =
      (Object.hasOwn(titles, section) ? titles[section] : "Page unavailable") +
      " · BSTY Goods";
  }, [route]);
  const requireUser = (
    returnTo = withoutBase(location.pathname + location.search),
  ) => {
    if (user && !expired) return true;
    go("/login?returnTo=" + encodeURIComponent(returnTo));
    return false;
  };
  const active = route.split("?")[0];
  const authRoute = [
    "/login",
    "/signup",
    "/forgot-password",
    "/reset-password",
  ].includes(active);
  const showSearch = ![
    "/explore",
    "/login",
    "/signup",
    "/forgot-password",
    "/reset-password",
  ].includes(active);
  const nav = [
    { path: "/", name: "Home", icon: HomeIcon },
    { path: "/explore", name: "Explore", icon: Compass },
    { path: "/sell", name: "Sell", icon: Plus },
    { path: "/trades", name: "Trades", icon: ArrowLeftRight },
    { path: "/profile", name: "Profile", icon: UserRound },
  ];
  return (
    <AppContext.Provider
      value={{ user, go, refreshUser, toast: setToast, requireUser }}
    >
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header
        className="site-header"
        data-market-home={active === "/" || undefined}
      >
        <div className="header-inner">
          <Link className="wordmark" to="/" aria-label="BSTY Goods home">
            <img
              src={withBase("/brand/bsty-goods.svg")}
              width={72}
              height={55}
              alt=""
            />
          </Link>
          {showSearch && <HeaderSearch key={route} go={go} />}
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.slice(1, 4).map((n) => (
              <Link
                className={
                  active === n.path || active.startsWith(n.path + "/")
                    ? "selected"
                    : ""
                }
                to={n.path}
                key={n.path}
              >
                {n.name === "Sell" ? "Your listings" : n.name}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            {/* Glenn, 2026-11-19: "add perhaps our BEASTYpages icon somewhere
                on this website for a quick connection". Same sign-in on both. */}
            <a
              className="icon-button pages-entry"
              href={appBase === "/goods" ? "/" : "https://beastypages.com/"}
              aria-label="Open BEASTY Pages"
              title="BEASTY Pages"
            >
              <img
                src={withBase("/brand/beasty-pages.webp")}
                width={25}
                height={25}
                alt=""
              />
            </a>
            <Link
              to="/favorites"
              className="icon-button favorites-entry"
              aria-label="Saved goods"
            >
              <Heart size={21} />
            </Link>
            <Link to="/inbox" className="icon-button" aria-label="Inbox">
              <MessageCircle size={21} />
              {messageCount > 0 && (
                <span className="nav-badge">
                  {messageCount > 99 ? "99+" : messageCount}
                </span>
              )}
            </Link>
            <Link
              to="/notifications"
              className="icon-button"
              aria-label="Notifications"
            >
              <Bell size={21} />
              {noticeCount > 0 && (
                <span className="nav-badge">
                  {noticeCount > 99 ? "99+" : noticeCount}
                </span>
              )}
            </Link>
            {active !== "/sell" && !active.startsWith("/sell/") && (
              <Link
                className="button compact header-listing"
                to={user ? "/sell/new" : "/login?returnTo=%2Fsell%2Fnew"}
              >
                <Plus size={16} /> List an item
              </Link>
            )}
            {user ? (
              <Link
                to="/profile"
                className="header-profile"
                aria-label="My profile"
              >
                <Avatar profile={user} size={35} />
              </Link>
            ) : (
              <Link
                className="button compact header-signin"
                to={
                  authRoute
                    ? "/login"
                    : "/login?returnTo=" + encodeURIComponent(route)
                }
              >
                Sign in <ArrowRight size={15} />
              </Link>
            )}
          </div>
        </div>
      </header>
      {!online && (
        <div className="connection-banner" role="status">
          <WifiOff size={16} /> You’re offline. Reconnect before saving changes
          or sending an offer.
        </div>
      )}
      {expired && (
        <div className="connection-banner" role="alert">
          Your session has expired.{" "}
          <Link to={"/login?returnTo=" + encodeURIComponent(route)}>
            Sign in again to continue
          </Link>
          .
        </div>
      )}
      <main
        id="main-content"
        className={
          "main-content " +
          ([
            "/login",
            "/signup",
            "/forgot-password",
            "/reset-password",
          ].includes(active)
            ? "auth-content"
            : "")
        }
      >
        {initializing ? (
          <Loading />
        ) : (
          <Boundary key={JSON.stringify([route, user?.id])}>
            <AppRoute route={route} />
          </Boundary>
        )}
      </main>
      <footer className="site-footer">
        <span className="footer-brand">BSTY GOODS</span>
        <Link to="/managed-resale">
          Managed resale <ArrowUpRightIcon />
        </Link>
        <Link to="/about">
          How it works <ArrowUpRightIcon />
        </Link>
      </footer>
      <nav className="bottom-nav" aria-label="Mobile navigation">
        {nav.map(({ path, name, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={
              active === path || active.startsWith(path + "/") ? "selected" : ""
            }
          >
            <span className={name === "Sell" ? "sell-nav-icon" : ""}>
              <Icon size={21} strokeWidth={name === "Sell" ? 2 : 1.65} />
            </span>
            <small>{name}</small>
          </Link>
        ))}
      </nav>
      {toast && (
        <div className="toast" role="status">
          <span>{toast}</span>
          <button
            className="icon-button"
            aria-label="Dismiss notification"
            onClick={() => setToast("")}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </AppContext.Provider>
  );
}
function HeaderSearch({ go }: { go: (path: string) => void }) {
  const [query, setQuery] = useState(
    new URLSearchParams(location.search).get("q") || "",
  );
  return (
    <form
      className="header-search"
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        const term = query.trim();
        go(term ? "/explore?q=" + encodeURIComponent(term) : "/explore");
      }}
    >
      <input
        aria-label="Search marketplace"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search BSTY Goods"
      />
      <button aria-label="Search marketplace" type="submit">
        <Search size={19} aria-hidden="true" />
      </button>
    </form>
  );
}
function ArrowUpRightIcon() {
  return (
    <svg
      width="13"
      height="13"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

import { useEffect, useState, useRef, useLayoutEffect } from "react";
import type { ComponentProps, MouseEvent } from "react";

const NAVIGATE_EVENT = "app:navigate";

export type RouterLocation = { path: string; hash: string;  isPush: boolean }

export function navigate(to: string) {
    window.history.pushState(null, "", to);
    window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

export function useRouterLocation(initialPath: string) {
    const [location, setLocation] = useState<RouterLocation>({
        path: initialPath,
        hash: "",
        isPush: false
    })

    useEffect(() => {
        const update = (e: Event) => {
            const { pathname, hash } = window.location;
            setLocation({ path: pathname, hash, isPush: e.type === NAVIGATE_EVENT });
        };
        window.addEventListener(NAVIGATE_EVENT, update);
        window.addEventListener("popstate", update);
        return () => {
            window.removeEventListener(NAVIGATE_EVENT, update);
            window.removeEventListener("popstate", update);
        };
    }, []);
        

    return location;
}

export function usePageTransition(location: RouterLocation) {
    const previousPath = useRef(location.path);

    useLayoutEffect(() => {
        if (location.path !== previousPath.current) {
            document.querySelector("main")?.focus({ preventScroll: true });
        }
        previousPath.current = location.path;

        if (!location.isPush) return;
        const target = document.getElementById(location.hash.slice(1));
        if (target) target.scrollIntoView();
        else window.scrollTo(0, 0);
    }, [location]);
}

type LinkProps = Omit<ComponentProps<"a">, "href" | "onClick"> & { to: string };
export function Link({ to, ...rest }: LinkProps) {
    const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(to);
    };

    return (
        <a {...rest} href={to} onClick={onClick}></a>
    );
}
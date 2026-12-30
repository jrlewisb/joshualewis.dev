import { useEffect, useState } from "react";

export function navigate(to: string) {
    window.history.pushState(null, "", to);
    window.dispatchEvent(new PopStateEvent("popstate"));
}

export function usePath(initialPath: string)
{
    const [path, setPath] = useState(initialPath);

    useEffect(() => {
        const update = () => setPath(window.location.pathname);
        window.addEventListener("popstate", update);
        return () => window.removeEventListener("popstate", update);
    }, []);

    return path;
}

import type { MouseEvent, ReactNode } from "react";
type LinkProps = { to: string; children: ReactNode }
export function Link({ to, children }: LinkProps) {
    const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        navigate(to);
    };

    return (
        <a href={to} onClick={onClick}>
            {children}
        </a>
    );
}
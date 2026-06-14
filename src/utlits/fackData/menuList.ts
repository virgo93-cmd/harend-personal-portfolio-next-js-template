export interface MenuItem {
    id: number;
    path: string;
    label: string;
}

export const menuList: MenuItem[] = [
    {
        id: 1,
        path: "/",
        label: "Home"
    },
    {
        id: 2,
        path: "/about",
        label: "About"
    },
    {
        id: 3,
        path: "/services",
        label: "Services"
    },
    {
        id: 4,
        path: "/works",
        label: "Works"
    },
    {
        id: 5,
        path: "/contact",
        label: "Contact"
    }
];
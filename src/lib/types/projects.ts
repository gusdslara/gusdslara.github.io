export interface ExtraDownload {
    label: string;
    /** i18n key; when set it replaces label. */
    labelKey?: string;
    url: string;
    size?: string;
    /** Lucide icon name hint: 'monitor' | 'tv' | 'external'. */
    kind?: 'monitor' | 'tv' | 'external' | 'smartphone' | 'watch';
}

export interface ClientApp {
    id: string;
    name: string;
    image: string;
    link?: string;
    description: string;
    role: string;
    year: string;
    myRole?: string;
    about?: string;
    technologies: string[];
    features: string[];
    stackImages: string[];
    stackImageNames: string[];
    backgroundColor: string;
    titleColor?: string;
    type: 'desktop' | 'desktop-left' | 'mobile';
    secondaryInFront?: boolean;
    phoneImages: string[];
    additionalImages?: string[];
}

export interface MyApp {
    id: number;
    name: string;
    category?: string | string[];
    categories?: string[];
    image: string;
    caption: string;
    description: string;
    role?: string;
    year?: string;
    myRole?: string;
    about?: string;
    technologies: string[];
    features: string[];
    background: string;
    link?: string;
    githubUrl?: string;
    /** Shows the "Open Source" ribbon even without a public repository link. */
    openSource?: boolean;
    apkUrl?: string;
    apkSize?: string;
    /** Optional phone companion APK (Wear OS ports: sends the ROM over Wi-Fi/Bluetooth). */
    companionApkUrl?: string;
    companionApkSize?: string;
    /** Version shown next to the download buttons (from portfolio/builds/<app>/README.md). */
    apkVersion?: string;
    companionApkVersion?: string;
    /** Other builds (desktop, TV, external release pages). */
    extraDownloads?: ExtraDownload[];
    /** Sold on Google Play, listing not live yet: the modal says "coming soon" instead of a download. */
    playStoreSoon?: boolean;
    /** No public build right now (e.g. MGS: in development, no download). */
    noDownload?: boolean;
    isWearOS?: boolean;
    /** App icon (round watch-style icon for the Wear OS ports). */
    icon?: string;
    wearosImages?: string[];
    additionalImages?: string[];
    /** additionalImages are landscape (16:9 game captures): the card stacks them wide instead of as phone prints. */
    landscapeShots?: boolean;
    phoneImages?: string[];
}

export interface Tab {
    id: string;
    label: string;
    icon: string;
}

export interface ModelVariant {
    id: string;
    label: string;
    path: string;
}

export interface ProjectData {
    id: string;
    name: string;
    category?: string | string[];
    categories?: string[];
    image: string;
    modalImage?: string;
    phoneImages?: string[];
    color: string;
    description: string;
    role?: string;
    year?: string;
    myRole?: string;
    about?: string;
    technologies: string[];
    features?: string[];
    githubUrl?: string;
    /** Shows the "Open Source" ribbon even without a public repository link. */
    openSource?: boolean;
    link?: string;
    apkUrl?: string;
    apkSize?: string;
    /** Optional phone companion APK (Wear OS ports: sends the ROM over Wi-Fi/Bluetooth). */
    companionApkUrl?: string;
    companionApkSize?: string;
    /** Version shown next to the download buttons (from portfolio/builds/<app>/README.md). */
    apkVersion?: string;
    companionApkVersion?: string;
    /** Other builds (desktop, TV, external release pages). */
    extraDownloads?: ExtraDownload[];
    /** No public build right now (e.g. MGS: in development, no download). */
    noDownload?: boolean;
    isWearOS?: boolean;
    wearosImages?: string[];
    additionalImages?: string[];
    modelPath?: string;
    modelVariants?: ModelVariant[];
    modelCategory?: 'zombies' | 'survivors' | 'safehouse' | 'general';
}

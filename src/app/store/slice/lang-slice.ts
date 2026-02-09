import { createAsyncThunk, createSelector, createSlice, PayloadAction } from "@reduxjs/toolkit";

const SUPPORTED_LANGS = ["KR", "EN"] as const;
type Lang = (typeof SUPPORTED_LANGS)[number];

const LANG_FILE_MAP: Record<Lang, string> = {
    KR: "kor.json",
    EN: "eng.json",
};

// 언어팩 확장 시 SUPPORTED_LANGS와 LANG_FILE_MAP만 수정하면 됨
const translations = async (): Promise<Record<Lang, Record<string, string>>> => {
    const entries = await Promise.all(
        SUPPORTED_LANGS.map(async (lang) => {
            const res = await fetch(`/assets/${LANG_FILE_MAP[lang]}`);
            if (!res.ok) throw new Error(`Failed to fetch ${lang} translations`);
            return [lang, await res.json()] as const;
        })
    );
    return Object.fromEntries(entries) as Record<Lang, Record<string, string>>;
};

const getInitialLang = (): Lang => {
    const saved = localStorage.getItem("lang");
    if (SUPPORTED_LANGS.includes(saved as Lang)) return saved as Lang;
    return "EN";
};

export const fetchTranslations = createAsyncThunk("lang/fetchTranslations", translations);

interface LangState {
    currentLang: Lang;
    translations: Partial<Record<Lang, Record<string, string>>>;
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}

const initialState: LangState = {
    currentLang: getInitialLang(),
    translations: {},
    status: "idle",
    error: null,
};

export const langSlice = createSlice({
    name: "lang",
    initialState,
    reducers: {
        changeLang: (state, action: PayloadAction<Lang>) => {
            state.currentLang = action.payload;
            localStorage.setItem("lang", action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchTranslations.pending, (state) => {
                state.status = "loading";
                state.error = null;
            })
            .addCase(fetchTranslations.fulfilled, (state, action) => {
                state.translations = action.payload;
                state.status = "succeeded";
            })
            .addCase(fetchTranslations.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message ?? "Failed to load translations";
            });
    },
});

export const { changeLang } = langSlice.actions;

export const currentLang = (state: RootState) => state.lang.currentLang;
export const translationsState = (state: RootState) => state.lang.translations;
export const langStatus = (state: RootState) => state.lang.status;

export const currentTranslation = createSelector(
    [currentLang, translationsState],
    (lang, translations) => {
        const translationData = translations?.[lang] ?? {};
        return (key: string) => translationData[key] ?? key;
    }
);
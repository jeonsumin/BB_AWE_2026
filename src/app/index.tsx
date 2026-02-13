import {Provider} from "react-redux";
import {store} from "./store/store.ts";
import {AppRouter} from "views/app-router.tsx";
import {createRoot} from 'react-dom/client'
import 'shared/style/index.css'
import "shared/style/commons.css"
import DebugProvider from "app/provider/debug/debug-provider.tsx";
import DebugFloatingView from "./provider/debug/debug-floting-view.tsx";

createRoot(document.getElementById('root')!).render(
    <DebugProvider>
        <Provider store={store}>
            <AppRouter/>
        </Provider>
    </DebugProvider>
);
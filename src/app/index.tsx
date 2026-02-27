import {Provider} from "react-redux";
import {store} from "./store/store";
import {AppRouter} from "views/app-router";
import {createRoot} from 'react-dom/client'
import 'shared/style/index.css'
import "shared/style/commons.css"
import DebugProvider from "app/provider/debug/debug-provider";

createRoot(document.getElementById('root')!).render(
    <DebugProvider>
        <Provider store={store}>
            <AppRouter/>
        </Provider>
    </DebugProvider>
);
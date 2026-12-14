import * as http from "http";
import { Store } from "redux";

declare global {
    namespace NextReact {
        interface InitialProps<S> {
            store: Store<S>;
            isServer: boolean;
            req?: http.ServerRequest;

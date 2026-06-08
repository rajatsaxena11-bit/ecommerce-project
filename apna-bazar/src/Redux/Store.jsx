import { configureStore } from "@reduxjs/toolkit"
import createSagaMiddleware from "redux-saga"

import RootSaga from "../Redux/Sagas/RootSagas"
import RootReducer from "../redux/Reducers/RootReducer"

const Saga = createSagaMiddleware()

const Store = configureStore({
    reducer: RootReducer,
    middleware: () => [Saga]
})
export default Store

Saga.run(RootSaga)
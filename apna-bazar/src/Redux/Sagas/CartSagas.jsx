
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_CART, CREATE_CART_RED, DELETE_CART, DELETE_CART_RED, GET_CART, GET_CART_RED, UPDATE_CART, UPDATE_CART_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("cart",action.payload)
    yield put({ type: CREATE_CART_RED, payload: response })

    //  let response = yield createMultipartRecord("cart",action.payload)    // For Backend
    // yield put({ type: CREATE_CART_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("cart")
    yield put({ type: GET_CART_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("cart",action.payload)
    yield put({ type: UPDATE_CART_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("cart",action.payload)    // For Backend
    // yield put({ type: UPDATE_CART_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("cart",action.payload)
    yield put({ type: DELETE_CART_RED, payload: action.payload })
}


export default function* cartSagas() {
    yield takeEvery(CREATE_CART, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_CART, getSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(UPDATE_CART, updateSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_CART, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}
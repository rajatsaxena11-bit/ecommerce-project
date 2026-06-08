
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_CHECKOUT, CREATE_CHECKOUT_RED, DELETE_CHECKOUT, DELETE_CHECKOUT_RED, GET_CHECKOUT, GET_CHECKOUT_RED, UPDATE_CHECKOUT, UPDATE_CHECKOUT_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("checkout",action.payload)
    yield put({ type: CREATE_CHECKOUT_RED, payload: response })

    //  let response = yield createMultipartRecord("checkout",action.payload)    // For Backend
    // yield put({ type: CREATE_CHECKOUT_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("checkout")
    yield put({ type: GET_CHECKOUT_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("checkout",action.payload)
    yield put({ type: UPDATE_CHECKOUT_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("checkout",action.payload)    // For Backend
    // yield put({ type: UPDATE_CHECKOUT_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("checkout",action.payload)
    yield put({ type: DELETE_CHECKOUT_RED, payload: action.payload })
}


export default function* checkoutSagas() {
    yield takeEvery(CREATE_CHECKOUT, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_CHECKOUT, getSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(UPDATE_CHECKOUT, updateSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_CHECKOUT, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}
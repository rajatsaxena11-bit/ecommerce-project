
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_PRODUCT, CREATE_PRODUCT_RED, DELETE_PRODUCT, DELETE_PRODUCT_RED, GET_PRODUCT, GET_PRODUCT_RED, UPDATE_PRODUCT, UPDATE_PRODUCT_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("product",action.payload)
    yield put({ type: CREATE_PRODUCT_RED, payload: response })

    //  let response = yield createMultipartRecord("product",action.payload)    // For Backend
    // yield put({ type: CREATE_PRODUCT_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("product")
    yield put({ type: GET_PRODUCT_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("product",action.payload)
    yield put({ type: UPDATE_PRODUCT_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("product",action.payload)    // For Backend
    // yield put({ type: UPDATE_PRODUCT_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("product",action.payload)
    yield put({ type: DELETE_PRODUCT_RED, payload: action.payload })
}


export default function* productSagas() {
    yield takeEvery(CREATE_PRODUCT, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_PRODUCT, getSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(UPDATE_PRODUCT, updateSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_PRODUCT, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}
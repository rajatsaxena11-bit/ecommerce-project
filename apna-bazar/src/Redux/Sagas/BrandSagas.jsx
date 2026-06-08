
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_BRAND, CREATE_BRAND_RED, DELETE_BRAND, DELETE_BRAND_RED, GET_BRAND, GET_BRAND_RED, UPDATE_BRAND, UPDATE_BRAND_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("brand",action.payload)
    yield put({ type: CREATE_BRAND_RED, payload: response })

    //  let response = yield createMultipartRecord("brand",action.payload)    // For Backend
    // yield put({ type: CREATE_BRAND_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("brand")
    yield put({ type: GET_BRAND_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("brand",action.payload)
    yield put({ type: UPDATE_BRAND_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("brand",action.payload)    // For Backend
    // yield put({ type: UPDATE_BRAND_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("brand",action.payload)
    yield put({ type: DELETE_BRAND_RED, payload: action.payload })
}


export default function* brandSagas() {
    yield takeEvery(CREATE_BRAND, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_BRAND, getSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(UPDATE_BRAND, updateSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_BRAND, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}

import { takeEvery,put } from "redux-saga/effects"
import { CREATE_NEWSLETTER, CREATE_NEWSLETTER_RED, DELETE_NEWSLETTER, DELETE_NEWSLETTER_RED, GET_NEWSLETTER, GET_NEWSLETTER_RED, UPDATE_NEWSLETTER, UPDATE_NEWSLETTER_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord, updateRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("newsletter",action.payload)
    yield put({ type: CREATE_NEWSLETTER_RED, payload: response })

    //  let response = yield createMultipartRecord("newsletter",action.payload)    // For Backend
    // yield put({ type: CREATE_NEWSLETTER_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("newsletter")
    yield put({ type: GET_NEWSLETTER_RED, payload: response })
}

function* updateSaga(action) {
    yield updateRecord("newsletter",action.payload)
    yield put({ type: UPDATE_NEWSLETTER_RED, payload: action.payload })

    //  let response = yield updateMultipartRecord("newsletter",action.payload)    // For Backend
    // yield put({ type: UPDATE_NEWSLETTER_RED, payload: response })
}

function* deleteSaga(action) {
    yield deleteRecord("newsletter",action.payload)
    yield put({ type: DELETE_NEWSLETTER_RED, payload: action.payload })
}


export default function* newsletterSagas() {
    yield takeEvery(CREATE_NEWSLETTER, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_NEWSLETTER, getSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(UPDATE_NEWSLETTER, updateSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_NEWSLETTER, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}
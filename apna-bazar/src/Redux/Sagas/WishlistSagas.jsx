
import { takeEvery,put } from "redux-saga/effects"
import { CREATE_WISHLIST, CREATE_WISHLIST_RED, DELETE_WISHLIST, DELETE_WISHLIST_RED, GET_WISHLIST, GET_WISHLIST_RED } from '../Constants'
import { createRecord, deleteRecord, getRecord } from './Services/index'
// import { createMultipartRecord,updateMultipartRecord, deleteRecord, getRecord } from './Services/index'  // For Backend

function* createSaga(action) {     // worker saga
    let response = yield createRecord("wishlist",action.payload)
    yield put({ type: CREATE_WISHLIST_RED, payload: response })

    //  let response = yield createMultipartRecord("wishlist",action.payload)    // For Backend
    // yield put({ type: CREATE_WISHLIST_RED, payload: response })
}

function* getSaga() {
    let response = yield getRecord("wishlist")
    yield put({ type: GET_WISHLIST_RED, payload: response })
}



function* deleteSaga(action) {
    yield deleteRecord("wishlist",action.payload)
    yield put({ type: DELETE_WISHLIST_RED, payload: action.payload })
}


export default function* wishlistSagas() {
    yield takeEvery(CREATE_WISHLIST, createSaga)                                         // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(GET_WISHLIST, getSaga)                                              // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
    yield takeEvery(DELETE_WISHLIST, deleteSaga)                                        // takeEvery() : jo bhi current action hit hue hai un sbko accept krenga match krenga ki ye vala hai ya nhi
}